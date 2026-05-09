import { useState } from 'react';
import { motion } from 'framer-motion';

// 书签数据
const bookmarks = [
  { name: 'Apple', url: 'https://www.apple.com', icon: '' },
  { name: 'Google', url: 'https://www.google.com', icon: '' },
  { name: 'GitHub', url: 'https://github.com', icon: '' },
  { name: 'YouTube', url: 'https://www.youtube.com', icon: '' },
  { name: 'Wikipedia', url: 'https://www.wikipedia.org', icon: '' },
];

// 标签页内容
const tabContents: Record<string, { title: string; content: React.ReactNode }> = {
  'apple': {
    title: 'Apple',
    content: (
      <div className="flex flex-col items-center justify-center h-full bg-white">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="#333" className="mb-6">
          <path d="M65.5 62.5c-1.5 3.5-2.5 5-4.5 8-3 4-7 9.5-12 9.5s-7-4-13-4c-6.5 0-8 4-13.5 4-5.5 0-9-5-12-9.5C3.5 62 2.5 53.5 5 46.5c2-5.5 5.5-10 9.5-12.5 3.5-2 7.5-3.5 11.5-3.5 4.5 0 7.5 3 12 3s7-3.5 12.5-3c4 0 8 1.5 11 4-4.5 2.5-7.5 7-6 13.5 1.5 6 5 11 5 11s-3 1.5-5 4.5z"/>
          <path d="M46.5 17c2.5-3 4-7 3.5-11.5-3.5 0-8 2.5-11 6-2.5 3-4.5 7-3.5 11 4 .5 8-2.5 11-5.5z"/>
        </svg>
        <h1 className="text-4xl font-bold mb-4">Apple</h1>
        <p className="text-gray-600">Think Different</p>
      </div>
    ),
  },
  'google': {
    title: 'Google',
    content: (
      <div className="flex flex-col items-center justify-center h-full bg-white">
        <div className="text-6xl font-bold mb-8">
          <span className="text-blue-500">G</span>
          <span className="text-red-500">o</span>
          <span className="text-yellow-500">o</span>
          <span className="text-blue-500">g</span>
          <span className="text-green-500">l</span>
          <span className="text-red-500">e</span>
        </div>
        <div className="w-full max-w-md">
          <input
            type="text"
            placeholder="搜索 Google 或输入网址"
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>
    ),
  },
  'github': {
    title: 'GitHub',
    content: (
      <div className="flex flex-col items-center justify-center h-full bg-gray-900 text-white">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="white" className="mb-6">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
        </svg>
        <h1 className="text-4xl font-bold mb-4">GitHub</h1>
        <p className="text-gray-400">Where the world builds software</p>
      </div>
    ),
  },
};

export const SafariApp = () => {
  const [tabs, setTabs] = useState([{ id: 'apple', url: 'https://www.apple.com', title: 'Apple' }]);
  const [activeTab, setActiveTab] = useState('apple');
  const [addressInput, setAddressInput] = useState('https://www.apple.com');
  const [isLoading, setIsLoading] = useState(false);

  // 处理地址栏提交
  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // 模拟加载
    setTimeout(() => {
      const tabId = addressInput.toLowerCase().includes('apple') ? 'apple' :
                    addressInput.toLowerCase().includes('google') ? 'google' :
                    addressInput.toLowerCase().includes('github') ? 'github' : 'apple';
      
      if (!tabs.find(t => t.id === tabId)) {
        setTabs([...tabs, { id: tabId, url: addressInput, title: tabContents[tabId]?.title || '新标签页' }]);
      }
      setActiveTab(tabId);
      setIsLoading(false);
    }, 500);
  };

  // 添加新标签页
  const addTab = () => {
    const newTab = { id: `tab-${Date.now()}`, url: '', title: '新标签页' };
    setTabs([...tabs, newTab]);
    setActiveTab(newTab.id);
    setAddressInput('');
  };

  // 关闭标签页
  const closeTab = (tabId: string) => {
    if (tabs.length === 1) return;
    const newTabs = tabs.filter(t => t.id !== tabId);
    setTabs(newTabs);
    if (activeTab === tabId) {
      setActiveTab(newTabs[newTabs.length - 1].id);
    }
  };

  // 访问书签
  const visitBookmark = (url: string) => {
    setAddressInput(url);
    setIsLoading(true);
    setTimeout(() => {
      const tabId = url.includes('apple') ? 'apple' :
                    url.includes('google') ? 'google' :
                    url.includes('github') ? 'github' : 'apple';
      
      if (!tabs.find(t => t.id === tabId)) {
        setTabs([...tabs, { id: tabId, url, title: tabContents[tabId]?.title || '新标签页' }]);
      }
      setActiveTab(tabId);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="h-full flex flex-col">
      {/* 标签栏 */}
      <div className="h-8 flex items-center bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex-1 flex items-center overflow-x-auto">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`flex items-center h-full px-3 text-xs border-r border-gray-200 dark:border-gray-700 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-gray-900'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="max-w-[100px] truncate mr-2">{tab.title}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(tab.id);
                }}
                className="w-4 h-4 flex items-center justify-center rounded hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addTab}
          className="px-2 h-full hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          +
        </button>
      </div>

      {/* 工具栏 */}
      <div className="h-10 flex items-center px-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-1 mr-2">
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleAddressSubmit} className="flex-1">
          <div className="relative">
            <input
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              placeholder="搜索或输入网站名称"
              className="w-full px-3 py-1.5 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:border-blue-500"
            />
            {isLoading && (
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"
                />
              </div>
            )}
          </div>
        </form>

        <div className="flex items-center space-x-1 ml-2">
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
            </svg>
          </button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* 书签栏 */}
      <div className="h-8 flex items-center px-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2 text-xs">
          {bookmarks.map((bookmark) => (
            <button
              key={bookmark.name}
              onClick={() => visitBookmark(bookmark.url)}
              className="flex items-center px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <span className="mr-1">{bookmark.icon}</span>
              <span>{bookmark.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-auto bg-white">
        {tabContents[activeTab]?.content || (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-4">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
              </svg>
              <p className="text-lg font-medium">个人收藏</p>
              <p className="text-sm mt-2">从书签栏中选择一个网站，或在地址栏中输入网址</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
