import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  time: string;
  color: string;
}

export const CalendarApp = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week'>('month');
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: '1', date: new Date(), title: '团队会议', time: '10:00', color: '#FF3B30' },
    { id: '2', date: new Date(), title: '午餐', time: '12:00', color: '#34C759' },
    { id: '3', date: new Date(Date.now() + 86400000), title: '项目截止', time: '18:00', color: '#007AFF' },
  ]);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('10:00');
  const [newEventColor, setNewEventColor] = useState('#007AFF');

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

  // 切换到上周/下周
  const prevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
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

  // 获取某日期的事件
  const getEventsForDate = (date: Date) => {
    return events.filter(event => event.date.toDateString() === date.toDateString());
  };

  // 添加事件
  const handleAddEvent = () => {
    if (!newEventTitle.trim()) return;
    const newEvent: CalendarEvent = {
      id: Date.now().toString(),
      date: selectedDate,
      title: newEventTitle,
      time: newEventTime,
      color: newEventColor,
    };
    setEvents([...events, newEvent]);
    setNewEventTitle('');
    setNewEventTime('10:00');
    setShowAddEvent(false);
  };

  // 删除事件
  const deleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  // 获取当前周的日期
  const getWeekDates = () => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    startOfWeek.setDate(startOfWeek.getDate() - day);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(d.getDate() + i);
      return d;
    });
  };

  const eventColors = ['#007AFF', '#FF3B30', '#34C759', '#FF9500', '#AF52DE', '#FF2D55'];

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
            onClick={view === 'month' ? prevMonth : prevWeek}
            className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button
            onClick={view === 'month' ? nextMonth : nextWeek}
            className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

        <h2 className="text-lg font-semibold">
          {view === 'month'
            ? `${currentDate.getFullYear()}年 ${getMonthName(currentDate)}`
            : `第 ${Math.ceil(currentDate.getDate() / 7)} 周, ${currentDate.getFullYear()}年`
          }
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
        <div className="flex-1 p-4 overflow-y-auto">
          {view === 'month' ? (
            <>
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
            </>
          ) : (
            /* 周视图 */
            <>
              <div className="grid grid-cols-7 gap-2 mb-2">
                {getWeekDates().map((date, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedDate(date)}
                    className={`text-center p-2 rounded-lg ${
                      selectedDate.toDateString() === date.toDateString()
                        ? 'bg-blue-100 dark:bg-blue-900/50'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className="text-xs text-gray-500">{getWeekDays()[i]}</div>
                    <div className={`text-lg ${date.toDateString() === new Date().toDateString() ? 'text-blue-500 font-bold' : ''}`}>
                      {date.getDate()}
                    </div>
                  </button>
                ))}
              </div>

              {/* 周视图事件列表 */}
              <div className="space-y-2">
                {getEventsForDate(selectedDate).length > 0 ? (
                  getEventsForDate(selectedDate).map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center p-3 rounded-lg border-l-4 bg-gray-50 dark:bg-gray-800"
                      style={{ borderLeftColor: event.color }}
                    >
                      <div className="flex-1">
                        <div className="font-medium">{event.title}</div>
                        <div className="text-sm text-gray-500">{event.time}</div>
                      </div>
                      <button
                        onClick={() => deleteEvent(event.id)}
                        className="p-1 text-gray-400 hover:text-red-500 rounded"
                      >
                        ×
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <p>当天没有事件</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* 侧边栏 - 选中日期的事件 */}
        <div className="w-64 border-l border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
          <h3 className="font-semibold mb-2">{formatDate(selectedDate)}</h3>

          <div className="space-y-3">
            {getEventsForDate(selectedDate).length > 0 ? (
              getEventsForDate(selectedDate).map((event) => (
                <div
                  key={event.id}
                  className="p-3 rounded-lg border-l-4 bg-gray-50 dark:bg-gray-800"
                  style={{ borderLeftColor: event.color }}
                >
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{event.title}</div>
                    <button
                      onClick={() => deleteEvent(event.id)}
                      className="p-1 text-gray-400 hover:text-red-500 rounded text-xs"
                    >
                      ×
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">{event.time}</div>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-400 text-center py-4">
                没有事件
              </div>
            )}
          </div>

          <button
            onClick={() => setShowAddEvent(true)}
            className="w-full mt-4 px-3 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            + 添加事件
          </button>
        </div>
      </div>

      {/* 添加事件弹窗 */}
      <AnimatePresence>
        {showAddEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddEvent(false)}
              className="absolute inset-0 bg-black/30"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 w-96 z-10"
            >
              <h3 className="text-lg font-semibold mb-4">添加事件</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-500 mb-1">标题</label>
                  <input
                    type="text"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    placeholder="事件标题"
                    className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-md border-none outline-none"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">时间</label>
                  <input
                    type="time"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-md border-none outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">颜色</label>
                  <div className="flex space-x-2">
                    {eventColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewEventColor(color)}
                        className={`w-6 h-6 rounded-full ${newEventColor === color ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={() => setShowAddEvent(false)}
                  className="px-4 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  取消
                </button>
                <button
                  onClick={handleAddEvent}
                  disabled={!newEventTitle.trim()}
                  className="px-4 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  添加
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
