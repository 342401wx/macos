import { useState } from 'react';
import { useSystemStore } from '../../stores';

export const SettingsApp = () => {
  const isDarkMode = useSystemStore((s) => s.isDarkMode);
  const toggleDarkMode = useSystemStore((s) => s.toggleDarkMode);
  const accentColor = useSystemStore((s) => s.accentColor);
  const setAccentColor = useSystemStore((s) => s.setAccentColor);
  const [selectedSection, setSelectedSection] = useState('通用');

  const sections = [
    { id: '通用', icon: '⚙️', label: '通用' },
    { id: '外观', icon: '🎨', label: '外观' },
    { id: '桌面与程序坞', icon: '🖥️', label: '桌面与程序坞' },
    { id: '显示器', icon: '💻', label: '显示器' },
    { id: '壁纸', icon: '🖼️', label: '壁纸' },
    { id: '辅助功能', icon: '♿', label: '辅助功能' },
    { id: '控制中心', icon: '🎛️', label: '控制中心' },
    { id: 'Siri与聚焦', icon: '🔍', label: 'Siri与聚焦' },
    { id: '隐私与安全性', icon: '🔒', label: '隐私与安全性' },
    { id: '程序坞与菜单栏', icon: '🪟', label: '程序坞与菜单栏' },
    { id: '通知', icon: '🔔', label: '通知' },
    { id: '声音', icon: '🔊', label: '声音' },
    { id: '网络', icon: '🌐', label: '网络' },
    { id: '蓝牙', icon: '📶', label: '蓝牙' },
    { id: '电池', icon: '🔋', label: '电池' },
  ];

  const accentColors = [
    { id: 'blue', color: '#007AFF', label: '蓝色' },
    { id: 'purple', color: '#AF52DE', label: '紫色' },
    { id: 'pink', color: '#FF2D55', label: '粉色' },
    { id: 'red', color: '#FF3B30', label: '红色' },
    { id: 'orange', color: '#FF9500', label: '橙色' },
    { id: 'yellow', color: '#FFCC00', label: '黄色' },
    { id: 'green', color: '#34C759', label: '绿色' },
    { id: 'gray', color: '#8E8E93', label: '灰色' },
  ];

  const renderContent = () => {
    switch (selectedSection) {
      case '通用':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">通用</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <div className="font-medium">关于本机</div>
                    <div className="text-sm text-gray-500">macOS Sonoma 14.0</div>
                  </div>
                  <button className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600">
                    详细信息
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <div className="font-medium">软件更新</div>
                    <div className="text-sm text-gray-500">已是最新版本</div>
                  </div>
                  <button className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
                    检查更新
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <div className="font-medium">存储空间</div>
                    <div className="text-sm text-gray-500">256 GB 可用</div>
                  </div>
                  <button className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600">
                    管理
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <div className="font-medium">AirDrop 与接力</div>
                    <div className="text-sm text-gray-500">仅限联系人</div>
                  </div>
                  <select className="px-2 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded border-none">
                    <option>仅限联系人</option>
                    <option>所有人</option>
                    <option>关闭</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <div className="font-medium">登录项与扩展</div>
                    <div className="text-sm text-gray-500">管理启动时打开的应用</div>
                  </div>
                  <button className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600">
                    打开
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case '外观':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">外观</h3>
              
              <div className="space-y-6">
                {/* 外观模式 */}
                <div>
                  <label className="block font-medium mb-3">外观</label>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => { if (isDarkMode) toggleDarkMode(); }}
                      className={`flex flex-col items-center p-4 rounded-lg border-2 ${
                        !isDarkMode ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="w-16 h-12 bg-white rounded-md shadow mb-2" />
                      <span className="text-sm">浅色</span>
                    </button>
                    <button
                      onClick={() => { if (!isDarkMode) toggleDarkMode(); }}
                      className={`flex flex-col items-center p-4 rounded-lg border-2 ${
                        isDarkMode ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="w-16 h-12 bg-gray-800 rounded-md shadow mb-2" />
                      <span className="text-sm">深色</span>
                    </button>
                    <button className="flex flex-col items-center p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                      <div className="w-16 h-12 bg-gradient-to-r from-white to-gray-800 rounded-md shadow mb-2" />
                      <span className="text-sm">自动</span>
                    </button>
                  </div>
                </div>

                {/* 强调色 */}
                <div>
                  <label className="block font-medium mb-3">强调色</label>
                  <div className="flex space-x-2">
                    {accentColors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setAccentColor(color.color)}
                        className={`w-8 h-8 rounded-full border-2 ${
                          accentColor === color.color ? 'border-gray-400 dark:border-gray-300 scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: color.color }}
                        title={color.label}
                      />
                    ))}
                  </div>
                </div>

                {/* 高亮显示颜色 */}
                <div>
                  <label className="block font-medium mb-3">高亮显示颜色</label>
                  <select className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-md border-none">
                    <option>蓝色</option>
                    <option>紫色</option>
                    <option>粉色</option>
                    <option>红色</option>
                    <option>橙色</option>
                    <option>黄色</option>
                    <option>绿色</option>
                    <option>灰色</option>
                  </select>
                </div>

                {/* 图标大小 */}
                <div>
                  <label className="block font-medium mb-3">图标大小</label>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">小</span>
                    <input type="range" min="0" max="2" defaultValue="1" className="flex-1" />
                    <span className="text-sm text-gray-500">大</span>
                  </div>
                </div>

                {/* 侧边栏图标大小 */}
                <div>
                  <label className="block font-medium mb-3">侧边栏图标大小</label>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">小</span>
                    <input type="range" min="0" max="2" defaultValue="1" className="flex-1" />
                    <span className="text-sm text-gray-500">大</span>
                  </div>
                </div>

                {/* 允许墙纸着色 */}
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <div className="font-medium">允许墙纸着色</div>
                    <div className="text-sm text-gray-500">在浅色和深色外观中为窗口和控制中心着色</div>
                  </div>
                  <button className="w-12 h-6 bg-blue-500 rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case '程序坞与菜单栏':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">程序坞与菜单栏</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">自动显示和隐藏程序坞</div>
                  <div className="text-sm text-gray-500">鼠标移到底边时显示程序坞</div>
                </div>
                <div className="w-12 h-6 bg-blue-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">程序坞大小</div>
                  <div className="text-sm text-gray-500">调整程序坞图标大小</div>
                </div>
                <input type="range" min="0" max="2" defaultValue="1" className="w-32" />
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">放大</div>
                  <div className="text-sm text-gray-500">鼠标悬停时放大图标</div>
                </div>
                <div className="w-12 h-6 bg-blue-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">在菜单栏中显示</div>
                  <div className="text-sm text-gray-500">在全屏应用中显示程序坞</div>
                </div>
                <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full relative cursor-pointer">
                  <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                </div>
              </div>
            </div>
          </div>
        );

      case '壁纸':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">壁纸</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'sonoma', name: 'Sonoma', colors: ['#667eea', '#764ba2'] },
                { id: 'ventura', name: 'Ventura', colors: ['#0f0c29', '#302b63'] },
                { id: 'monterey', name: 'Monterey', colors: ['#1a1a2e', '#e94560'] },
                { id: 'bigsur', name: 'Big Sur', colors: ['#f093fb', '#f5576c'] },
                { id: 'catalina', name: 'Catalina', colors: ['#4facfe', '#00f2fe'] },
                { id: 'gradient', name: '渐变', colors: ['#667eea', '#f093fb'] },
              ].map((wp) => (
                <button
                  key={wp.id}
                  className="aspect-video rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-colors"
                  style={{ background: `linear-gradient(135deg, ${wp.colors[0]}, ${wp.colors[1]})` }}
                >
                  <div className="h-full flex items-end p-2">
                    <span className="text-white text-xs font-medium drop-shadow">{wp.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case '声音':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">声音</h3>
            <div className="space-y-4">
              <div>
                <label className="block font-medium mb-2">输出音量</label>
                <div className="flex items-center space-x-3">
                  <span className="text-sm">🔈</span>
                  <input type="range" min="0" max="100" defaultValue="50" className="flex-1" />
                  <span className="text-sm">🔊</span>
                </div>
              </div>
              <div>
                <label className="block font-medium mb-2">提示音量</label>
                <div className="flex items-center space-x-3">
                  <span className="text-sm">🔈</span>
                  <input type="range" min="0" max="100" defaultValue="75" className="flex-1" />
                  <span className="text-sm">🔊</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">启动时播放声音</div>
                  <div className="text-sm text-gray-500">开机时播放启动音</div>
                </div>
                <div className="w-12 h-6 bg-blue-500 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">在菜单栏中显示音量</div>
                  <div className="text-sm text-gray-500">快速调整音量</div>
                </div>
                <div className="w-12 h-6 bg-blue-500 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                </div>
              </div>
            </div>
          </div>
        );

      case '显示器':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">显示器</h3>
            <div className="space-y-4">
              <div>
                <label className="block font-medium mb-2">分辨率</label>
                <select className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-md border-none">
                  <option>默认</option>
                  <option>缩放 (1920×1080)</option>
                  <option>缩放 (1280×720)</option>
                  <option>更多空间 (2560×1440)</option>
                </select>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">原彩显示</div>
                  <div className="text-sm text-gray-500">根据环境光自动调整色温</div>
                </div>
                <div className="w-12 h-6 bg-blue-500 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <div className="font-medium">夜览</div>
                  <div className="text-sm text-gray-500">减少蓝光，保护眼睛</div>
                </div>
                <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full relative">
                  <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                </div>
              </div>
              <div>
                <label className="block font-medium mb-2">亮度</label>
                <div className="flex items-center space-x-3">
                  <span className="text-sm">☀️</span>
                  <input type="range" min="0" max="100" defaultValue="80" className="flex-1" />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <div className="text-4xl mb-4">{sections.find(s => s.id === selectedSection)?.icon}</div>
              <p>{selectedSection}</p>
              <p className="text-sm mt-2">此设置页面正在开发中</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex bg-white dark:bg-gray-900">
      {/* 侧边栏 */}
      <div className="w-56 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
        <div className="p-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setSelectedSection(section.id)}
              className={`w-full flex items-center px-3 py-2 text-sm rounded ${
                selectedSection === section.id
                  ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span className="mr-3">{section.icon}</span>
              <span>{section.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 p-6 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};
