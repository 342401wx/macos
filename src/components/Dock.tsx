import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useSystemStore, useWindowStore } from '../stores';

// 应用图标数据
const dockApps = [
  { id: 'finder', name: 'Finder', icon: 'finder', color: '#1E88E5' },
  { id: 'launchpad', name: 'Launchpad', icon: 'launchpad', color: '#607D8B' },
  { id: 'safari', name: 'Safari', icon: 'safari', color: '#2196F3' },
  { id: 'messages', name: '消息', icon: 'messages', color: '#34C759' },
  { id: 'mail', name: '邮件', icon: 'mail', color: '#007AFF' },
  { id: 'maps', name: '地图', icon: 'maps', color: '#34C759' },
  { id: 'photos', name: '照片', icon: 'photos', color: '#FF9500' },
  { id: 'facetime', name: 'FaceTime', icon: 'facetime', color: '#34C759' },
  { id: 'calendar', name: '日历', icon: 'calendar', color: '#FF3B30' },
  { id: 'notes', name: '备忘录', icon: 'notes', color: '#FFCC00' },
  { id: 'reminders', name: '提醒事项', icon: 'reminders', color: '#007AFF' },
  { id: 'appstore', name: 'App Store', icon: 'appstore', color: '#007AFF' },
  { id: 'settings', name: '系统设置', icon: 'settings', color: '#8E8E93' },
];

// 单个 Dock 图标组件
const DockIcon = ({ 
  app, 
  mouseX 
}: { 
  app: typeof dockApps[0]; 
  mouseX: any;
}) => {
  const { openWindow, restoreWindow, bringToFront, isWindowOpen, getWindowsByAppId } = useWindowStore();
  const ref = useRef<HTMLDivElement>(null);

  // 计算图标与鼠标的距离
  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // 根据距离计算缩放比例
  const widthSync = useTransform(distance, [-150, 0, 150], [48, 70, 48]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 200,
    damping: 15,
  });

  // 处理点击
  const handleClick = () => {
    const windows = getWindowsByAppId(app.id);
    const minimizedWindow = windows.find(w => w.status === 'minimized');
    
    if (minimizedWindow) {
      restoreWindow(minimizedWindow.id);
      bringToFront(minimizedWindow.id);
    } else if (isWindowOpen(app.id)) {
      const existingWindow = windows[0];
      if (existingWindow) {
        bringToFront(existingWindow.id);
      }
    } else {
      openWindow(app.id, app.name);
    }
  };

  // 渲染图标
  const renderIcon = () => {
    switch (app.icon) {
      case 'finder':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <linearGradient id="finderBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6EC6FF"/>
                <stop offset="100%" stopColor="#2196F3"/>
              </linearGradient>
            </defs>
            <rect width="120" height="120" rx="26" fill="url(#finderBg)"/>
            <path d="M35 30C35 28 37 26 39 26H81C83 26 85 28 85 30V90C85 92 83 94 81 94H39C37 94 35 92 35 90V30Z" fill="white"/>
            <path d="M45 50H75M45 60H75M45 70H65" stroke="#2196F3" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="60" cy="38" r="4" fill="#2196F3"/>
          </svg>
        );
      case 'safari':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <linearGradient id="safariBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5AC8FA"/>
                <stop offset="100%" stopColor="#007AFF"/>
              </linearGradient>
            </defs>
            <rect width="120" height="120" rx="26" fill="url(#safariBg)"/>
            <circle cx="60" cy="60" r="38" fill="none" stroke="white" strokeWidth="3"/>
            <path d="M60 22L66 45H78L68 55L72 78L60 66L48 78L52 55L42 45H54L60 22Z" fill="white" opacity="0.9"/>
          </svg>
        );
      case 'messages':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <linearGradient id="msgBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5EFF7B"/>
                <stop offset="100%" stopColor="#34C759"/>
              </linearGradient>
            </defs>
            <rect width="120" height="120" rx="26" fill="url(#msgBg)"/>
            <path d="M30 35C30 32 33 30 36 30H84C87 30 90 32 90 35V75C90 78 87 80 84 80H50L35 92V80H36C33 80 30 78 30 75V35Z" fill="white"/>
          </svg>
        );
      case 'mail':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <linearGradient id="mailBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5AC8FA"/>
                <stop offset="100%" stopColor="#007AFF"/>
              </linearGradient>
            </defs>
            <rect width="120" height="120" rx="26" fill="url(#mailBg)"/>
            <path d="M30 40L60 60L90 40" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            <rect x="30" y="38" width="60" height="44" rx="4" stroke="white" strokeWidth="3" fill="none"/>
          </svg>
        );
      case 'calendar':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <rect width="120" height="120" rx="26" fill="white"/>
            <rect x="20" y="20" width="80" height="25" rx="6" fill="#FF3B30"/>
            <text x="60" y="78" textAnchor="middle" fontSize="40" fontWeight="300" fill="#333">
              {new Date().getDate()}
            </text>
            <text x="60" y="38" textAnchor="middle" fontSize="12" fontWeight="600" fill="white">
              {['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date().getDay()]}
            </text>
          </svg>
        );
      case 'notes':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <linearGradient id="notesBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFE066"/>
                <stop offset="100%" stopColor="#FFCC00"/>
              </linearGradient>
            </defs>
            <rect width="120" height="120" rx="26" fill="url(#notesBg)"/>
            <rect x="32" y="28" width="56" height="64" rx="4" fill="white"/>
            <path d="M42 44H78M42 54H78M42 64H68" stroke="#999" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <rect width="120" height="120" rx="26" fill={app.color}/>
            <text x="60" y="68" textAnchor="middle" fontSize="36" fontWeight="600" fill="white">
              {app.name[0]}
            </text>
          </svg>
        );
    }
  };

  return (
    <motion.div
      ref={ref}
      className="dock-icon"
      style={{ width }}
      onClick={handleClick}
    >
      {renderIcon()}
      <div className="dock-indicator" />
    </motion.div>
  );
};

export const Dock = () => {
  const { isDarkMode } = useSystemStore();
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.3 }}
      className="fixed bottom-2 left-1/2 -translate-x-1/2 z-50 no-select gpu-accelerated"
    >
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="dock-container"
      >
        {dockApps.map((app) => (
          <DockIcon key={app.id} app={app} mouseX={mouseX} />
        ))}
        
        {/* 分隔线 */}
        <div 
          className="w-px h-12 mx-1 self-center"
          style={{
            background: isDarkMode 
              ? 'rgba(255,255,255,0.15)' 
              : 'rgba(0,0,0,0.1)',
          }}
        />
        
        {/* 最近使用的应用 */}
        <motion.div
          className="dock-icon"
          style={{ width: 48 }}
        >
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <rect width="120" height="120" rx="26" fill="#8E8E93"/>
            <rect x="30" y="30" width="60" height="60" rx="8" fill="white"/>
            <rect x="40" y="40" width="40" height="40" rx="6" fill="#8E8E93"/>
          </svg>
          <div className="dock-indicator" />
        </motion.div>
        
        <motion.div
          className="dock-icon"
          style={{ width: 48 }}
        >
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <rect width="120" height="120" rx="26" fill="#8E8E93"/>
            <rect x="30" y="30" width="60" height="60" rx="8" fill="white"/>
            <rect x="40" y="40" width="40" height="40" rx="6" fill="#8E8E93"/>
          </svg>
          <div className="dock-indicator" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
