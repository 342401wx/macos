import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSystemStore } from '../stores';

export const ControlCenter = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { isDarkMode, toggleDarkMode, accentColor, setAccentColor } = useSystemStore();
  
  // 控制中心状态
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [doNotDisturb, setDoNotDisturb] = useState(false);
  const [brightness, setBrightness] = useState(75);
  const [volume, setVolume] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);

  // 快捷开关组件
  const ToggleButton = ({ 
    icon, 
    label, 
    enabled, 
    onToggle,
    color = '#007AFF'
  }: { 
    icon: string; 
    label: string; 
    enabled: boolean; 
    onToggle: () => void;
    color?: string;
  }) => (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      className="flex flex-col items-center p-3 rounded-xl"
      style={{
        background: enabled 
          ? color 
          : isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
      }}
    >
      <span className="text-xl mb-1" style={{ filter: enabled ? 'brightness(0) invert(1)' : 'none' }}>
        {icon}
      </span>
      <span className={`text-xs ${enabled ? 'text-white' : ''}`}>{label}</span>
    </motion.button>
  );

  // 滑块组件
  const Slider = ({ 
    icon, 
    value, 
    onChange 
  }: { 
    icon: string; 
    value: number; 
    onChange: (value: number) => void;
  }) => (
    <div className="flex items-center space-x-3 p-3 rounded-xl"
      style={{
        background: isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
      }}
    >
      <span className="text-lg">{icon}</span>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="flex-1"
      />
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60]"
            style={{ background: 'rgba(0,0,0,0.3)' }}
          />

          {/* 控制中心面板 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-4 top-8 w-[320px] z-[70] rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: isDarkMode ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
            }}
          >
            <div className="p-4 space-y-4">
              {/* 网络连接区域 */}
              <div className="grid grid-cols-2 gap-3">
                <ToggleButton
                  icon="✈️"
                  label="飞行模式"
                  enabled={airplaneMode}
                  onToggle={() => setAirplaneMode(!airplaneMode)}
                  color="#FF9500"
                />
                <ToggleButton
                  icon="📶"
                  label="Wi-Fi"
                  enabled={wifiEnabled}
                  onToggle={() => setWifiEnabled(!wifiEnabled)}
                />
                <ToggleButton
                  icon="📶"
                  label="蓝牙"
                  enabled={bluetoothEnabled}
                  onToggle={() => setBluetoothEnabled(!bluetoothEnabled)}
                />
                <ToggleButton
                  icon="🌙"
                  label="勿扰模式"
                  enabled={doNotDisturb}
                  onToggle={() => setDoNotDisturb(!doNotDisturb)}
                  color="#AF52DE"
                />
              </div>

              {/* 显示和音量 */}
              <div className="space-y-3">
                <Slider
                  icon="☀️"
                  value={brightness}
                  onChange={setBrightness}
                />
                <Slider
                  icon="🔊"
                  value={volume}
                  onChange={setVolume}
                />
              </div>

              {/* 音乐播放器 */}
              <div className="p-3 rounded-xl"
                style={{
                  background: isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
                }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white text-xl">
                    🎵
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">正在播放</div>
                    <div className="text-xs text-gray-500">未在播放</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="19 20 9 12 19 4 19 20"/>
                        <line x1="5" y1="19" x2="5" y2="5"/>
                      </svg>
                    </button>
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                    >
                      {isPlaying ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="6" y="4" width="4" height="16"/>
                          <rect x="14" y="4" width="4" height="16"/>
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="5 3 19 12 5 21 5 3"/>
                        </svg>
                      )}
                    </button>
                    <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="5 4 15 12 5 20 5 4"/>
                        <line x1="19" y1="5" x2="19" y2="19"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* 外观切换 */}
              <div className="p-3 rounded-xl"
                style={{
                  background: isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">外观</span>
                  <button
                    onClick={toggleDarkMode}
                    className="px-3 py-1 text-xs rounded-full bg-gray-200 dark:bg-gray-700"
                  >
                    {isDarkMode ? '深色' : '浅色'}
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">强调色</span>
                  <div className="flex space-x-1">
                    {['#007AFF', '#AF52DE', '#FF2D55', '#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#8E8E93'].map((color) => (
                      <button
                        key={color}
                        onClick={() => setAccentColor(color)}
                        className={`w-5 h-5 rounded-full border-2 ${
                          accentColor === color ? 'border-gray-400 dark:border-gray-300 scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* 快捷操作 */}
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 rounded-xl text-center"
                  style={{
                    background: isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
                  }}
                >
                  <div className="text-xl mb-1">🔒</div>
                  <div className="text-xs">锁定屏幕</div>
                </button>
                <button className="p-3 rounded-xl text-center"
                  style={{
                    background: isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
                  }}
                >
                  <div className="text-xl mb-1">📷</div>
                  <div className="text-xs">隔空投送</div>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
