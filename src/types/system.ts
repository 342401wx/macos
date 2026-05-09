export interface SystemTime {
  currentTime: Date;
  timezone: string;
  is24HourFormat: boolean;
  showSeconds: boolean;
}

export interface WallpaperSettings {
  currentWallpaper: string; // 壁纸路径或 URL
  wallpapers: string[]; // 可用壁纸列表
  changeInterval?: number; // 自动更换间隔（分钟）
  changeOnBoot?: boolean; // 启动时更换
}

export interface SystemState {
  time: SystemTime;
  wallpaper: WallpaperSettings;
  isDarkMode: boolean; // 深色模式
  accentColor: string; // 强调色
  fontSize: number; // 系统字体大小
  language: string; // 系统语言
  notifications: Notification[]; // 通知列表
  isBooted: boolean; // 是否已启动
  bootTime?: number; // 启动时间戳
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: number;
  isRead: boolean;
  appId?: string; // 来源应用
  icon?: string; // 通知图标
}