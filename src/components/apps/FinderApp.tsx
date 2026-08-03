import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVFSStore, useWindowStore } from '../../stores';
import type { VFSNode } from '../../types/vfs';

// ============================================
// macOS 系统图标
// ============================================
const SidebarIcon = ({ type, size = 16 }: { type: string; size?: number }) => {
  const iconStyle = { width: size, height: size };
  
  switch (type) {
    case 'airdrop':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <path d="M8 1L14 13H2L8 1Z" fill="#007AFF" opacity="0.8"/>
          <circle cx="8" cy="10" r="2" fill="#007AFF"/>
        </svg>
      );
    case 'desktop':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <rect x="1" y="2" width="14" height="10" rx="1" stroke="#007AFF" strokeWidth="1.5" fill="none"/>
          <path d="M5 14H11" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M8 12V14" stroke="#007AFF" strokeWidth="1.5"/>
        </svg>
      );
    case 'documents':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <path d="M4 2C4 1.44772 4.44772 1 5 1H9L12 4V14C12 14.5523 11.5523 15 11 15H5C4.44772 15 4 14.5523 4 14V2Z" fill="#007AFF" opacity="0.2"/>
          <path d="M4 2C4 1.44772 4.44772 1 5 1H9L12 4V14C12 14.5523 11.5523 15 11 15H5C4.44772 15 4 14.5523 4 14V2Z" stroke="#007AFF" strokeWidth="1.2"/>
          <path d="M9 1V4H12" stroke="#007AFF" strokeWidth="1.2"/>
        </svg>
      );
    case 'downloads':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <path d="M8 2V10M8 10L5 7M8 10L11 7" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V12" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      );
    case 'applications':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <rect x="1" y="1" width="6" height="6" rx="1.5" fill="#007AFF" opacity="0.3"/>
          <rect x="9" y="1" width="6" height="6" rx="1.5" fill="#34C759" opacity="0.3"/>
          <rect x="1" y="9" width="6" height="6" rx="1.5" fill="#FF9500" opacity="0.3"/>
          <rect x="9" y="9" width="6" height="6" rx="1.5" fill="#FF3B30" opacity="0.3"/>
        </svg>
      );
    case 'music':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <path d="M6 12V4L14 2V10" stroke="#FF2D55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="4" cy="12" r="2" fill="#FF2D55"/>
          <circle cx="12" cy="10" r="2" fill="#FF2D55"/>
        </svg>
      );
    case 'pictures':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <rect x="1" y="2" width="14" height="12" rx="2" stroke="#FF9500" strokeWidth="1.5" fill="none"/>
          <circle cx="5" cy="6" r="1.5" fill="#FF9500"/>
          <path d="M1 12L5 8L8 11L11 7L15 12" stroke="#34C759" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'hard-drive':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <rect x="1" y="4" width="14" height="8" rx="2" stroke="#8E8E93" strokeWidth="1.5" fill="none"/>
          <circle cx="12" cy="8" r="1" fill="#8E8E93"/>
        </svg>
      );
    case 'network':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="#007AFF" strokeWidth="1.5" fill="none"/>
          <path d="M2 8H14" stroke="#007AFF" strokeWidth="1"/>
          <path d="M8 2C10 4.5 10 11.5 8 14" stroke="#007AFF" strokeWidth="1"/>
          <path d="M8 2C6 4.5 6 11.5 8 14" stroke="#007AFF" strokeWidth="1"/>
        </svg>
      );
    case 'tag':
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <path d="M1 8.5V3C1 2.44772 1.44772 2 2 2H7.5L14 8.5L8 14.5L1 8.5Z" fill="#007AFF" opacity="0.2"/>
          <path d="M1 8.5V3C1 2.44772 1.44772 2 2 2H7.5L14 8.5L8 14.5L1 8.5Z" stroke="#007AFF" strokeWidth="1.2"/>
          <circle cx="4.5" cy="5" r="1" fill="#007AFF"/>
        </svg>
      );
    default:
      return (
        <svg {...iconStyle} viewBox="0 0 16 16" fill="none">
          <rect x="2" y="2" width="12" height="12" rx="2" stroke="#8E8E93" strokeWidth="1.5" fill="none"/>
        </svg>
      );
  }
};

// ============================================
// 文件图标组件
// ============================================
const FileIcon = ({ node, isSelected, onClick, onDoubleClick, onContextMenu }: {
  node: VFSNode;
  isSelected: boolean;
  onClick: () => void;
  onDoubleClick: () => void;
  onContextMenu: (e: React.MouseEvent) => void;
}) => {
  const getIcon = () => {
    if (node.type === 'dir') {
      return (
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <defs>
            <linearGradient id={`folder-grad-${node.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5AC8FA"/>
              <stop offset="100%" stopColor="#007AFF"/>
            </linearGradient>
          </defs>
          <path d="M4 10C4 8.89543 4.89543 8 6 8H18L22 13H46C47.1046 13 48 13.8954 48 15V42C48 43.1046 47.1046 44 46 44H6C4.89543 44 4 43.1046 4 42V10Z" 
            fill={`url(#folder-grad-${node.id})`}/>
          <path d="M4 18H48V42C48 43.1046 47.1046 44 46 44H6C4.89543 44 4 43.1046 4 42V18Z" 
            fill="#007AFF" opacity="0.8"/>
        </svg>
      );
    }

    switch (node.extension) {
      case 'txt':
      case 'md':
        return (
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
            <rect x="8" y="4" width="36" height="44" rx="3" fill="white" stroke="#E5E5EA" strokeWidth="1"/>
            <path d="M16 18H36M16 24H36M16 30H28" stroke="#C7C7CC" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        );
      case 'png':
      case 'jpg':
        return (
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
            <rect x="8" y="4" width="36" height="44" rx="3" fill="white" stroke="#E5E5EA" strokeWidth="1"/>
            <rect x="14" y="14" width="24" height="18" rx="2" fill="#E3F2FD"/>
            <circle cx="22" cy="22" r="3" fill="#FFB74D"/>
            <path d="M14 30L22 22L28 28L32 24L38 30V32C38 32.5523 37.5523 33 37 33H15C14.4477 33 14 32.5523 14 32V30Z" fill="#81C784"/>
          </svg>
        );
      default:
        return (
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
            <rect x="8" y="4" width="36" height="44" rx="3" fill="white" stroke="#E5E5EA" strokeWidth="1"/>
            <path d="M8 14H44" stroke="#E5E5EA" strokeWidth="1"/>
          </svg>
        );
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      onContextMenu={onContextMenu}
      className="flex flex-col items-center p-2 rounded-lg cursor-pointer transition-colors duration-100"
      style={{
        width: 90,
        background: isSelected ? 'rgba(0, 122, 255, 0.12)' : 'transparent',
        outline: isSelected ? '2px solid rgba(0, 122, 255, 0.5)' : 'none',
        outlineOffset: -2,
      }}
    >
      <div className="mb-1.5">{getIcon()}</div>
      <span 
        className="text-[11px] text-center leading-tight px-1 py-0.5 rounded w-full truncate"
        style={{ 
          color: isSelected ? '#007AFF' : 'rgba(0, 0, 0, 0.85)',
          fontWeight: isSelected ? 500 : 400,
          background: isSelected ? 'rgba(0, 122, 255, 0.08)' : 'transparent',
        }}
      >
        {node.name}
      </span>
    </motion.div>
  );
};

// ============================================
// Finder 主应用 - 标准两栏式布局
// ============================================
export const FinderApp = () => {
  const root = useVFSStore((s) => s.root);
  const getNodeByPath = useVFSStore((s) => s.getNodeByPath);
  const createDirectory = useVFSStore((s) => s.createDirectory);
  const deleteFile = useVFSStore((s) => s.deleteFile);
  const deleteDirectory = useVFSStore((s) => s.deleteDirectory);
  const renameFile = useVFSStore((s) => s.renameFile);
  const renameDirectory = useVFSStore((s) => s.renameDirectory);
  const openWindow = useWindowStore((s) => s.openWindow);
  
  const [currentPath, setCurrentPath] = useState('/Users/Admin');
  const [history, setHistory] = useState<string[]>(['/Users/Admin']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [children, setChildren] = useState<VFSNode[]>([]);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [renamingNode, setRenamingNode] = useState<string | null>(null);
  const [newName, setNewName] = useState('');

  // 更新文件列表
  useEffect(() => {
    const node = getNodeByPath(currentPath);
    if (node) {
      setChildren(node.children || []);
    }
  }, [currentPath, root, getNodeByPath]);

  // 导航
  const handleNavigate = (path: string) => {
    // 截断历史记录中当前位置之后的部分，添加新路径
    const newHistory = [...history.slice(0, historyIndex + 1), path];
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentPath(path);
    setSelectedNode(null);
  };

  // 后退
  const handleGoBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setCurrentPath(history[newIndex]);
      setSelectedNode(null);
    }
  };

  // 前进
  const handleGoForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setCurrentPath(history[newIndex]);
      setSelectedNode(null);
    }
  };

  // 点击
  const handleClick = (nodeId: string) => {
    setSelectedNode(nodeId);
  };

  // 双击
  const handleDoubleClick = (node: VFSNode) => {
    if (node.type === 'dir') {
      handleNavigate(node.path);
    } else {
      openFileWithApp(node);
    }
  };

  // 打开文件
  const openFileWithApp = (node: VFSNode) => {
    switch (node.extension) {
      case 'txt':
      case 'md':
      case 'js':
      case 'ts':
      case 'json':
      case 'html':
      case 'css':
        openWindow('textedit', node.name, undefined, undefined, { fileId: node.id, filePath: node.path });
        break;
      default:
        openWindow('textedit', node.name, undefined, undefined, { fileId: node.id, filePath: node.path });
        break;
    }
  };

  // 右键菜单
  const handleContextMenu = (e: React.MouseEvent, nodeId?: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (nodeId) setSelectedNode(nodeId);
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  // 新建文件夹
  const handleNewFolder = () => {
    const node = getNodeByPath(currentPath);
    if (node) createDirectory(node.id, '未命名文件夹');
  };

  // 删除
  const handleDelete = () => {
    if (selectedNode) {
      const node = children.find(n => n.id === selectedNode);
      if (node) {
        node.type === 'dir' ? deleteDirectory(node.id) : deleteFile(node.id);
        setSelectedNode(null);
      }
    }
  };

  // 重命名
  const handleStartRename = () => {
    if (selectedNode) {
      const node = children.find(n => n.id === selectedNode);
      if (node) {
        setRenamingNode(node.id);
        setNewName(node.name);
      }
    }
  };

  const handleFinishRename = () => {
    if (renamingNode && newName.trim()) {
      const node = children.find(n => n.id === renamingNode);
      if (node && node.name !== newName.trim()) {
        node.type === 'dir' ? renameDirectory(node.id, newName.trim()) : renameFile(node.id, newName.trim());
      }
    }
    setRenamingNode(null);
    setNewName('');
  };


  // 侧边栏项目
  const sidebarSections = [
    {
      title: '个人收藏',
      items: [
        { label: 'AirDrop', icon: 'airdrop', path: '/Users/Admin/AirDrop' },
        { label: '桌面', icon: 'desktop', path: '/Users/Admin/Desktop' },
        { label: '文稿', icon: 'documents', path: '/Users/Admin/Documents' },
        { label: '下载', icon: 'downloads', path: '/Users/Admin/Downloads' },
        { label: '应用程序', icon: 'applications', path: '/Applications' },
        { label: '音乐', icon: 'music', path: '/Users/Admin/Music' },
        { label: '图片', icon: 'pictures', path: '/Users/Admin/Pictures' },
      ],
    },
    {
      title: '位置',
      items: [
        { label: 'Macintosh HD', icon: 'hard-drive', path: '/' },
        { label: '网络', icon: 'network', path: '/Network' },
      ],
    },
    {
      title: '标签',
      items: [
        { label: '红色', icon: 'tag', path: '/Tags/Red' },
        { label: '蓝色', icon: 'tag', path: '/Tags/Blue' },
        { label: '绿色', icon: 'tag', path: '/Tags/Green' },
      ],
    },
  ];

  // 面包屑
  const Breadcrumb = () => {
    const parts = currentPath.split('/').filter(Boolean);
    return (
      <div className="flex items-center gap-1 text-[13px]">
        <button
          onClick={() => handleNavigate('/')}
          className="px-1 py-0.5 rounded hover:bg-black/5 transition-colors"
          style={{ color: 'rgba(0, 0, 0, 0.5)' }}
        >
          🖥️
        </button>
        {parts.map((part, index) => {
          const path = '/' + parts.slice(0, index + 1).join('/');
          return (
            <div key={path} className="flex items-center gap-1">
              <span style={{ color: 'rgba(0, 0, 0, 0.3)' }}>/</span>
              <button
                onClick={() => handleNavigate(path)}
                className="px-1 py-0.5 rounded hover:bg-black/5 transition-colors"
                style={{ color: index === parts.length - 1 ? 'rgba(0, 0, 0, 0.85)' : 'rgba(0, 0, 0, 0.5)' }}
              >
                {part}
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* 工具栏 */}
      <div 
        className="h-10 flex items-center px-3 shrink-0"
        style={{
          background: 'rgba(246, 246, 246, 0.65)',
          backdropFilter: 'blur(20px)',
          borderBottom: '0.5px solid rgba(0, 0, 0, 0.08)',
        }}
      >
        <div className="flex items-center gap-1 mr-3">
          <button
            onClick={handleGoBack}
            disabled={historyIndex <= 0}
            className="p-1 rounded hover:bg-black/5 transition-colors disabled:cursor-not-allowed"
            style={{ opacity: historyIndex <= 0 ? 0.3 : 1 }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8L10 13" stroke="rgba(0,0,0,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={handleGoForward}
            disabled={historyIndex >= history.length - 1}
            className="p-1 rounded hover:bg-black/5 transition-colors disabled:cursor-not-allowed"
            style={{ opacity: historyIndex >= history.length - 1 ? 0.3 : 1 }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 3L11 8L6 13" stroke="rgba(0,0,0,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="flex-1">
          <Breadcrumb />
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className="p-1 rounded transition-colors"
            style={{ background: viewMode === 'grid' ? 'rgba(0,0,0,0.08)' : 'transparent' }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="1" fill="rgba(0,0,0,0.5)"/>
              <rect x="9" y="2" width="5" height="5" rx="1" fill="rgba(0,0,0,0.5)"/>
              <rect x="2" y="9" width="5" height="5" rx="1" fill="rgba(0,0,0,0.5)"/>
              <rect x="9" y="9" width="5" height="5" rx="1" fill="rgba(0,0,0,0.5)"/>
            </svg>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className="p-1 rounded transition-colors"
            style={{ background: viewMode === 'list' ? 'rgba(0,0,0,0.08)' : 'transparent' }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 3H14M2 7H14M2 11H14" stroke="rgba(0,0,0,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <button
            onClick={handleNewFolder}
            className="p-1 rounded hover:bg-black/5 transition-colors ml-1"
            title="新建文件夹"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3V13M3 8H13" stroke="rgba(0,0,0,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* ========== 侧边栏 - macOS 标准样式 ========== */}
        <div 
          className="w-[170px] shrink-0 overflow-y-auto"
          style={{
            background: 'rgba(0, 0, 0, 0.03)',
            borderRight: '0.5px solid rgba(0, 0, 0, 0.08)',
          }}
        >
          {sidebarSections.map((section) => (
            <div key={section.title} className="mb-2">
              <div 
                className="px-4 py-1.5 text-[11px] font-semibold tracking-wide"
                style={{ color: 'rgba(0, 0, 0, 0.35)' }}
              >
                {section.title}
              </div>
              {section.items.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className="w-full flex items-center gap-2.5 px-4 py-[5px] text-[13px] transition-colors duration-100"
                  style={{
                    color: currentPath === item.path ? '#007AFF' : 'rgba(0, 0, 0, 0.85)',
                    background: currentPath === item.path ? 'rgba(0, 122, 255, 0.1)' : 'transparent',
                    borderRadius: 6,
                    margin: '0 6px',
                    width: 'calc(100% - 12px)',
                  }}
                >
                  <SidebarIcon type={item.icon} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* ========== 内容区 ========== */}
        <div 
          className="flex-1 p-4 overflow-auto"
          onContextMenu={(e) => handleContextMenu(e)}
          style={{ background: 'rgba(255, 255, 255, 0.95)' }}
        >
          {children.length === 0 ? (
            <div className="flex items-center justify-center h-full" style={{ color: 'rgba(0, 0, 0, 0.3)' }}>
              <div className="text-center">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto mb-3 opacity-30">
                  <path d="M8 12C8 10.8954 8.89543 10 10 10H22L26 14H38C39.1046 14 40 14.8954 40 16V36C40 37.1046 39.1046 38 38 38H10C8.89543 38 8 37.1046 8 36V12Z" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <p className="text-[13px]">此文件夹为空</p>
                <button 
                  onClick={handleNewFolder}
                  className="mt-2 px-3 py-1.5 text-[12px] text-white rounded-md"
                  style={{ background: '#007AFF' }}
                >
                  新建文件夹
                </button>
              </div>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-6 gap-3">
              {children.map((child) => (
                <div key={child.id} className="relative">
                  {renamingNode === child.id ? (
                    <div className="flex flex-col items-center p-2">
                      <div className="mb-1.5">
                        {child.type === 'dir' ? (
                          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                            <path d="M4 10C4 8.89543 4.89543 8 6 8H18L22 13H46C47.1046 13 48 13.8954 48 15V42C48 43.1046 47.1046 44 46 44H6C4.89543 44 4 43.1046 4 42V10Z" fill="#007AFF"/>
                          </svg>
                        ) : (
                          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                            <rect x="8" y="4" width="36" height="44" rx="3" fill="white" stroke="#E5E5EA"/>
                          </svg>
                        )}
                      </div>
                      <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        onBlur={handleFinishRename}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleFinishRename();
                          if (e.key === 'Escape') setRenamingNode(null);
                        }}
                        className="w-full text-[11px] text-center border rounded px-1 py-0.5"
                        style={{ 
                          borderColor: '#007AFF',
                          outline: 'none',
                        }}
                        autoFocus
                      />
                    </div>
                  ) : (
                    <FileIcon
                      node={child}
                      isSelected={selectedNode === child.id}
                      onClick={() => handleClick(child.id)}
                      onDoubleClick={() => handleDoubleClick(child)}
                      onContextMenu={(e) => handleContextMenu(e, child.id)}
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* 列表视图 */
            <div className="space-y-0.5">
              <div 
                className="flex items-center px-2 py-1.5 text-[11px] font-medium"
                style={{ color: 'rgba(0, 0, 0, 0.4)', borderBottom: '0.5px solid rgba(0, 0, 0, 0.06)' }}
              >
                <div className="flex-1">名称</div>
                <div className="w-24">修改日期</div>
                <div className="w-16">大小</div>
                <div className="w-20">种类</div>
              </div>
              {children.map((child) => (
                <motion.div
                  key={child.id}
                  whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.03)' }}
                  onClick={() => handleClick(child.id)}
                  onDoubleClick={() => handleDoubleClick(child)}
                  onContextMenu={(e) => handleContextMenu(e, child.id)}
                  className="flex items-center px-2 py-1.5 rounded-md cursor-pointer"
                  style={{
                    background: selectedNode === child.id ? 'rgba(0, 122, 255, 0.1)' : 'transparent',
                  }}
                >
                  <div className="flex-1 flex items-center gap-2">
                    <div className="w-5 h-5">
                      {child.type === 'dir' ? (
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M2 5C2 4.44772 2.44772 4 3 4H8L10 6H17C17.5523 6 18 6.44772 18 7V16C18 16.5523 17.5523 17 17 17H3C2.44772 17 2 16.5523 2 16V5Z" fill="#007AFF"/>
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <rect x="4" y="2" width="12" height="16" rx="1.5" fill="white" stroke="#E5E5EA"/>
                        </svg>
                      )}
                    </div>
                    <span className="text-[13px]">{child.name}</span>
                  </div>
                  <div className="w-24 text-[12px]" style={{ color: 'rgba(0, 0, 0, 0.4)' }}>
                    {new Date(child.modifiedAt).toLocaleDateString('zh-CN')}
                  </div>
                  <div className="w-16 text-[12px]" style={{ color: 'rgba(0, 0, 0, 0.4)' }}>
                    {child.type === 'file' ? `${child.size || 0} B` : '--'}
                  </div>
                  <div className="w-20 text-[12px]" style={{ color: 'rgba(0, 0, 0, 0.4)' }}>
                    {child.type === 'dir' ? '文件夹' : child.extension?.toUpperCase() || '文件'}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 状态栏 */}
      <div 
        className="h-6 flex items-center justify-between px-4 text-[11px] shrink-0"
        style={{ 
          color: 'rgba(0, 0, 0, 0.4)',
          background: 'rgba(246, 246, 246, 0.65)',
          borderTop: '0.5px solid rgba(0, 0, 0, 0.06)',
        }}
      >
        <span>{children.length} 个项目</span>
        <span>{currentPath}</span>
      </div>

      {/* 右键菜单 */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="fixed z-[100] min-w-[160px] rounded-lg shadow-xl py-1.5"
            style={{
              left: contextMenu.x,
              top: contextMenu.y,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px) saturate(180%)',
              border: '0.5px solid rgba(0, 0, 0, 0.1)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
            }}
          >
            <button
              onClick={() => { handleNewFolder(); setContextMenu(null); }}
              className="w-full px-3 py-1.5 text-[13px] text-left hover:bg-[#007AFF] hover:text-white flex items-center gap-2 rounded-md mx-1"
              style={{ width: 'calc(100% - 8px)' }}
            >
              <span>📁</span> 新建文件夹
            </button>
            <div className="border-t border-black/5 my-1 mx-3" />
            {selectedNode && (
              <>
                <button
                  onClick={() => { handleStartRename(); setContextMenu(null); }}
                  className="w-full px-3 py-1.5 text-[13px] text-left hover:bg-[#007AFF] hover:text-white flex items-center gap-2 rounded-md mx-1"
                  style={{ width: 'calc(100% - 8px)' }}
                >
                  <span>✏️</span> 重命名
                </button>
                <button
                  onClick={() => { handleDelete(); setContextMenu(null); }}
                  className="w-full px-3 py-1.5 text-[13px] text-left hover:bg-[#FF3B30] hover:text-white flex items-center gap-2 rounded-md mx-1"
                  style={{ width: 'calc(100% - 8px)' }}
                >
                  <span>🗑️</span> 删除
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
