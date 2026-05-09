/**
 * 后端 API 服务
 * 用于与 Spring Boot 后端通信
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// API 响应类型
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// VFS 节点类型
export interface VfsNodeResponse {
  id: string;
  name: string;
  type: 'file' | 'dir';
  path: string;
  parentId: string | null;
  content: string | null;
  extension: string | null;
  icon: string | null;
  size: number;
  permissions: string;
  createdAt: string;
  updatedAt: string;
  children?: VfsNodeResponse[];
}

// 创建节点请求
export interface CreateNodeRequest {
  name: string;
  type: 'file' | 'dir';
  parentId: string;
  content?: string;
  extension?: string;
}

// 更新节点请求
export interface UpdateNodeRequest {
  id: string;
  name?: string;
  content?: string;
  path?: string;
  parentId?: string;
}

// 批量更新请求
export interface BatchUpdateRequest {
  updates?: UpdateNodeRequest[];
  deleteIds?: string[];
}

// API 错误类
export class ApiError extends Error {
  public status: number;
  
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// 通用请求方法
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(response.status, errorData.message || `请求失败: ${response.status}`);
  }

  return response.json();
}

// VFS API
export const vfsApi = {
  /**
   * 获取整个文件系统树
   */
  async getTree(): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>('/fs/tree');
    return response.data;
  },

  /**
   * 根据路径获取节点
   */
  async getNodeByPath(path: string): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>(
      `/fs/node?path=${encodeURIComponent(path)}`
    );
    return response.data;
  },

  /**
   * 根据 ID 获取节点
   */
  async getNodeById(id: string): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>(`/fs/node/${id}`);
    return response.data;
  },

  /**
   * 创建新节点
   */
  async createNode(nodeData: CreateNodeRequest): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>('/fs/node', {
      method: 'POST',
      body: JSON.stringify(nodeData),
    });
    return response.data;
  },

  /**
   * 更新节点
   */
  async updateNode(id: string, nodeData: UpdateNodeRequest): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>(`/fs/node/${id}`, {
      method: 'PUT',
      body: JSON.stringify(nodeData),
    });
    return response.data;
  },

  /**
   * 更新文件内容
   */
  async updateFileContent(id: string, content: string): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>(`/fs/node/${id}/content`, {
      method: 'PUT',
      body: JSON.stringify(content),
    });
    return response.data;
  },

  /**
   * 删除节点
   */
  async deleteNode(id: string): Promise<void> {
    await request<ApiResponse<void>>(`/fs/node/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * 重命名节点
   */
  async renameNode(id: string, newName: string): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>(
      `/fs/rename/${id}?newName=${encodeURIComponent(newName)}`,
      { method: 'POST' }
    );
    return response.data;
  },

  /**
   * 移动节点
   */
  async moveNode(id: string, newParentId: string): Promise<VfsNodeResponse> {
    const response = await request<ApiResponse<VfsNodeResponse>>(
      `/fs/move/${id}?newParentId=${encodeURIComponent(newParentId)}`,
      { method: 'POST' }
    );
    return response.data;
  },

  /**
   * 批量更新
   */
  async batchUpdate(batchData: BatchUpdateRequest): Promise<void> {
    await request<ApiResponse<void>>('/fs/batch', {
      method: 'POST',
      body: JSON.stringify(batchData),
    });
  },

  /**
   * 同步更新（兼容旧接口）
   */
  async syncUpdate(batchData: BatchUpdateRequest): Promise<void> {
    await request<ApiResponse<void>>('/fs/update', {
      method: 'POST',
      body: JSON.stringify(batchData),
    });
  },

  /**
   * 初始化默认文件系统
   */
  async initialize(): Promise<void> {
    await request<ApiResponse<void>>('/fs/initialize', {
      method: 'POST',
    });
  },
};

export default vfsApi;
