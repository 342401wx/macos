import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 模拟照片数据
const photos = [
  { id: '1', name: '风景照片', date: '2024-01-15', category: '风景', color: '#4CAF50' },
  { id: '2', name: '城市夜景', date: '2024-01-14', category: '城市', color: '#2196F3' },
  { id: '3', name: '美食照片', date: '2024-01-13', category: '美食', color: '#FF9800' },
  { id: '4', name: '宠物照片', date: '2024-01-12', category: '动物', color: '#9C27B0' },
  { id: '5', name: '旅行照片', date: '2024-01-11', category: '旅行', color: '#F44336' },
  { id: '6', name: '家庭照片', date: '2024-01-10', category: '家庭', color: '#E91E63' },
  { id: '7', name: '自然风光', date: '2024-01-09', category: '风景', color: '#4CAF50' },
  { id: '8', name: '建筑照片', date: '2024-01-08', category: '城市', color: '#607D8B' },
  { id: '9', name: '花卉照片', date: '2024-01-07', category: '自然', color: '#FF5722' },
  { id: '10', name: '日落照片', date: '2024-01-06', category: '风景', color: '#FF9800' },
  { id: '11', name: '海滩照片', date: '2024-01-05', category: '旅行', color: '#00BCD4' },
  { id: '12', name: '山脉照片', date: '2024-01-04', category: '风景', color: '#795548' },
];

export const PhotosApp = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [view, setView] = useState<'grid' | 'photos' | 'memories'>('photos');
  const [selectedCategory, setSelectedCategory] = useState('所有照片');

  // 获取所有分类
  const categories = ['所有照片', ...new Set(photos.map(p => p.category))];

  // 过滤照片
  const filteredPhotos = selectedCategory === '所有照片'
    ? photos
    : photos.filter(p => p.category === selectedCategory);

  // 获取选中的照片
  const currentPhoto = photos.find(p => p.id === selectedPhoto);

  // 生成照片占位符
  const getPhotoPlaceholder = (color: string, name: string) => (
    <div
      className="w-full h-full flex items-center justify-center rounded-lg"
      style={{ backgroundColor: color }}
    >
      <div className="text-white text-center">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="mx-auto mb-2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
        <span className="text-xs">{name}</span>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* 工具栏 */}
      <div className="h-12 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
            <button
              onClick={() => setView('photos')}
              className={`px-3 py-1 text-sm rounded ${view === 'photos' ? 'bg-white dark:bg-gray-700 shadow' : ''}`}
            >
              照片
            </button>
            <button
              onClick={() => setView('memories')}
              className={`px-3 py-1 text-sm rounded ${view === 'memories' ? 'bg-white dark:bg-gray-700 shadow' : ''}`}
            >
              回忆
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-800 rounded border-none"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 照片查看器 */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-3xl max-h-[80vh] w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="aspect-video rounded-xl overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: currentPhoto?.color || '#333' }}
              >
                <div className="text-white text-center">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="mx-auto mb-4">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                  <h2 className="text-2xl font-bold">{currentPhoto?.name}</h2>
                  <p className="text-white/60">{currentPhoto?.category} · {currentPhoto?.date}</p>
                </div>
              </div>
              <div className="flex justify-center mt-4 space-x-4">
                <button className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30">
                  ❤️ 收藏
                </button>
                <button className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30">
                  📤 分享
                </button>
                <button className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30">
                  🗑️ 删除
                </button>
              </div>
            </motion.div>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/20 text-white rounded-full hover:bg-white/30"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex overflow-hidden">
        {/* 照片网格 */}
        <div className="flex-1 p-4 overflow-y-auto">
          {view === 'photos' ? (
            <>
              <div className="mb-4">
                <h2 className="text-lg font-semibold">所有照片</h2>
                <p className="text-sm text-gray-500">{filteredPhotos.length} 张照片</p>
              </div>
              
              <div className="grid grid-cols-4 gap-4">
                {filteredPhotos.map((photo) => (
                  <motion.div
                    key={photo.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPhoto(photo.id)}
                    className={`aspect-square cursor-pointer rounded-lg overflow-hidden ${
                      selectedPhoto === photo.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    {getPhotoPlaceholder(photo.color, photo.name)}
                  </motion.div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="mb-4">
                <h2 className="text-lg font-semibold">回忆</h2>
                <p className="text-sm text-gray-500">精选回忆</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {categories.slice(1).map((category) => {
                  const categoryPhotos = photos.filter(p => p.category === category);
                  const coverPhoto = categoryPhotos[0];
                  
                  return (
                    <motion.div
                      key={category}
                      whileHover={{ scale: 1.02 }}
                      className="cursor-pointer"
                    >
                      <div className="aspect-video rounded-xl overflow-hidden mb-2">
                        {getPhotoPlaceholder(coverPhoto.color, category)}
                      </div>
                      <h3 className="font-medium">{category}</h3>
                      <p className="text-sm text-gray-500">{categoryPhotos.length} 张照片</p>
                    </motion.div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* 照片详情侧边栏 */}
        <AnimatePresence>
          {currentPhoto && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="border-l border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <div className="w-[300px] h-full flex flex-col">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">信息</h3>
                    <button
                      onClick={() => setSelectedPhoto(null)}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto">
                  <div className="aspect-square rounded-lg overflow-hidden mb-4">
                    {getPhotoPlaceholder(currentPhoto.color, currentPhoto.name)}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-500">名称</label>
                      <p className="font-medium">{currentPhoto.name}</p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">日期</label>
                      <p>{currentPhoto.date}</p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">分类</label>
                      <p>{currentPhoto.category}</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2">
                    <button className="w-full px-3 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
                      编辑
                    </button>
                    <button className="w-full px-3 py-2 text-sm bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
                      分享
                    </button>
                    <button className="w-full px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded">
                      删除
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
