import { create } from 'zustand';
import type { WindowState, WindowManagerState, WindowStatus, WindowPosition, WindowSize } from '../types/window';

// 生成唯一 ID
const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

interface WindowStore extends WindowManagerState {
  // 窗口操作
  openWindow: (appId: string, title: string, position?: WindowPosition, size?: WindowSize, params?: Record<string, any>) => string;
  closeWindow: (windowId: string) => void;
  closeAllWindows: () => void;
  
  // 窗口状态
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  fullscreenWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  
  // 窗口属性
  moveWindow: (windowId: string, position: WindowPosition) => void;
  resizeWindow: (windowId: string, size: WindowSize) => void;
  setWindowTitle: (windowId: string, title: string) => void;
  
  // 层级管理
  bringToFront: (windowId: string) => void;
  sendToBack: (windowId: string) => void;
  
  // 活动窗口
  setActiveWindow: (windowId: string | null) => void;
  
  // 工具函数
  getWindowById: (windowId: string) => WindowState | undefined;
  getWindowsByAppId: (appId: string) => WindowState[];
  getActiveWindow: () => WindowState | undefined;
  isWindowOpen: (appId: string) => boolean;
}

export const useWindowStore = create<WindowStore>((set, get) => ({
  activeWindows: [],
  activeWindowId: null,
  nextZIndex: 1000,

  openWindow: (appId, title, position, size = { width: 800, height: 600 }, params) => {
    const id = generateId();
    const now = Date.now();
    
    // 计算默认位置：屏幕中央（如果未指定位置）
    const defaultPosition: WindowPosition = position || {
      x: Math.max(50, (window.innerWidth - size.width) / 2),
      y: Math.max(50, (window.innerHeight - size.height) / 2),
    };
    
    const newWindow: WindowState = {
      id,
      appId,
      title,
      zIndex: get().nextZIndex,
      position: defaultPosition,
      size,
      status: 'normal',
      isActive: true,
      isResizable: true,
      isMovable: true,
      minWidth: 400,
      minHeight: 300,
      createdAt: now,
      updatedAt: now,
      params,
    };

    set((state) => {
      // 将其他窗口设为非活动
      const updatedWindows = state.activeWindows.map(win => ({
        ...win,
        isActive: false,
      }));

      return {
        activeWindows: [...updatedWindows, newWindow],
        activeWindowId: id,
        nextZIndex: state.nextZIndex + 1,
      };
    });

    return id;
  },

  closeWindow: (windowId) => {
    set((state) => {
      const filteredWindows = state.activeWindows.filter(win => win.id !== windowId);
      
      // 如果关闭的是活动窗口，则激活最后一个窗口
      let newActiveWindowId = state.activeWindowId;
      if (state.activeWindowId === windowId) {
        const lastWindow = filteredWindows[filteredWindows.length - 1];
        newActiveWindowId = lastWindow ? lastWindow.id : null;
        
        // 将新活动窗口设为活动状态
        if (lastWindow) {
          const updatedWindows = filteredWindows.map(win => ({
            ...win,
            isActive: win.id === lastWindow.id,
          }));
          return {
            activeWindows: updatedWindows,
            activeWindowId: newActiveWindowId,
          };
        }
      }

      return {
        activeWindows: filteredWindows,
        activeWindowId: newActiveWindowId,
      };
    });
  },

  closeAllWindows: () => {
    set({
      activeWindows: [],
      activeWindowId: null,
    });
  },

  minimizeWindow: (windowId) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win =>
        win.id === windowId
          ? { ...win, status: 'minimized' as WindowStatus, updatedAt: Date.now() }
          : win
      ),
    }));
  },

  maximizeWindow: (windowId) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win => {
        if (win.id !== windowId) return win;
        
        // 保存当前位置和尺寸（用于还原）
        if (win.status === 'normal') {
          return {
            ...win,
            status: 'maximized' as WindowStatus,
            lastPosition: { ...win.position },
            lastSize: { ...win.size },
            position: { x: 0, y: 0 },
            size: { width: window.innerWidth, height: window.innerHeight },
            updatedAt: Date.now(),
          };
        }
        
        // 如果已经是最大化，则还原
        return {
          ...win,
          status: 'normal' as WindowStatus,
          position: win.lastPosition || win.position,
          size: win.lastSize || win.size,
          lastPosition: undefined,
          lastSize: undefined,
          updatedAt: Date.now(),
        };
      }),
    }));
  },

  fullscreenWindow: (windowId) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win => {
        if (win.id !== windowId) return win;
        
        // 保存当前位置和尺寸（用于还原）
        return {
          ...win,
          status: 'fullscreen' as WindowStatus,
          lastPosition: win.status === 'normal' ? { ...win.position } : win.lastPosition,
          lastSize: win.status === 'normal' ? { ...win.size } : win.lastSize,
          position: { x: 0, y: 0 },
          size: { width: window.innerWidth, height: window.innerHeight },
          updatedAt: Date.now(),
        };
      }),
    }));
  },

  restoreWindow: (windowId) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win => {
        if (win.id !== windowId) return win;
        
        // 还原到之前保存的位置和尺寸
        return {
          ...win,
          status: 'normal' as WindowStatus,
          position: win.lastPosition || win.position,
          size: win.lastSize || win.size,
          lastPosition: undefined,
          lastSize: undefined,
          updatedAt: Date.now(),
        };
      }),
    }));
  },

  moveWindow: (windowId, position) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win =>
        win.id === windowId
          ? { ...win, position, updatedAt: Date.now() }
          : win
      ),
    }));
  },

  resizeWindow: (windowId, size) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win => {
        if (win.id !== windowId) return win;
        
        // 检查最小/最大尺寸限制
        let newSize = { ...size };
        if (win.minWidth && newSize.width < win.minWidth) {
          newSize.width = win.minWidth;
        }
        if (win.minHeight && newSize.height < win.minHeight) {
          newSize.height = win.minHeight;
        }
        if (win.maxWidth && newSize.width > win.maxWidth) {
          newSize.width = win.maxWidth;
        }
        if (win.maxHeight && newSize.height > win.maxHeight) {
          newSize.height = win.maxHeight;
        }

        return { ...win, size: newSize, updatedAt: Date.now() };
      }),
    }));
  },

  setWindowTitle: (windowId, title) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win =>
        win.id === windowId
          ? { ...win, title, updatedAt: Date.now() }
          : win
      ),
    }));
  },

  bringToFront: (windowId) => {
    set((state) => {
      const newZIndex = state.nextZIndex;
      return {
        activeWindows: state.activeWindows.map(win =>
          win.id === windowId
            ? { ...win, zIndex: newZIndex, isActive: true, updatedAt: Date.now() }
            : { ...win, isActive: false }
        ),
        activeWindowId: windowId,
        nextZIndex: newZIndex + 1,
      };
    });
  },

  sendToBack: (windowId) => {
    set((state) => {
      const minZIndex = Math.min(...state.activeWindows.map(win => win.zIndex));
      return {
        activeWindows: state.activeWindows.map(win =>
          win.id === windowId
            ? { ...win, zIndex: minZIndex - 1, updatedAt: Date.now() }
            : win
        ),
      };
    });
  },

  setActiveWindow: (windowId) => {
    set((state) => ({
      activeWindows: state.activeWindows.map(win => ({
        ...win,
        isActive: win.id === windowId,
      })),
      activeWindowId: windowId,
    }));
  },

  getWindowById: (windowId) => {
    return get().activeWindows.find(win => win.id === windowId);
  },

  getWindowsByAppId: (appId) => {
    return get().activeWindows.filter(win => win.appId === appId);
  },

  getActiveWindow: () => {
    const state = get();
    return state.activeWindows.find(win => win.id === state.activeWindowId);
  },

  isWindowOpen: (appId) => {
    return get().activeWindows.some(win => win.appId === appId);
  },
}));