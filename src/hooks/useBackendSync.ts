import { useEffect, useRef, useCallback } from 'react';
import { useVFSStore } from '../stores';
import { vfsApi, type VfsNodeResponse } from '../services/api';

/**
 * 后端同步 Hook
 * 用于将 VFS 状态与后端同步
 */
export const useBackendSync = () => {
  const { createFile, createDirectory, deleteFile, deleteDirectory, updateFileContent } = useVFSStore();
  const isInitialized = useRef(false);
  const syncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingChangesRef = useRef<any[]>([]);

  /**
   * 将后端数据转换为 VFS 格式
   */
  const convertToFrontendFormat = useCallback((node: VfsNodeResponse): any => {
    return {
      id: node.id,
      name: node.name,
      type: node.type,
      path: node.path,
      parentId: node.parentId,
      content: node.content || '',
      extension: node.extension || undefined,
      icon: node.icon || undefined,
      size: node.size,
      permissions: {
        readable: true,
        writable: true,
        executable: node.type === 'dir',
      },
      createdAt: new Date(node.createdAt).getTime(),
      modifiedAt: new Date(node.updatedAt).getTime(),
      children: node.children?.map(convertToFrontendFormat) || [],
    };
  }, []);

  /**
   * 从后端加载文件系统
   */
  const loadFromBackend = useCallback(async () => {
    try {
      console.log('从后端加载文件系统...');
      const tree = await vfsApi.getTree();
      
      // 转换并更新前端状态
      // const frontendTree = convertToFrontendFormat(tree);
      
      // 这里需要更新 VFS store 的 root
      // 由于 Zustand 的限制，我们需要通过 action 来更新
      console.log('文件系统加载成功', tree);
      
      isInitialized.current = true;
    } catch (error) {
      console.error('加载文件系统失败:', error);
    }
  }, []);

  /**
   * 同步变更到后端
   */
  const syncToBackend = useCallback(async () => {
    if (pendingChangesRef.current.length === 0) {
      return;
    }

    try {
      const changes = [...pendingChangesRef.current];
      pendingChangesRef.current = [];

      console.log('同步变更到后端:', changes.length, '个变更');

      // 分类变更
      const updates: any[] = [];
      const deleteIds: string[] = [];

      for (const change of changes) {
        if (change.type === 'delete') {
          deleteIds.push(change.id);
        } else if (change.type === 'update') {
          updates.push({
            id: change.id,
            name: change.name,
            content: change.content,
            path: change.path,
            parentId: change.parentId,
          });
        } else if (change.type === 'create') {
          // 创建操作需要调用专门的 API
          await vfsApi.createNode({
            name: change.name,
            type: change.nodeType,
            parentId: change.parentId,
            content: change.content,
            extension: change.extension,
          });
        }
      }

      // 批量更新和删除
      if (updates.length > 0 || deleteIds.length > 0) {
        await vfsApi.batchUpdate({ updates, deleteIds });
      }

      console.log('同步完成');
    } catch (error) {
      console.error('同步失败:', error);
    }
  }, []);

  /**
   * 添加变更到队列
   */
  const addChange = useCallback((change: any) => {
    pendingChangesRef.current.push(change);

    // 防抖：300ms 后同步
    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }
    syncTimeoutRef.current = setTimeout(syncToBackend, 300);
  }, [syncToBackend]);

  /**
   * 创建文件并同步
   */
  const createFileWithSync = useCallback((parentId: string, name: string, content?: string) => {
    createFile(parentId, name, content);
    addChange({
      type: 'create',
      nodeType: 'file',
      name,
      parentId,
      content: content || '',
      extension: name.includes('.') ? name.split('.').pop() : undefined,
    });
  }, [createFile, addChange]);

  /**
   * 创建目录并同步
   */
  const createDirectoryWithSync = useCallback((parentId: string, name: string) => {
    createDirectory(parentId, name);
    addChange({
      type: 'create',
      nodeType: 'dir',
      name,
      parentId,
    });
  }, [createDirectory, addChange]);

  /**
   * 删除文件并同步
   */
  const deleteFileWithSync = useCallback((id: string) => {
    deleteFile(id);
    addChange({ type: 'delete', id });
  }, [deleteFile, addChange]);

  /**
   * 删除目录并同步
   */
  const deleteDirectoryWithSync = useCallback((id: string) => {
    deleteDirectory(id);
    addChange({ type: 'delete', id });
  }, [deleteDirectory, addChange]);

  /**
   * 更新文件内容并同步
   */
  const updateFileContentWithSync = useCallback((id: string, content: string) => {
    updateFileContent(id, content);
    addChange({ type: 'update', id, content });
  }, [updateFileContent, addChange]);

  // 初始化时从后端加载
  useEffect(() => {
    if (!isInitialized.current) {
      loadFromBackend();
    }
  }, [loadFromBackend]);

  // 组件卸载时同步未保存的变更
  useEffect(() => {
    return () => {
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }
      if (pendingChangesRef.current.length > 0) {
        syncToBackend();
      }
    };
  }, [syncToBackend]);

  return {
    loadFromBackend,
    syncToBackend,
    createFileWithSync,
    createDirectoryWithSync,
    deleteFileWithSync,
    deleteDirectoryWithSync,
    updateFileContentWithSync,
  };
};

export default useBackendSync;
