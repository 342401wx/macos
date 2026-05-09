import { useState } from 'react';
import { motion } from 'framer-motion';

export const CalendarApp = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week'>('month');

  // 获取月份名称
  const getMonthName = (date: Date) => {
    return date.toLocaleString('zh-CN', { month: 'long' });
  };

  // 获取星期名称
  const getWeekDays = () => ['日', '一', '二', '三', '四', '五', '六'];

  // 获取月份的第一天是星期几
  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  // 获取月份的天数
  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  // 生成日历网格
  const generateCalendarDays = () => {
    const firstDay = getFirstDayOfMonth(currentDate);
    const daysInMonth = getDaysInMonth(currentDate);
    const daysInPrevMonth = getDaysInMonth(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    
    const days: Array<{ date: Date; isCurrentMonth: boolean; isToday: boolean }> = [];

    // 上个月的日期
    for (let i = firstDay - 1; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, daysInPrevMonth - i);
      days.push({ date, isCurrentMonth: false, isToday: false });
    }

    // 本月的日期
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const isToday = date.toDateString() === new Date().toDateString();
      days.push({ date, isCurrentMonth: true, isToday });
    }

    // 下个月的日期
    const remainingDays = 42 - days.length; // 6行 × 7列
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, i);
      days.push({ date, isCurrentMonth: false, isToday: false });
    }

    return days;
  };

  // 切换到上个月
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  // 切换到下个月
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  // 切换到今天
  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  // 格式化日期
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  // 模拟事件
  const events = [
    { date: new Date(), title: '团队会议', time: '10:00', color: '#FF3B30' },
    { date: new Date(), title: '午餐', time: '12:00', color: '#34C759' },
    { date: new Date(Date.now() + 86400000), title: '项目截止', time: '18:00', color: '#007AFF' },
  ];

  const getEventsForDate = (date: Date) => {
    return events.filter(event => event.date.toDateString() === date.toDateString());
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* 工具栏 */}
      <div className="h-12 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <button
            onClick={goToToday}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            今天
          </button>
          <button
            onClick={prevMonth}
            className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button
            onClick={nextMonth}
            className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
        
        <h2 className="text-lg font-semibold">
          {currentDate.getFullYear()}年 {getMonthName(currentDate)}
        </h2>

        <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
          <button
            onClick={() => setView('month')}
            className={`px-2 py-1 text-sm rounded ${view === 'month' ? 'bg-white dark:bg-gray-700 shadow' : ''}`}
          >
            月
          </button>
          <button
            onClick={() => setView('week')}
            className={`px-2 py-1 text-sm rounded ${view === 'week' ? 'bg-white dark:bg-gray-700 shadow' : ''}`}
          >
            周
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* 日历主体 */}
        <div className="flex-1 p-4">
          {/* 星期头 */}
          <div className="grid grid-cols-7 mb-2">
            {getWeekDays().map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* 日期网格 */}
          <div className="grid grid-cols-7 gap-1">
            {generateCalendarDays().map((day, index) => {
              const dayEvents = getEventsForDate(day.date);
              const isSelected = day.date.toDateString() === selectedDate.toDateString();
              
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedDate(day.date)}
                  className={`
                    relative p-2 rounded-lg text-sm transition-colors
                    ${!day.isCurrentMonth ? 'text-gray-300 dark:text-gray-600' : ''}
                    ${day.isToday ? 'bg-blue-500 text-white' : ''}
                    ${isSelected && !day.isToday ? 'bg-blue-100 dark:bg-blue-900/50 ring-2 ring-blue-500' : ''}
                    ${!day.isToday && !isSelected ? 'hover:bg-gray-100 dark:hover:bg-gray-800' : ''}
                  `}
                >
                  <span className="block text-center">{day.date.getDate()}</span>
                  {dayEvents.length > 0 && (
                    <div className="flex justify-center mt-1">
                      {dayEvents.slice(0, 2).map((event, i) => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full mx-0.5"
                          style={{ backgroundColor: event.color }}
                        />
                      ))}
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* 侧边栏 - 选中日期的事件 */}
        <div className="w-64 border-l border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
          <h3 className="font-semibold mb-2">{formatDate(selectedDate)}</h3>
          
          <div className="space-y-3">
            {getEventsForDate(selectedDate).length > 0 ? (
              getEventsForDate(selectedDate).map((event, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg border-l-4 bg-gray-50 dark:bg-gray-800"
                  style={{ borderLeftColor: event.color }}
                >
                  <div className="font-medium">{event.title}</div>
                  <div className="text-sm text-gray-500">{event.time}</div>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-400 text-center py-4">
                没有事件
              </div>
            )}
          </div>

          <button className="w-full mt-4 px-3 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
            + 添加事件
          </button>
        </div>
      </div>
    </div>
  );
};
