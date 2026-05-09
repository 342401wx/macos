import { create } from 'zustand';
import type { VFSNode, VFSState } from '../types/vfs';

// 生成唯一 ID
const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// 创建初始文件系统结构
const createInitialFileSystem = (): VFSNode => {
  const now = Date.now();
  
  // 根目录
  const root: VFSNode = {
    id: generateId(),
    name: '/',
    type: 'dir',
    path: '/',
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 用户目录
  const users: VFSNode = {
    id: generateId(),
    name: 'Users',
    type: 'dir',
    path: '/Users',
    parentId: root.id,
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 管理员用户
  const admin: VFSNode = {
    id: generateId(),
    name: 'Admin',
    type: 'dir',
    path: '/Users/Admin',
    parentId: users.id,
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 桌面目录
  const desktop: VFSNode = {
    id: generateId(),
    name: 'Desktop',
    type: 'dir',
    path: '/Users/Admin/Desktop',
    parentId: admin.id,
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 文档目录
  const documents: VFSNode = {
    id: generateId(),
    name: 'Documents',
    type: 'dir',
    path: '/Users/Admin/Documents',
    parentId: admin.id,
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 下载目录
  const downloads: VFSNode = {
    id: generateId(),
    name: 'Downloads',
    type: 'dir',
    path: '/Users/Admin/Downloads',
    parentId: admin.id,
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 应用程序目录
  const applications: VFSNode = {
    id: generateId(),
    name: 'Applications',
    type: 'dir',
    path: '/Applications',
    parentId: root.id,
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 系统目录
  const system: VFSNode = {
    id: generateId(),
    name: 'System',
    type: 'dir',
    path: '/System',
    parentId: root.id,
    createdAt: now,
    modifiedAt: now,
    children: [],
  };

  // 创建一些示例文件
  const readmeFile: VFSNode = {
    id: generateId(),
    name: 'README.md',
    type: 'file',
    content: '# 欢迎使用 macOS\n\n这是一个网页版的 macOS 模拟器。',
    extension: 'md',
    parentId: desktop.id,
    path: '/Users/Admin/Desktop/README.md',
    createdAt: now,
    modifiedAt: now,
    size: 50,
    permissions: { readable: true, writable: true, executable: false },
  };

  const notesFile: VFSNode = {
    id: generateId(),
    name: '笔记.txt',
    type: 'file',
    content: '今天学习了 TypeScript 和 Zustand。',
    extension: 'txt',
    parentId: desktop.id,
    path: '/Users/Admin/Desktop/笔记.txt',
    createdAt: now,
    modifiedAt: now,
    size: 30,
    permissions: { readable: true, writable: true, executable: false },
  };

  const projectFile: VFSNode = {
    id: generateId(),
    name: '项目计划.docx',
    type: 'file',
    content: '',
    extension: 'docx',
    parentId: documents.id,
    path: '/Users/Admin/Documents/项目计划.docx',
    createdAt: now,
    modifiedAt: now,
    size: 0,
    permissions: { readable: true, writable: true, executable: false },
  };

  const imageFile: VFSNode = {
    id: generateId(),
    name: '截图.png',
    type: 'file',
    content: '',
    extension: 'png',
    parentId: downloads.id,
    path: '/Users/Admin/Downloads/截图.png',
    createdAt: now,
    modifiedAt: now,
    size: 0,
    permissions: { readable: true, writable: true, executable: false },
  };

  const finderApp: VFSNode = {
    id: generateId(),
    name: 'Finder.app',
    type: 'dir',
    parentId: applications.id,
    path: '/Applications/Finder.app',
    createdAt: now,
    modifiedAt: now,
    children: [],
    permissions: { readable: true, writable: false, executable: true },
  };

  const safariApp: VFSNode = {
    id: generateId(),
    name: 'Safari.app',
    type: 'dir',
    parentId: applications.id,
    path: '/Applications/Safari.app',
    createdAt: now,
    modifiedAt: now,
    children: [],
    permissions: { readable: true, writable: false, executable: true },
  };

  const terminalApp: VFSNode = {
    id: generateId(),
    name: 'Terminal.app',
    type: 'dir',
    parentId: applications.id,
    path: '/Applications/Terminal.app',
    createdAt: now,
    modifiedAt: now,
    children: [],
    permissions: { readable: true, writable: false, executable: true },
  };

  // 构建树结构
  root.children = [users, applications, system];
  users.children = [admin];
  admin.children = [desktop, documents, downloads];
  desktop.children = [readmeFile, notesFile];
  documents.children = [projectFile];
  downloads.children = [imageFile];
  applications.children = [finderApp, safariApp, terminalApp];

  return root;
};

interface VFSStore extends VFSState {
  // 文件操作
  createFile: (parentId: string, name: string, content?: string) => void;
  deleteFile: (id: string) => void;
  renameFile: (id: string, newName: string) => void;
  updateFileContent: (id: string, content: string) => void;
  
  // 目录操作
  createDirectory: (parentId: string, name: string) => void;
  deleteDirectory: (id: string) => void;
  renameDirectory: (id: string, newName: string) => void;
  
  // 导航
  setCurrentPath: (path: string) => void;
  selectNode: (id: string) => void;
  deselectNode: (id: string) => void;
  clearSelection: () => void;
  
  // 工具函数
  getNodeById: (id: string) => VFSNode | undefined;
  getNodeByPath: (path: string) => VFSNode | undefined;
  getChildren: (parentId: string) => VFSNode[];
  moveNode: (nodeId: string, newParentId: string) => void;
  copyNode: (nodeId: string, newParentId: string) => void;
}

export const useVFSStore = create<VFSStore>((set, get) => ({
  root: createInitialFileSystem(),
  currentPath: '/Users/Admin/Desktop',
  selectedNodes: [],

  createFile: (parentId, name, content = '') => {
    const now = Date.now();
    const extension = name.includes('.') ? name.split('.').pop() : undefined;
    
    const newFile: VFSNode = {
      id: generateId(),
      name,
      type: 'file',
      content,
      extension,
      parentId,
      path: '', // 将在下面设置
      createdAt: now,
      modifiedAt: now,
      size: content.length,
      permissions: {
        readable: true,
        writable: true,
        executable: false,
      },
    };

    set((state) => {
      const updateNode = (node: VFSNode): VFSNode => {
        if (node.id === parentId) {
          const children = node.children || [];
          newFile.path = `${node.path}/${name}`;
          return {
            ...node,
            children: [...children, newFile],
            modifiedAt: now,
          };
        }
        if (node.children) {
          return {
            ...node,
            children: node.children.map(updateNode),
          };
        }
        return node;
      };

      return { root: updateNode(state.root) };
    });
  },

  deleteFile: (id) => {
    set((state) => {
      const removeFromParent = (node: VFSNode): VFSNode => {
        if (node.children) {
          const filteredChildren = node.children.filter(child => child.id !== id);
          if (filteredChildren.length !== node.children.length) {
            return {
              ...node,
              children: filteredChildren,
              modifiedAt: Date.now(),
            };
          }
          return {
            ...node,
            children: node.children.map(removeFromParent),
          };
        }
        return node;
      };

      return {
        root: removeFromParent(state.root),
        selectedNodes: state.selectedNodes.filter(nodeId => nodeId !== id),
      };
    });
  },

  renameFile: (id, newName) => {
    set((state) => {
      const updateNode = (node: VFSNode): VFSNode => {
        if (node.id === id) {
          const extension = newName.includes('.') ? newName.split('.').pop() : undefined;
          const parentPath = node.path.split('/').slice(0, -1).join('/');
          return {
            ...node,
            name: newName,
            extension,
            path: `${parentPath}/${newName}`,
            modifiedAt: Date.now(),
          };
        }
        if (node.children) {
          return {
            ...node,
            children: node.children.map(updateNode),
          };
        }
        return node;
      };

      return { root: updateNode(state.root) };
    });
  },

  updateFileContent: (id, content) => {
    set((state) => {
      const updateNode = (node: VFSNode): VFSNode => {
        if (node.id === id) {
          return {
            ...node,
            content,
            size: content.length,
            modifiedAt: Date.now(),
          };
        }
        if (node.children) {
          return {
            ...node,
            children: node.children.map(updateNode),
          };
        }
        return node;
      };

      return { root: updateNode(state.root) };
    });
  },

  createDirectory: (parentId, name) => {
    const now = Date.now();
    
    const newDir: VFSNode = {
      id: generateId(),
      name,
      type: 'dir',
      parentId,
      path: '', // 将在下面设置
      createdAt: now,
      modifiedAt: now,
      children: [],
    };

    set((state) => {
      const updateNode = (node: VFSNode): VFSNode => {
        if (node.id === parentId) {
          const children = node.children || [];
          newDir.path = `${node.path}/${name}`;
          return {
            ...node,
            children: [...children, newDir],
            modifiedAt: now,
          };
        }
        if (node.children) {
          return {
            ...node,
            children: node.children.map(updateNode),
          };
        }
        return node;
      };

      return { root: updateNode(state.root) };
    });
  },

  deleteDirectory: (id) => {
    // 递归删除目录及其所有内容
    set((state) => {
      const removeFromParent = (node: VFSNode): VFSNode => {
        if (node.children) {
          const filteredChildren = node.children.filter(child => child.id !== id);
          if (filteredChildren.length !== node.children.length) {
            return {
              ...node,
              children: filteredChildren,
              modifiedAt: Date.now(),
            };
          }
          return {
            ...node,
            children: node.children.map(removeFromParent),
          };
        }
        return node;
      };

      return {
        root: removeFromParent(state.root),
        selectedNodes: state.selectedNodes.filter(nodeId => nodeId !== id),
      };
    });
  },

  renameDirectory: (id, newName) => {
    // 目录重命名需要更新所有子节点的路径
    set((state) => {
      const updateNode = (node: VFSNode): VFSNode => {
        if (node.id === id) {
          const parentPath = node.path.split('/').slice(0, -1).join('/');
          const newPath = `${parentPath}/${newName}`;
          
          const updateChildrenPaths = (children: VFSNode[]): VFSNode[] => {
            return children.map(child => ({
              ...child,
              path: `${newPath}/${child.name}`,
              children: child.children ? updateChildrenPaths(child.children) : undefined,
            }));
          };

          return {
            ...node,
            name: newName,
            path: newPath,
            modifiedAt: Date.now(),
            children: node.children ? updateChildrenPaths(node.children) : undefined,
          };
        }
        if (node.children) {
          return {
            ...node,
            children: node.children.map(updateNode),
          };
        }
        return node;
      };

      return { root: updateNode(state.root) };
    });
  },

  setCurrentPath: (path) => {
    set({ currentPath: path });
  },

  selectNode: (id) => {
    set((state) => ({
      selectedNodes: [...state.selectedNodes, id],
    }));
  },

  deselectNode: (id) => {
    set((state) => ({
      selectedNodes: state.selectedNodes.filter(nodeId => nodeId !== id),
    }));
  },

  clearSelection: () => {
    set({ selectedNodes: [] });
  },

  getNodeById: (id) => {
    const findNode = (node: VFSNode): VFSNode | undefined => {
      if (node.id === id) return node;
      if (node.children) {
        for (const child of node.children) {
          const found = findNode(child);
          if (found) return found;
        }
      }
      return undefined;
    };
    return findNode(get().root);
  },

  getNodeByPath: (path) => {
    const findNode = (node: VFSNode): VFSNode | undefined => {
      if (node.path === path) return node;
      if (node.children) {
        for (const child of node.children) {
          const found = findNode(child);
          if (found) return found;
        }
      }
      return undefined;
    };
    return findNode(get().root);
  },

  getChildren: (parentId) => {
    const node = get().getNodeById(parentId);
    return node?.children || [];
  },

  moveNode: (nodeId, newParentId) => {
    const state = get();
    const node = state.getNodeById(nodeId);
    const newParent = state.getNodeById(newParentId);
    
    if (!node || !newParent || newParent.type !== 'dir') return;
    
    // 先从原位置删除
    state.deleteFile(nodeId);
    
    // 然后添加到新位置
    if (node.type === 'file') {
      state.createFile(newParentId, node.name, node.content);
    } else {
      state.createDirectory(newParentId, node.name);
    }
  },

  copyNode: (nodeId, newParentId) => {
    const state = get();
    const node = state.getNodeById(nodeId);
    const newParent = state.getNodeById(newParentId);
    
    if (!node || !newParent || newParent.type !== 'dir') return;
    
    if (node.type === 'file') {
      state.createFile(newParentId, node.name, node.content);
    } else {
      state.createDirectory(newParentId, node.name);
    }
  },
}));