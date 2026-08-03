import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSystemStore, useTimeStore } from '../stores';

// 苹果 Logo SVG 组件
const AppleLogo = () => (
  <svg width="14" height="17" viewBox="0 0 14 17" fill="currentColor" className="opacity-90">
    <path d="M13.1 12.5c-.3.7-.5 1-.9 1.6-.6.8-1.4 1.9-2.4 1.9s-1.4-.8-2.6-.8c-1.3 0-1.6.8-2.7.8S2 14.8 1.3 13.8c-1.5-2.2-1.6-5.7.7-7.4.9-.7 2.1-1.1 3.2-1.1 1.3 0 2.1.8 2.9.8.8 0 1.8-.9 3.1-.8.5 0 2 .2 3 1.5-2.7 1.5-2.3 5.2.9 5.7zM9.3 3.4c.5-.6.9-1.5.8-2.4-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.7 2.3.9.1 1.7-.4 2.2-1.1z"/>
  </svg>
);

// Wi-Fi 图标
const WifiIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
    <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
    <line x1="12" y1="20" x2="12.01" y2="20"/>
  </svg>
);

// 电池图标
const BatteryIcon = () => (
  <svg width="20" height="11" viewBox="0 0 25 13" fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="0.5" y="0.5" width="20" height="12" rx="2.5" ry="2.5"/>
    <line x1="23" y1="4.5" x2="23" y2="8.5" strokeLinecap="round"/>
    <rect x="2" y="2" width="16" height="9" rx="1.5" fill="currentColor" opacity="0.3"/>
  </svg>
);

// 蓝牙图标
const BluetoothIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/>
  </svg>
);

// 搜索图标
const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

// 菜单栏项目
const menuItems = [
  { label: 'Finder', isBold: true },
  { label: '文件' },
  { label: '编辑' },
  { label: '显示' },
  { label: '前往' },
  { label: '窗口' },
  { label: '帮助' },
];

export const MenuBar = ({
  onShowNotificationCenter,
  onShowControlCenter
}: {
  onShowNotificationCenter: () => void;
  onShowControlCenter: () => void;
}) => {
  // 精细 selector：只订阅 isDarkMode，不会因时间更新而重渲染
  const isDarkMode = useSystemStore((s) => s.isDarkMode);
  // 时间数据来自独立 store —— 只有 MenuBar 订阅它
  const currentTime = useTimeStore((s) => s.currentTime);
  const is24HourFormat = useTimeStore((s) => s.is24HourFormat);
  const showSeconds = useTimeStore((s) => s.showSeconds);
  const updateTime = useTimeStore((s) => s.updateTime);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // 全局唯一的秒针计时源
  useEffect(() => {
    const timer = setInterval(() => {
      updateTime();
    }, 1000);
    return () => clearInterval(timer);
  }, [updateTime]);

  // 格式化时间
  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = is24HourFormat ? '' : hours >= 12 ? 'PM' : 'AM';
    const displayHours = is24HourFormat ? hours : hours % 12 || 12;
    const timeStr = `${displayHours}:${minutes.toString().padStart(2, '0')}`;
    return showSeconds ? `${timeStr}:${date.getSeconds().toString().padStart(2, '0')} ${ampm}` : `${timeStr} ${ampm}`;
  };

  // 格式化日期
  const formatDate = (date: Date) => {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    return `${days[date.getDay()]} ${months[date.getMonth()]} ${date.getDate()}日`;
  };

  return (
    <motion.div
      initial={{ y: -28 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="menubar fixed top-0 left-0 right-0 no-select gpu-accelerated"
    >
      {/* 左侧菜单 */}
      <div className="flex items-center">
        {/* 苹果 Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="menubar-item cursor-pointer px-2"
        >
          <AppleLogo />
        </motion.div>

        {/* 应用菜单 */}
        {menuItems.map((item) => (
          <div key={item.label} className="relative">
            <button
              className={`menubar-item ${item.isBold ? 'menubar-item-bold' : ''}`}
              onClick={() => setActiveMenu(activeMenu === item.label ? null : item.label)}
              onMouseEnter={() => activeMenu && setActiveMenu(item.label)}
            >
              {item.label}
            </button>
            
            {/* 下拉菜单 */}
            <AnimatePresence>
              {activeMenu === item.label && (
                <>
                  {/* 背景遮罩 */}
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setActiveMenu(null)} 
                  />
                  
                  <motion.div
                    initial={{ opacity: 0, y: -5, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -5, scale: 0.98 }}
                    transition={{ duration: 0.12, ease: 'easeOut' }}
                    className="absolute top-full left-0 mt-0.5 min-w-[220px] rounded-lg shadow-xl py-1.5 z-50"
                    style={{
                      background: isDarkMode 
                        ? 'rgba(40, 40, 40, 0.95)' 
                        : 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(20px) saturate(180%)',
                      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                      border: `0.5px solid ${isDarkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)'}`,
                      boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                    }}
                  >
                    <div className="px-3 py-1.5 text-[13px] hover:bg-[#007AFF] hover:text-white rounded-md mx-1.5 cursor-default">
                      关于 {item.label}
                    </div>
                    <div className="border-t border-black/5 dark:border-white/5 my-1 mx-3" />
                    <div className="px-3 py-1.5 text-[13px] hover:bg-[#007AFF] hover:text-white rounded-md mx-1.5 cursor-default">
                      偏好设置...
                    </div>
                    <div className="px-3 py-1.5 text-[13px] hover:bg-[#007AFF] hover:text-white rounded-md mx-1.5 cursor-default">
                      清空废纸篓...
                    </div>
                    <div className="border-t border-black/5 dark:border-white/5 my-1 mx-3" />
                    <div className="px-3 py-1.5 text-[13px] hover:bg-[#007AFF] hover:text-white rounded-md mx-1.5 cursor-default">
                      退出 {item.label}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* 右侧控制中心 */}
      <div className="flex items-center gap-1">
        {/* 蓝牙 */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="menubar-item px-1.5 py-1"
          onClick={onShowControlCenter}
        >
          <BluetoothIcon />
        </motion.button>

        {/* Wi-Fi */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="menubar-item px-1.5 py-1"
          onClick={onShowControlCenter}
        >
          <WifiIcon />
        </motion.button>

        {/* 电池 */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="menubar-item px-1.5 py-1"
          onClick={onShowControlCenter}
        >
          <BatteryIcon />
        </motion.button>

        {/* 搜索 */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="menubar-item px-1.5 py-1"
        >
          <SearchIcon />
        </motion.button>

        {/* 日期和时间 */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="menubar-item text-[13px] font-medium tracking-tight"
          onClick={onShowNotificationCenter}
        >
          <span className="mr-1.5">{formatDate(currentTime)}</span>
          <span>{formatTime(currentTime)}</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
