import { create } from 'zustand';
import type { SystemState, Notification } from '../types/system';

// 生成唯一 ID
const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// 默认壁纸列表
const defaultWallpapers = [
  '/wallpapers/sonoma.jpg',
  '/wallpapers/ventura.jpg',
  '/wallpapers/monterey.jpg',
  '/wallpapers/big-sur.jpg',
  '/wallpapers/catalina.jpg',
];

interface SystemStore extends SystemState {
  // 时间操作
  updateTime: () => void;
  setTimeFormat: (is24Hour: boolean) => void;
  setShowSeconds: (show: boolean) => void;
  
  // 壁纸操作
  setWallpaper: (wallpaper: string) => void;
  addWallpaper: (wallpaper: string) => void;
  removeWallpaper: (wallpaper: string) => void;
  setWallpaperChangeInterval: (interval: number) => void;
  setWallpaperChangeOnBoot: (change: boolean) => void;
  
  // 系统设置
  toggleDarkMode: () => void;
  setAccentColor: (color: string) => void;
  setFontSize: (size: number) => void;
  setLanguage: (language: string) => void;
  
  // 通知操作
  addNotification: (title: string, message: string, appId?: string, icon?: string) => void;
  removeNotification: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  
  // 系统操作
  bootSystem: () => void;
  shutdownSystem: () => void;
  restartSystem: () => void;
  
  // 工具函数
  getUnreadNotificationCount: () => number;
  getNotificationsByApp: (appId: string) => Notification[];
}

export const useSystemStore = create<SystemStore>((set, get) => ({
  time: {
    currentTime: new Date(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    is24HourFormat: true,
    showSeconds: false,
  },
  wallpaper: {
    currentWallpaper: '/wallpapers/sonoma.jpg',
    wallpapers: defaultWallpapers,
    changeInterval: 30,
    changeOnBoot: false,
  },
  isDarkMode: false,
  accentColor: '#007AFF', // macOS 默认蓝色
  fontSize: 14,
  language: 'zh-CN',
  notifications: [],
  isBooted: false,
  bootTime: undefined,

  updateTime: () => {
    set((state) => ({
      time: {
        ...state.time,
        currentTime: new Date(),
      },
    }));
  },

  setTimeFormat: (is24Hour) => {
    set((state) => ({
      time: {
        ...state.time,
        is24HourFormat: is24Hour,
      },
    }));
  },

  setShowSeconds: (show) => {
    set((state) => ({
      time: {
        ...state.time,
        showSeconds: show,
      },
    }));
  },

  setWallpaper: (wallpaper) => {
    set((state) => ({
      wallpaper: {
        ...state.wallpaper,
        currentWallpaper: wallpaper,
      },
    }));
  },

  addWallpaper: (wallpaper) => {
    set((state) => ({
      wallpaper: {
        ...state.wallpaper,
        wallpapers: [...state.wallpaper.wallpapers, wallpaper],
      },
    }));
  },

  removeWallpaper: (wallpaper) => {
    set((state) => ({
      wallpaper: {
        ...state.wallpaper,
        wallpapers: state.wallpaper.wallpapers.filter(w => w !== wallpaper),
      },
    }));
  },

  setWallpaperChangeInterval: (interval) => {
    set((state) => ({
      wallpaper: {
        ...state.wallpaper,
        changeInterval: interval,
      },
    }));
  },

  setWallpaperChangeOnBoot: (change) => {
    set((state) => ({
      wallpaper: {
        ...state.wallpaper,
        changeOnBoot: change,
      },
    }));
  },

  toggleDarkMode: () => {
    set((state) => ({
      isDarkMode: !state.isDarkMode,
    }));
  },

  setAccentColor: (color) => {
    set({ accentColor: color });
  },

  setFontSize: (size) => {
    set({ fontSize: size });
  },

  setLanguage: (language) => {
    set({ language });
  },

  addNotification: (title, message, appId, icon) => {
    const now = Date.now();
    const newNotification: Notification = {
      id: generateId(),
      title,
      message,
      timestamp: now,
      isRead: false,
      appId,
      icon,
    };

    set((state) => ({
      notifications: [newNotification, ...state.notifications],
    }));
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id),
    }));
  },

  markNotificationAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map(n =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    }));
  },

  clearAllNotifications: () => {
    set({ notifications: [] });
  },

  bootSystem: () => {
    const now = Date.now();
    set({
      isBooted: true,
      bootTime: now,
      time: {
        ...get().time,
        currentTime: new Date(),
      },
    });

    // 添加启动通知
    get().addNotification(
      '系统启动',
      'macOS 已成功启动',
      'system',
      'system-icon'
    );
  },

  shutdownSystem: () => {
    set({
      isBooted: false,
      bootTime: undefined,
    });
  },

  restartSystem: () => {
    const { shutdownSystem, bootSystem } = get();
    shutdownSystem();
    // 模拟重启延迟
    setTimeout(() => {
      bootSystem();
    }, 1000);
  },

  getUnreadNotificationCount: () => {
    return get().notifications.filter(n => !n.isRead).length;
  },

  getNotificationsByApp: (appId) => {
    return get().notifications.filter(n => n.appId === appId);
  },
}));