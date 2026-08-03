import { useState, useEffect } from 'react';
import { useVFSStore } from '../../stores';

export const TextEditApp = ({ params }: { params?: Record<string, any> }) => {
  const getNodeById = useVFSStore((s) => s.getNodeById);
  const getNodeByPath = useVFSStore((s) => s.getNodeByPath);
  const updateFileContent = useVFSStore((s) => s.updateFileContent);
  
  // 文件信息
  const [fileId, setFileId] = useState<string | null>(params?.fileId || null);
  const [filePath, setFilePath] = useState<string | null>(params?.filePath || null);
  const [fileName, setFileName] = useState('未命名.txt');
  const [content, setContent] = useState('');
  const [originalContent, setOriginalContent] = useState('');
  const [isModified, setIsModified] = useState(false);
  const [showWordCount, setShowWordCount] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'modified' | 'saving'>('saved');

  // 加载文件内容
  useEffect(() => {
    if (fileId) {
      const node = getNodeById(fileId);
      if (node) {
        setContent(node.content || '');
        setOriginalContent(node.content || '');
        setFileName(node.name);
        setFilePath(node.path);
        setIsModified(false);
        setSaveStatus('saved');
      }
    } else if (filePath) {
      const node = getNodeByPath(filePath);
      if (node) {
        setFileId(node.id);
        setContent(node.content || '');
        setOriginalContent(node.content || '');
        setFileName(node.name);
        setIsModified(false);
        setSaveStatus('saved');
      }
    }
  }, [fileId, filePath, getNodeById, getNodeByPath]);

  // 监听内容变化
  useEffect(() => {
    if (content !== originalContent) {
      setIsModified(true);
      setSaveStatus('modified');
    } else {
      setIsModified(false);
      setSaveStatus('saved');
    }
  }, [content, originalContent]);

  // 新建文档
  const handleNewDocument = () => {
    setFileId(null);
    setFilePath(null);
    setFileName('未命名.txt');
    setContent('');
    setOriginalContent('');
    setIsModified(false);
    setSaveStatus('saved');
  };

  // 保存为新文件（当没有 fileId 时，提示用户从 Finder 保存）
  const handleSave = () => {
    if (!fileId) {
      // 没有关联文件时，复制到剪贴板或提示
      navigator.clipboard?.writeText(content).then(() => {
        alert('内容已复制到剪贴板（没有关联文件，无法直接保存）');
      }).catch(() => {
        alert('没有关联文件，无法直接保存。请从 Finder 中打开文件进行编辑。');
      });
      return;
    }

    setSaveStatus('saving');
    setTimeout(() => {
      updateFileContent(fileId, content);
      setOriginalContent(content);
      setIsModified(false);
      setSaveStatus('saved');
    }, 300);
  };

  // 统计信息
  const getStats = () => {
    const chars = content.length;
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const lines = content.split('\n').length;
    return { chars, words, lines };
  };

  const stats = getStats();

  // 处理键盘快捷键
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault();
      handleSave();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
      e.preventDefault();
      handleNewDocument();
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900" onKeyDown={handleKeyDown}>
      {/* 工具栏 */}
      <div className="h-10 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleNewDocument}
            className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            新建
          </button>
          <button
            onClick={handleSave}
            disabled={!isModified || saveStatus === 'saving'}
            className={`px-2 py-1 text-sm rounded ${
              isModified || saveStatus === 'saving'
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
            }`}
          >
            {saveStatus === 'saving' ? '保存中...' : '保存'}
          </button>
          <button className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            文件
          </button>
          <button className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            编辑
          </button>
          <button className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            格式
          </button>
          <button className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            视图
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">{fileName}</span>
          {isModified && <span className="text-sm text-orange-500">●</span>}
          {saveStatus === 'saved' && !isModified && (
            <span className="text-sm text-green-500">✓</span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowWordCount(!showWordCount)}
            className={`px-2 py-1 text-xs rounded ${
              showWordCount ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' : 'bg-gray-100 dark:bg-gray-800'
            }`}
          >
            字数统计
          </button>
        </div>
      </div>

      {/* 格式工具栏 */}
      <div className="h-8 flex items-center px-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center space-x-1">
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 font-bold">B</button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 italic">I</button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 underline">U</button>
          <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 mx-1" />
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/>
            </svg>
          </button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="11" y1="5" x2="2" y2="5"/><line x1="11" y1="12" x2="2" y2="12"/><line x1="11" y1="19" x2="2" y2="19"/>
              <circle cx="17" cy="5" r="2"/><circle cx="17" cy="12" r="2"/><circle cx="17" cy="19" r="2"/>
            </svg>
          </button>
          <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 mx-1" />
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-blue-500">A</button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>
            </svg>
          </button>
        </div>
      </div>

      {/* 编辑区域 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 行号 */}
        <div className="w-12 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-2 text-right text-xs text-gray-400 font-mono leading-relaxed">
            {content.split('\n').map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
        </div>

        {/* 文本编辑器 */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-1 p-4 bg-transparent border-none outline-none resize-none font-mono text-sm leading-relaxed"
          spellCheck={false}
          placeholder={fileId ? '开始编辑...' : '请从 Finder 中打开一个文件'}
        />
      </div>

      {/* 状态栏 */}
      <div className="h-6 flex items-center justify-between px-4 text-xs text-gray-500 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center space-x-4">
          <span>第 1 行，第 1 列</span>
          {showWordCount && (
            <>
              <span>{stats.chars} 个字符</span>
              <span>{stats.words} 个单词</span>
              <span>{stats.lines} 行</span>
            </>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <span>UTF-8</span>
          <span>纯文本</span>
          {fileId && <span className="text-green-500">已保存到 VFS</span>}
        </div>
      </div>
    </div>
  );
};
