export type WindowStatus = 'normal' | 'minimized' | 'maximized' | 'fullscreen';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: string; // 窗口唯一 ID
  appId: string; // 应用 ID，如 'finder', 'safari', 'terminal'
  title: string; // 窗口标题
  zIndex: number; // 层级
  position: WindowPosition; // 位置坐标
  size: WindowSize; // 窗口大小
  status: WindowStatus; // 缩放状态
  isActive: boolean; // 是否活动窗口
  isResizable: boolean; // 是否可调整大小
  isMovable: boolean; // 是否可移动
  minWidth?: number; // 最小宽度
  minHeight?: number; // 最小高度
  maxWidth?: number; // 最大宽度
  maxHeight?: number; // 最大高度
  createdAt: number; // 创建时间戳
  updatedAt: number; // 更新时间戳
  params?: Record<string, any>; // 应用特定参数
  lastPosition?: WindowPosition; // 放大前的位置
  lastSize?: WindowSize; // 放大前的尺寸
}

export interface WindowManagerState {
  activeWindows: WindowState[];
  activeWindowId: string | null; // 当前活动窗口 ID
  nextZIndex: number; // 下一个窗口的 Z-index
}