export type FileType = 'file' | 'dir';

export interface VFSNode {
  id: string;
  name: string;
  type: FileType;
  content?: string; // 仅对文件有效
  extension?: string; // 文件扩展名，如 'txt', 'js' 等
  icon?: string; // 图标路径或图标名称
  children?: VFSNode[]; // 仅对目录有效
  parentId?: string; // 父节点 ID，根节点的 parentId 为 undefined
  path: string; // 完整路径，如 '/Users/Admin/Desktop'
  createdAt: number; // 创建时间戳
  modifiedAt: number; // 修改时间戳
  size?: number; // 文件大小（字节），目录可选
  permissions?: {
    readable: boolean;
    writable: boolean;
    executable: boolean;
  };
}

export interface VFSState {
  root: VFSNode;
  currentPath: string;
  selectedNodes: string[]; // 选中的节点 ID 列表
}