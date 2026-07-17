import { create } from 'zustand';

interface TimeState {
  currentTime: Date;
  is24HourFormat: boolean;
  showSeconds: boolean;
  updateTime: () => void;
  setTimeFormat: (is24Hour: boolean) => void;
  setShowSeconds: (show: boolean) => void;
}

/**
 * 独立的时间 store —— 与 systemStore 隔离。
 * 这样每秒的 currentTime 更新只会触发 MenuBar 的重渲染，
 * 而不会波及 Dock / WindowShell / DesktopArea 等无关组件。
 */
export const useTimeStore = create<TimeState>((set) => ({
  currentTime: new Date(),
  is24HourFormat: true,
  showSeconds: false,

  updateTime: () => {
    set({ currentTime: new Date() });
  },

  setTimeFormat: (is24Hour) => {
    set({ is24HourFormat: is24Hour });
  },

  setShowSeconds: (show) => {
    set({ showSeconds: show });
  },
}));
