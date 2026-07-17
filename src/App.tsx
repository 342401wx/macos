import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuBar } from './components/MenuBar';
import { DesktopArea } from './components/DesktopArea';
import { Dock } from './components/Dock';
import { WindowShell } from './components/WindowShell';
import { NotificationCenter } from './components/NotificationCenter';
import { ControlCenter } from './components/ControlCenter';
import { useSystemStore, useWindowStore } from './stores';

function App() {
  // 精细 selector：只订阅 isDarkMode，避免其他 store 变更触发 App 全树重渲染
  const isDarkMode = useSystemStore((s) => s.isDarkMode);
  const bootSystem = useSystemStore((s) => s.bootSystem);
  const activeWindows = useWindowStore((s) => s.activeWindows);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);
  const [showControlCenter, setShowControlCenter] = useState(false);

  // 系统启动（时间更新已移至 MenuBar 内部，避免每秒重渲染整棵组件树）
  useEffect(() => {
    bootSystem();
  }, [bootSystem]);

  // 深色模式切换
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div 
      className="relative w-full h-screen overflow-hidden no-select"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' 
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      }}
    >
      {/* 启动画面 */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0 z-[100] flex items-center justify-center bg-black"
          style={{ pointerEvents: 'none' }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center"
          >
            {/* Apple Logo — 用 100x100 viewBox 配合 transform 实现完美居中 */}
            <svg width="80" height="80" viewBox="0 0 100 100" fill="white" className="mb-4" style={{ display: 'block' }}>
              <path d="M78.5 72.5c-1.5 3.5-2.5 5-4.5 8-3 4-7 9.5-12 9.5s-7-4-13-4c-6.5 0-8 4-13.5 4-5.5 0-9-5-12-9.5-7-8.5-8-17-5.5-24 2-5.5 5.5-10 9.5-12.5 3.5-2 7.5-3.5 11.5-3.5 4.5 0 7.5 3 12 3s7-3.5 12.5-3c4 0 8 1.5 11 4-4.5 2.5-7.5 7-6 13.5 1.5 6 5 11 5 11s-3 1.5-5 4.5z" transform="translate(-9, -5)"/>
              <path d="M59.5 27c2.5-3 4-7 3.5-11.5-3.5 0-8 2.5-11 6-2.5 3-4.5 7-3.5 11 4 .5 8-2.5 11-5.5z" transform="translate(-9, -5)"/>
            </svg>
            <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, ease: 'easeInOut' }}
                className="h-full bg-white rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* 菜单栏 */}
      <MenuBar 
        onShowNotificationCenter={() => {
          setShowNotificationCenter(!showNotificationCenter);
          setShowControlCenter(false);
        }}
        onShowControlCenter={() => {
          setShowControlCenter(!showControlCenter);
          setShowNotificationCenter(false);
        }}
      />

      {/* 桌面区域 */}
      <DesktopArea />

      {/* 窗口层 */}
      <AnimatePresence>
        {activeWindows.map((window) => (
          <WindowShell key={window.id} windowState={window} />
        ))}
      </AnimatePresence>

      {/* 通知中心 */}
      <NotificationCenter 
        isOpen={showNotificationCenter} 
        onClose={() => setShowNotificationCenter(false)} 
      />

      {/* 控制中心 */}
      <ControlCenter 
        isOpen={showControlCenter} 
        onClose={() => setShowControlCenter(false)} 
      />

      {/* Dock 栏 */}
      <Dock />
    </div>
  );
}

export default App;