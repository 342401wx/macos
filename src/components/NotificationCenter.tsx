import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSystemStore } from '../stores';

export const NotificationCenter = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const isDarkMode = useSystemStore((s) => s.isDarkMode);
  const notifications = useSystemStore((s) => s.notifications);
  const removeNotification = useSystemStore((s) => s.removeNotification);
  const clearAllNotifications = useSystemStore((s) => s.clearAllNotifications);
  const markNotificationAsRead = useSystemStore((s) => s.markNotificationAsRead);

  const [activeTab, setActiveTab] = useState<'notifications' | 'widgets'>('widgets');

  // 小组件数据
  const widgets = [
    {
      id: 'weather',
      title: '天气',
      content: (
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-bold">22°</div>
            <div className="text-sm text-gray-500">晴朗</div>
          </div>
          <div className="text-4xl">☀️</div>
        </div>
      ),
    },
    {
      id: 'calendar',
      title: '日历',
      content: (
        <div>
          <div className="text-sm text-gray-500">今天</div>
          <div className="font-medium">团队会议</div>
          <div className="text-sm text-gray-500">10:00 - 11:00</div>
        </div>
      ),
    },
    {
      id: 'stocks',
      title: '股票',
      content: (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium">AAPL</span>
            <span className="text-green-500">+2.5%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">GOOGL</span>
            <span className="text-red-500">-1.2%</span>
          </div>
        </div>
      ),
    },
    {
      id: 'world-clock',
      title: '世界时钟',
      content: (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">北京</span>
            <span className="font-medium">{new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">纽约</span>
            <span className="font-medium">{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'America/New_York' })}</span>
          </div>
        </div>
      ),
    },
  ];

  // 格式化通知时间
  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
    return new Date(timestamp).toLocaleDateString('zh-CN');
  };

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

          {/* 通知中心面板 */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
            className="fixed right-0 top-0 bottom-0 w-[380px] z-[70] overflow-hidden"
            style={{
              background: isDarkMode ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderLeft: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
            }}
          >
            <div className="h-full flex flex-col">
              {/* 头部 */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold">通知中心</h2>
                  <button
                    onClick={onClose}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                  </button>
                </div>
                {/* 标签切换 */}
                <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
                  <button
                    onClick={() => setActiveTab('widgets')}
                    className={`flex-1 px-3 py-1.5 text-sm rounded ${activeTab === 'widgets' ? 'bg-white dark:bg-gray-700 shadow' : ''}`}
                  >
                    小组件
                  </button>
                  <button
                    onClick={() => setActiveTab('notifications')}
                    className={`flex-1 px-3 py-1.5 text-sm rounded ${activeTab === 'notifications' ? 'bg-white dark:bg-gray-700 shadow' : ''}`}
                  >
                    通知
                    {notifications.filter(n => !n.isRead).length > 0 && (
                      <span className="ml-1 px-1.5 py-0.5 text-xs bg-red-500 text-white rounded-full">
                        {notifications.filter(n => !n.isRead).length}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* 内容区域 */}
              <div className="flex-1 overflow-y-auto">
                {activeTab === 'widgets' ? (
                  /* 小组件 */
                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {widgets.map((widget) => (
                        <div
                          key={widget.id}
                          className="p-3 rounded-xl"
                          style={{
                            background: isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
                          }}
                        >
                          <div className="text-xs font-medium text-gray-500 mb-2">{widget.title}</div>
                          {widget.content}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* 通知列表 */
                  <div className="p-4">
                    {notifications.length > 0 && (
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-medium text-gray-500">通知</h3>
                        <button
                          onClick={clearAllNotifications}
                          className="text-sm text-blue-500 hover:text-blue-600"
                        >
                          清除全部
                        </button>
                      </div>
                    )}
                    {notifications.length === 0 ? (
                      <div className="text-center py-8 text-gray-400">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-3">
                          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
                        </svg>
                        <p>没有新通知</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {notifications.map((notification) => (
                          <motion.div
                            key={notification.id}
                            layout
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 100 }}
                            className="relative p-3 rounded-xl"
                            style={{
                              background: isDarkMode ? 'rgba(50, 50, 50, 0.8)' : 'rgba(240, 240, 240, 0.8)',
                              borderLeft: notification.isRead ? 'none' : '3px solid #007AFF',
                            }}
                          >
                            <button
                              onClick={() => removeNotification(notification.id)}
                              className="absolute top-2 right-2 w-5 h-5 flex items-center justify-center rounded-full hover:bg-gray-300 dark:hover:bg-gray-600"
                            >
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M6 18L18 6M6 6l12 12"/>
                              </svg>
                            </button>
                            <div className="flex items-start space-x-3">
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                                style={{ backgroundColor: '#007AFF20' }}
                              >
                                📱
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs text-gray-500">{notification.appId || '系统'}</span>
                                  <span className="text-xs text-gray-400">{formatTime(notification.timestamp)}</span>
                                </div>
                                <div className="font-medium text-sm">{notification.title}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                  {notification.message}
                                </div>
                                {!notification.isRead && (
                                  <button
                                    onClick={() => markNotificationAsRead(notification.id)}
                                    className="text-xs text-blue-500 mt-1 hover:underline"
                                  >
                                    标记为已读
                                  </button>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
