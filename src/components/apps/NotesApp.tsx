import { useState } from 'react';
import { motion } from 'framer-motion';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  folder: string;
}

export const NotesApp = () => {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: '欢迎使用备忘录',
      content: '这是你的第一条备忘录。你可以在这里记录任何想法、待办事项或重要信息。\n\n功能特点：\n- 创建和编辑备忘录\n- 按文件夹组织\n- 搜索功能\n- 格式化文本',
      createdAt: new Date(),
      updatedAt: new Date(),
      folder: '备忘录',
    },
    {
      id: '2',
      title: '购物清单',
      content: '- 牛奶\n- 面包\n- 鸡蛋\n- 水果\n- 蔬菜',
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 86400000),
      folder: '备忘录',
    },
    {
      id: '3',
      title: '项目想法',
      content: '新项目想法：\n\n1. 开发一个网页版 macOS\n2. 使用 React + TypeScript\n3. 实现虚拟文件系统\n4. 支持多窗口',
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 172800000),
      folder: '工作',
    },
  ]);

  const [selectedNote, setSelectedNote] = useState<string | null>(notes[0]?.id || null);
  const [selectedFolder, setSelectedFolder] = useState('所有备忘录');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // 获取所有文件夹
  const folders = ['所有备忘录', ...new Set(notes.map(note => note.folder))];

  // 过滤笔记
  const filteredNotes = notes.filter(note => {
    const matchesFolder = selectedFolder === '所有备忘录' || note.folder === selectedFolder;
    const matchesSearch = searchQuery === '' || 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  // 获取选中的笔记
  const currentNote = notes.find(note => note.id === selectedNote);

  // 创建新笔记
  const createNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '新备忘录',
      content: '',
      createdAt: new Date(),
      updatedAt: new Date(),
      folder: selectedFolder === '所有备忘录' ? '备忘录' : selectedFolder,
    };
    setNotes([newNote, ...notes]);
    setSelectedNote(newNote.id);
    setIsEditing(true);
  };

  // 更新笔记
  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(notes.map(note => 
      note.id === id 
        ? { ...note, ...updates, updatedAt: new Date() }
        : note
    ));
  };

  // 删除笔记
  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
    if (selectedNote === id) {
      setSelectedNote(notes[0]?.id || null);
    }
  };

  // 格式化日期
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // 获取笔记摘要
  const getNoteSummary = (content: string) => {
    const lines = content.split('\n').filter(line => line.trim());
    return lines.slice(0, 2).join(' ').substring(0, 60) + (content.length > 60 ? '...' : '');
  };

  return (
    <div className="h-full flex bg-white dark:bg-gray-900">
      {/* 侧边栏 - 文件夹 */}
      <div className="w-48 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
        <div className="p-2">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 px-2">文件夹</div>
          {folders.map((folder) => (
            <button
              key={folder}
              onClick={() => setSelectedFolder(folder)}
              className={`w-full flex items-center justify-between px-2 py-1.5 text-sm rounded ${
                selectedFolder === folder
                  ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span>{folder}</span>
              <span className="text-xs text-gray-400">
                {folder === '所有备忘录' 
                  ? notes.length 
                  : notes.filter(n => n.folder === folder).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 笔记列表 */}
      <div className="w-64 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        {/* 搜索和新建 */}
        <div className="p-2 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="搜索"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <svg className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
            </div>
            <button
              onClick={createNote}
              className="p-1.5 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
            </button>
          </div>
        </div>

        {/* 笔记列表 */}
        <div className="flex-1 overflow-y-auto">
          {filteredNotes.map((note) => (
            <motion.button
              key={note.id}
              whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
              onClick={() => {
                setSelectedNote(note.id);
                setIsEditing(false);
              }}
              className={`w-full p-3 text-left border-b border-gray-100 dark:border-gray-800 ${
                selectedNote === note.id
                  ? 'bg-blue-50 dark:bg-blue-900/20'
                  : ''
              }`}
            >
              <div className="font-medium text-sm truncate">{note.title}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-500">{formatDate(note.updatedAt)}</span>
                <span className="text-xs text-gray-400">{note.folder}</span>
              </div>
              <div className="text-xs text-gray-400 mt-1 truncate">
                {getNoteSummary(note.content)}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 笔记编辑器 */}
      <div className="flex-1 flex flex-col">
        {currentNote ? (
          <>
            {/* 工具栏 */}
            <div className="h-10 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`px-2 py-1 text-sm rounded ${
                    isEditing ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-800'
                  }`}
                >
                  {isEditing ? '完成' : '编辑'}
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => deleteNote(currentNote.id)}
                  className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* 内容 */}
            <div className="flex-1 p-4 overflow-y-auto">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={currentNote.title}
                    onChange={(e) => updateNote(currentNote.id, { title: e.target.value })}
                    className="w-full text-2xl font-bold bg-transparent border-none outline-none"
                    placeholder="标题"
                  />
                  <textarea
                    value={currentNote.content}
                    onChange={(e) => updateNote(currentNote.id, { content: e.target.value })}
                    className="w-full h-full bg-transparent border-none outline-none resize-none text-sm leading-relaxed"
                    placeholder="开始输入..."
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-2xl font-bold mb-4">{currentNote.title}</h1>
                  <div className="text-xs text-gray-500 mb-4">
                    创建于 {formatDate(currentNote.createdAt)} · 更新于 {formatDate(currentNote.updatedAt)}
                  </div>
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">
                    {currentNote.content}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-4">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              <p>选择一个备忘录或创建新备忘录</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
