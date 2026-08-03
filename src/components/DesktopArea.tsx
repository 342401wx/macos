import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useVFSStore, useSystemStore } from '../stores';
import type { VFSNode } from '../types/vfs';

// 文件图标组件
const FileIcon = ({ node, isSelected, onClick }: { 
  node: VFSNode; 
  isSelected: boolean; 
  onClick: (e: React.MouseEvent) => void;
}) => {
  // 根据文件类型选择图标
  const getIcon = () => {
    if (node.type === 'dir') {
      return (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="drop-shadow-lg">
          <defs>
            <linearGradient id={`folder-${node.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#64B5F6"/>
              <stop offset="100%" stopColor="#1E88E5"/>
            </linearGradient>
          </defs>
          <path d="M6 12C6 10.3431 7.34315 9 9 9H22L27 15H55C56.6569 15 58 16.3431 58 18V50C58 51.6569 56.6569 53 55 53H9C7.34315 53 6 51.6569 6 50V12Z" 
                fill={`url(#folder-${node.id})`}/>
          <path d="M6 22H58V50C58 51.6569 56.6569 53 55 53H9C7.34315 53 6 51.6569 6 50V22Z" 
                fill="#42A5F5"/>
        </svg>
      );
    }

    switch (node.extension) {
      case 'txt':
      case 'md':
        return (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="drop-shadow-lg">
            <rect x="8" y="4" width="48" height="56" rx="4" fill="white" stroke="#E0E0E0" strokeWidth="1"/>
            <path d="M8 12H56" stroke="#E0E0E0" strokeWidth="1"/>
            <path d="M20 24H44M20 32H44M20 40H36" stroke="#BDBDBD" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      case 'png':
      case 'jpg':
      case 'jpeg':
        return (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="drop-shadow-lg">
            <rect x="8" y="4" width="48" height="56" rx="4" fill="white" stroke="#E0E0E0" strokeWidth="1"/>
            <rect x="16" y="16" width="32" height="24" rx="2" fill="#E3F2FD"/>
            <circle cx="26" cy="26" r="4" fill="#FFB74D"/>
            <path d="M16 36L28 28L36 34L40 30L48 36V38C48 39.1 47.1 40 46 40H18C16.9 40 16 39.1 16 38V36Z" fill="#81C784"/>
          </svg>
        );
      default:
        return (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="drop-shadow-lg">
            <rect x="8" y="4" width="48" height="56" rx="4" fill="white" stroke="#E0E0E0" strokeWidth="1"/>
            <path d="M8 12H56" stroke="#E0E0E0" strokeWidth="1"/>
          </svg>
        );
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`desktop-icon ${isSelected ? 'selected' : ''}`}
    >
      {getIcon()}
      <span className="desktop-icon-label">
        {node.name}
      </span>
    </motion.div>
  );
};

export const DesktopArea = () => {
  const root = useVFSStore((s) => s.root);
  const selectedNodes = useVFSStore((s) => s.selectedNodes);
  const selectNode = useVFSStore((s) => s.selectNode);
  const deselectNode = useVFSStore((s) => s.deselectNode);
  const clearSelection = useVFSStore((s) => s.clearSelection);
  const getNodeByPath = useVFSStore((s) => s.getNodeByPath);
  const wallpaper = useSystemStore((s) => s.wallpaper);
  const [desktopFiles, setDesktopFiles] = useState<VFSNode[]>([]);

  // 获取桌面文件
  useEffect(() => {
    const desktopNode = getNodeByPath('/Users/Admin/Desktop');
    if (desktopNode && desktopNode.children) {
      setDesktopFiles(desktopNode.children);
    }
  }, [root, getNodeByPath]);

  // 点击空白区域取消选中
  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      clearSelection();
    }
  };

  // 切换选中状态
  const handleFileClick = (nodeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedNodes.includes(nodeId)) {
      deselectNode(nodeId);
    } else {
      if (e.ctrlKey || e.metaKey) {
        selectNode(nodeId);
      } else {
        clearSelection();
        selectNode(nodeId);
      }
    }
  };

  // macOS Sonoma 风格渐变壁纸
  const defaultWallpaper = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f3460 50%, #533483 75%, #e94560 100%)';

  return (
    <div 
      className="absolute inset-0 pt-7 pb-24 overflow-auto"
      onClick={handleBackgroundClick}
      style={{
        background: wallpaper.currentWallpaper ? undefined : defaultWallpaper,
        backgroundImage: wallpaper.currentWallpaper ? `url(${wallpaper.currentWallpaper})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* 桌面文件网格 - 垂直排列 */}
      <div className="p-6 h-full">
        <div className="flex flex-col flex-wrap content-start gap-2 h-full">
          {desktopFiles.map((file) => (
            <FileIcon
              key={file.id}
              node={file}
              isSelected={selectedNodes.includes(file.id)}
              onClick={(e) => handleFileClick(file.id, e)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
