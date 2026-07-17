import { useCallback, useState, useRef, memo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useWindowStore, useSystemStore } from '../stores';
import type { WindowState } from '../types/window';
import { FinderApp, SafariApp, TerminalApp, CalculatorApp, TextEditApp, SettingsApp, CalendarApp, NotesApp, PhotosApp } from './apps';

// ============================================
// 缩放方向类型
// ============================================
type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' | null;

// ============================================
// macOS 精准交通灯按钮
// ============================================
const TrafficLights = memo(({
  onClose,
  onMinimize,
  onMaximize,
  isActive,
  isHovered,
  onHoverChange,
  isMaximized,
}: {
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  isActive: boolean;
  isHovered: boolean;
  onHoverChange: (hovered: boolean) => void;
  isMaximized: boolean;
}) => {
  return (
    <div 
      className="flex items-center"
      style={{ gap: '8px', paddingLeft: '2px' }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {/* 关闭 - #FF5F57 */}
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="window-control-btn relative flex items-center justify-center"
        style={{
          width: 12, height: 12, borderRadius: '50%',
          background: isActive ? '#FF5F57' : '#808080',
          border: isActive ? '0.5px solid #E0443E' : '0.5px solid #666',
          boxShadow: isActive ? 'inset 0 1px 0.5px rgba(255,255,255,0.25)' : 'none',
          transition: 'all 0.1s ease',
        }}
        aria-label="关闭"
      >
        {isHovered && isActive && (
          <svg width="8" height="7" viewBox="0 0 8 7" fill="none" style={{ position: 'absolute' }}>
            <path d="M1 0.5L7 6.5M7 0.5L1 6.5" stroke="rgba(73,0,0,0.7)" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        )}
      </button>

      {/* 最小化 - #FFBD2E */}
      <button
        onClick={(e) => { e.stopPropagation(); onMinimize(); }}
        className="window-control-btn relative flex items-center justify-center"
        style={{
          width: 12, height: 12, borderRadius: '50%',
          background: isActive ? '#FFBD2E' : '#808080',
          border: isActive ? '0.5px solid #DEA123' : '0.5px solid #666',
          boxShadow: isActive ? 'inset 0 1px 0.5px rgba(255,255,255,0.25)' : 'none',
          transition: 'all 0.1s ease',
        }}
        aria-label="最小化"
      >
        {isHovered && isActive && (
          <svg width="8" height="2" viewBox="0 0 8 2" fill="none" style={{ position: 'absolute' }}>
            <path d="M0.5 1H7.5" stroke="rgba(100,60,0,0.7)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        )}
      </button>

      {/* 全屏/还原 - #28C840 */}
      <button
        onClick={(e) => { e.stopPropagation(); onMaximize(); }}
        className="window-control-btn relative flex items-center justify-center"
        style={{
          width: 12, height: 12, borderRadius: '50%',
          background: isActive ? '#28C840' : '#808080',
          border: isActive ? '0.5px solid #1AAB29' : '0.5px solid #666',
          boxShadow: isActive ? 'inset 0 1px 0.5px rgba(255,255,255,0.25)' : 'none',
          transition: 'all 0.1s ease',
        }}
        aria-label={isMaximized ? '还原' : '全屏'}
      >
        {isHovered && isActive && (
          isMaximized ? (
            // 还原图标 - 两个向内的箭头
            <svg width="8" height="7" viewBox="0 0 8 7" fill="none" style={{ position: 'absolute' }}>
              <path d="M2.5 0.5V2.5H0.5" stroke="rgba(0,50,0,0.7)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5.5 6.5V4.5H7.5" stroke="rgba(0,50,0,0.7)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            // 放大图标 - 两个向外的箭头
            <svg width="8" height="7" viewBox="0 0 8 7" fill="none" style={{ position: 'absolute' }}>
              <path d="M0.5 3V0.5H3" stroke="rgba(0,50,0,0.7)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7.5 4V6.5H5" stroke="rgba(0,50,0,0.7)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )
        )}
      </button>
    </div>
  );
});
TrafficLights.displayName = 'TrafficLights';

// ============================================
// 窗口内容分发器 —— memo 避免父组件重渲染时重建
// ============================================
const WindowContent = memo(({ appId, params }: { appId: string; params?: Record<string, any> }) => {
  switch (appId) {
    case 'finder': return <FinderApp />;
    case 'safari': return <SafariApp />;
    case 'terminal': return <TerminalApp />;
    case 'textedit': return <TextEditApp params={params} />;
    case 'calculator': return <CalculatorApp />;
    case 'settings': return <SettingsApp />;
    case 'calendar': return <CalendarApp />;
    case 'notes': return <NotesApp />;
    case 'photos': return <PhotosApp />;
    default: return <DefaultApp appId={appId} />;
  }
});
WindowContent.displayName = 'WindowContent';

const DefaultApp = ({ appId }: { appId: string }) => (
  <div className="h-full flex items-center justify-center" style={{ background: '#fff' }}>
    <div className="text-center">
      <div style={{ 
        width: 64, height: 64, borderRadius: 14, background: '#8E8E93', 
        margin: '0 auto 16px', display: 'flex', alignItems: 'center', 
        justifyContent: 'center', color: '#fff', fontSize: 28, fontWeight: 500,
      }}>
        {appId[0].toUpperCase()}
      </div>
      <p style={{ color: 'rgba(0,0,0,0.5)', fontSize: 13 }}>{appId}</p>
    </div>
  </div>
);

// ============================================
// 获取缩放方向的光标样式
// ============================================
const getCursorStyle = (dir: ResizeDirection): string => {
  switch (dir) {
    case 'n': return 'ns-resize';
    case 's': return 'ns-resize';
    case 'e': return 'ew-resize';
    case 'w': return 'ew-resize';
    case 'ne': return 'nesw-resize';
    case 'nw': return 'nwse-resize';
    case 'se': return 'nwse-resize';
    case 'sw': return 'nesw-resize';
    default: return 'default';
  }
};

// ============================================
// WindowShell 主组件 —— memo 隔离，只在 windowState 变化时重渲染
// ============================================
interface WindowShellProps {
  windowState: WindowState;
  children?: React.ReactNode;
}

export const WindowShell = memo(({ windowState, children }: WindowShellProps) => {
  const bringToFront = useWindowStore((s) => s.bringToFront);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const maximizeWindow = useWindowStore((s) => s.maximizeWindow);
  const restoreWindow = useWindowStore((s) => s.restoreWindow);
  const moveWindow = useWindowStore((s) => s.moveWindow);
  const resizeWindow = useWindowStore((s) => s.resizeWindow);
  const isDarkMode = useSystemStore((s) => s.isDarkMode);
  
  // 拖拽状态
  const [isDragging, setIsDragging] = useState(false);
  const [isTrafficHovered, setIsTrafficHovered] = useState(false);
  // 窗口容器 ref —— 用于在拖拽/缩放时关闭 backdrop-filter 提升性能
  const windowRef = useRef<HTMLDivElement>(null);
  
  // 缩放状态
  const [resizeDir, setResizeDir] = useState<ResizeDirection>(null);
  const [isResizing, setIsResizing] = useState(false);
  const resizeStartRef = useRef({ x: 0, y: 0, width: 0, height: 0, windowX: 0, windowY: 0 });
  
  // Refs
  const dragStartPosRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // 状态判断
  const isFullscreen = windowState.status === 'fullscreen';
  const isMaximized = windowState.status === 'maximized';
  const isActive = windowState.isActive;

  // ===== 边缘热区检测 =====
  const getResizeDirection = useCallback((e: React.MouseEvent<HTMLDivElement>): ResizeDirection => {
    if (!containerRef.current) return null;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const edgeSize = 6; // 热区大小
    
    const isNearTop = y < edgeSize;
    const isNearBottom = y > rect.height - edgeSize;
    const isNearLeft = x < edgeSize;
    const isNearRight = x > rect.width - edgeSize;
    
    if (isNearTop && isNearLeft) return 'nw';
    if (isNearTop && isNearRight) return 'ne';
    if (isNearBottom && isNearLeft) return 'sw';
    if (isNearBottom && isNearRight) return 'se';
    if (isNearTop) return 'n';
    if (isNearBottom) return 's';
    if (isNearLeft) return 'w';
    if (isNearRight) return 'e';
    
    return null;
  }, []);

  // ===== 鼠标移动事件 - 更新光标 =====
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging || isResizing) return;
    if (isFullscreen || isMaximized) return;
    
    const dir = getResizeDirection(e);
    const cursor = getCursorStyle(dir);
    
    if (containerRef.current) {
      containerRef.current.style.cursor = cursor;
    }
  }, [isDragging, isResizing, isFullscreen, isMaximized, getResizeDirection]);

  // ===== 缩放开始 =====
  const handleResizeStart = useCallback((e: React.MouseEvent, dir: NonNullable<ResizeDirection>) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsResizing(true);
    setResizeDir(dir);
    bringToFront(windowState.id);
    
    resizeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      width: windowState.size.width,
      height: windowState.size.height,
      windowX: windowState.position.x,
      windowY: windowState.position.y,
    };
    
    // 添加全局事件监听
    const handleResizeMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - resizeStartRef.current.x;
      const dy = moveEvent.clientY - resizeStartRef.current.y;
      
      let newWidth = resizeStartRef.current.width;
      let newHeight = resizeStartRef.current.height;
      let newX = resizeStartRef.current.windowX;
      let newY = resizeStartRef.current.windowY;
      
      const minWidth = 300;
      const minHeight = 200;
      
      // 根据方向计算新尺寸
      if (dir.includes('e')) {
        newWidth = Math.max(minWidth, resizeStartRef.current.width + dx);
      }
      if (dir.includes('w')) {
        const maxDx = resizeStartRef.current.width - minWidth;
        const clampedDx = Math.min(dx, maxDx);
        newWidth = Math.max(minWidth, resizeStartRef.current.width - clampedDx);
        newX = resizeStartRef.current.windowX + clampedDx;
      }
      if (dir.includes('s')) {
        newHeight = Math.max(minHeight, resizeStartRef.current.height + dy);
      }
      if (dir.includes('n')) {
        const maxDy = resizeStartRef.current.height - minHeight;
        const clampedDy = Math.min(dy, maxDy);
        newHeight = Math.max(minHeight, resizeStartRef.current.height - clampedDy);
        newY = resizeStartRef.current.windowY + clampedDy;
      }
      
      // 实时更新窗口
      resizeWindow(windowState.id, { width: newWidth, height: newHeight });
      if (dir.includes('n') || dir.includes('w')) {
        moveWindow(windowState.id, { x: newX, y: newY });
      }
    };
    
    const handleResizeEnd = () => {
      setIsResizing(false);
      setResizeDir(null);
      document.removeEventListener('mousemove', handleResizeMove);
      document.removeEventListener('mouseup', handleResizeEnd);
    };
    
    document.addEventListener('mousemove', handleResizeMove);
    document.addEventListener('mouseup', handleResizeEnd);
  }, [bringToFront, windowState.id, windowState.size, windowState.position, resizeWindow, moveWindow]);

  // ===== 鼠标按下事件 - 判断是缩放还是拖拽 =====
  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    // 置顶窗口
    bringToFront(windowState.id);
    
    // 检测是否在边缘
    const dir = getResizeDirection(e);
    if (dir) {
      handleResizeStart(e, dir);
      return;
    }
  }, [bringToFront, windowState.id, getResizeDirection, handleResizeStart]);

  // ===== 拖拽事件 =====
  const handleDragStart = useCallback(() => {
    setIsDragging(true);
    bringToFront(windowState.id);
    dragStartPosRef.current = { x: windowState.position.x, y: windowState.position.y };
  }, [bringToFront, windowState.id, windowState.position]);

  const handleDragEnd = useCallback((_: any, info: { offset: { x: number; y: number } }) => {
    setIsDragging(false);
    moveWindow(windowState.id, {
      x: dragStartPosRef.current.x + info.offset.x,
      y: dragStartPosRef.current.y + info.offset.y,
    });
  }, [moveWindow, windowState.id]);

  // ===== 全屏切换 =====
  const handleMaximize = useCallback(() => {
    if (isFullscreen || isMaximized) {
      restoreWindow(windowState.id);
    } else {
      maximizeWindow(windowState.id);
    }
  }, [maximizeWindow, restoreWindow, windowState.id, isFullscreen, isMaximized]);

  // ===== 双击标题栏 =====
  const handleTitleBarDoubleClick = useCallback(() => {
    handleMaximize();
  }, [handleMaximize]);

  // 拖拽/缩放时关闭 backdrop-filter 以提升性能，结束后恢复
  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;
    if (isDragging || isResizing) {
      el.style.setProperty('backdrop-filter', 'none');
      el.style.setProperty('-webkit-backdrop-filter', 'none');
    } else {
      el.style.setProperty('backdrop-filter', '');
      el.style.setProperty('-webkit-backdrop-filter', '');
    }
  }, [isDragging, isResizing]);

  // 最小化不渲染
  if (windowState.status === 'minimized') return null;

  // 位置计算
  const pos = (isFullscreen || isMaximized) ? { x: 0, y: 28 } : windowState.position;

  return (
    <motion.div
      ref={containerRef}
      
      // ===== 拖拽配置 =====
      drag
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        top: 28,
        left: -200,
        right: typeof window !== 'undefined' ? window.innerWidth - 100 : 1000,
        bottom: typeof window !== 'undefined' ? window.innerHeight - 60 : 600,
      }}
      dragListener={!isTrafficHovered && !resizeDir}
      
      // ===== 拖拽事件 =====
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      
      // ===== 动画 =====
      initial={false}
      animate={{
        x: pos.x,
        y: pos.y,
        width: isFullscreen || isMaximized ? '100vw' : windowState.size.width,
        height: isFullscreen || isMaximized ? '100vh' : windowState.size.height,
        scale: isDragging ? 1.015 : 1,
      }}
      transition={{
        // 拖拽/缩放时用 tween 即时跟随；松手时用较短 tween 回弹（比 spring 更轻量）
        x: isDragging || isResizing ? { type: 'tween', duration: 0 } : { type: 'tween', duration: 0.15, ease: 'easeOut' },
        y: isDragging || isResizing ? { type: 'tween', duration: 0 } : { type: 'tween', duration: 0.15, ease: 'easeOut' },
        width: isResizing ? { type: 'tween', duration: 0 } : { type: 'tween', duration: 0.15, ease: 'easeOut' },
        height: isResizing ? { type: 'tween', duration: 0 } : { type: 'tween', duration: 0.15, ease: 'easeOut' },
        scale: { type: 'tween', duration: 0.15, ease: 'easeOut' },
      }}
      
      // ===== 样式 =====
      style={{
        position: 'fixed',
        zIndex: Math.max(windowState.zIndex, 10000),
        willChange: isDragging || isResizing ? 'transform' : 'auto',
      }}
      className="select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
    >
      {/* ===== 窗口容器 ===== */}
      <div
        ref={windowRef}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: isFullscreen ? 0 : 10,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          // macOS 窗口材质
          background: isDarkMode ? 'rgba(40,40,40,0.72)' : 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          // 窗口阴影
          boxShadow: isDragging || isResizing
            ? '0 40px 80px rgba(0,0,0,0.35), 0 0 0 0.5px rgba(0,0,0,0.12), inset 0 0.5px 0 rgba(255,255,255,0.15)'
            : '0 22px 70px rgba(0,0,0,0.22), 0 0 0 0.5px rgba(0,0,0,0.12), inset 0 0.5px 0 rgba(255,255,255,0.15)',
          // 边框
          border: isFullscreen ? 'none' : `0.5px solid ${isDarkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'}`,
          transition: isDragging || isResizing ? 'box-shadow 0.15s ease' : 'none',
        }}
      >
        {/* ===== 标题栏 ===== */}
        <div 
          className="window-drag-handle"
          style={{
            height: 52,
            display: 'flex',
            alignItems: 'center',
            padding: '0 20px',
            flexShrink: 0,
            cursor: 'default',
            background: isDarkMode ? 'rgba(50,50,50,0.6)' : 'rgba(246,246,246,0.6)',
            borderBottom: `0.5px solid ${isDarkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
          }}
          onDoubleClick={handleTitleBarDoubleClick}
        >
          <div className="window-control-btn" style={{ width: 78, flexShrink: 0 }}>
            <TrafficLights
              onClose={() => closeWindow(windowState.id)}
              onMinimize={() => minimizeWindow(windowState.id)}
              onMaximize={handleMaximize}
              isActive={isActive}
              isHovered={isTrafficHovered}
              onHoverChange={setIsTrafficHovered}
              isMaximized={isFullscreen || isMaximized}
            />
          </div>

          <div style={{
            flex: 1, textAlign: 'center', fontSize: 13, fontWeight: 500,
            letterSpacing: '-0.01em',
            color: isActive 
              ? (isDarkMode ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.85)')
              : (isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'),
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            transition: 'color 0.15s ease',
          }}>
            {windowState.title}
          </div>

          <div style={{ width: 78, flexShrink: 0 }} />
        </div>

        {/* ===== 内容区 ===== */}
        <div style={{ flex: 1, overflow: 'hidden', background: isDarkMode ? '#1e1e1e' : '#ffffff' }}>
          {children || <WindowContent appId={windowState.appId} params={windowState.params} />}
        </div>
      </div>
    </motion.div>
  );
});
WindowShell.displayName = 'WindowShell';
