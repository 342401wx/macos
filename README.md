# macOS 网页版

一个高还原度的网页版 macOS 系统，使用 React + TypeScript + Zustand 构建。

## 功能特性

- **虚拟文件系统 (VFS)**：完整的文件系统结构，支持文件和目录操作
- **窗口管理**：多窗口支持，可拖拽、缩放、最小化、最大化
- **Dock 鱼眼效果**：经典的 macOS Dock 栏，带鱼眼缩放动效
- **菜单栏**：半透明毛玻璃效果，实时显示系统时间
- **桌面图标**：自动渲染桌面文件，支持点击选中高亮
- **深色模式**：支持深色/浅色模式切换
- **窗口组件**：通用 WindowShell 组件，支持交通灯按钮、毛玻璃背景、拖拽、置顶、最小化动画、全屏切换
- **应用生态**：9 个完整应用（Finder、Safari、Terminal、Calculator、TextEdit、Calendar、Notes、Photos、Settings）
- **通知中心**：滑出式面板，显示通知和小组件
- **控制中心**：快捷开关，音量/亮度调节，外观切换
- **Finder 文件管理器**：支持右键菜单（新建文件夹、重命名、删除），双击文件夹进入下级目录，双击文件打开对应应用
- **TextEdit 文本编辑器**：支持从 Finder 双击 .txt 文件打开，保存功能修改 VFS 中的文件内容
- **数据持久化**（可选）：通过 Java Spring Boot 后端和 MySQL 数据库，实现文件系统持久化存储

## 技术栈

### 前端
- **前端框架**：React 19 + TypeScript
- **状态管理**：Zustand
- **样式**：Tailwind CSS v4
- **动画**：Framer Motion
- **拖拽**：react-draggable
- **构建工具**：Vite

### 后端（可选）
- **后端框架**：Java Spring Boot 3.2
- **数据库**：MySQL 8.0
- **ORM**：Spring Data JPA
- **构建工具**：Maven

## 快速开始

### 前端（必需）

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run dev
```

开发服务器将在 http://localhost:45678/ 启动。

### 后端（可选，用于数据持久化）

如果需要"关机再开机"后文件还在，需要启动后端服务：

```bash
# 1. 配置 MySQL 数据库
# 创建数据库 macos_vfs
# 修改 backend/src/main/resources/application.properties 中的数据库配置

# 2. 启动后端服务
cd backend
mvn spring-boot:run

# 3. 初始化文件系统
curl -X POST http://localhost:8080/api/fs/initialize
```

后端服务将在 http://localhost:8080/ 启动。

详细说明请参考 [backend/README.md](backend/README.md)。

## 项目结构

```
├── src/                    # 前端源码
│   ├── components/          # React 组件
│   │   ├── apps/           # 应用组件
│   │   │   ├── FinderApp.tsx
│   │   │   ├── SafariApp.tsx
│   │   │   ├── TerminalApp.tsx
│   │   │   ├── CalculatorApp.tsx
│   │   │   ├── TextEditApp.tsx
│   │   │   ├── CalendarApp.tsx
│   │   │   ├── NotesApp.tsx
│   │   │   ├── PhotosApp.tsx
│   │   │   ├── SettingsApp.tsx
│   │   │   └── index.ts
│   │   ├── MenuBar.tsx     # 菜单栏组件
│   │   ├── DesktopArea.tsx # 桌面区域组件
│   │   ├── Dock.tsx        # Dock 栏组件
│   │   ├── WindowShell.tsx # 窗口外壳组件
│   │   ├── NotificationCenter.tsx  # 通知中心
│   │   └── ControlCenter.tsx       # 控制中心
│   ├── stores/             # Zustand 状态管理
│   │   ├── vfsStore.ts     # 虚拟文件系统状态
│   │   ├── windowStore.ts  # 窗口管理状态
│   │   └── systemStore.ts  # 系统状态
│   ├── services/           # API 服务
│   │   └── api.ts          # 后端 API 调用
│   ├── hooks/              # 自定义 Hook
│   │   └── useBackendSync.ts  # 后端同步 Hook
│   ├── types/              # TypeScript 类型定义
│   │   ├── vfs.ts          # 文件系统类型
│   │   ├── window.ts       # 窗口类型
│   │   └── system.ts       # 系统类型
│   ├── App.tsx             # 主应用组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── backend/                # 后端源码（可选）
│   ├── src/main/java/com/macos/backend/
│   │   ├── MacOSBackendApplication.java
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── repository/
│   │   └── service/
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── schema.sql
│   └── pom.xml
└── .env                    # 环境变量配置
```

## 使用说明

### 桌面操作
- 点击桌面文件图标可选中文件
- 按住 Ctrl/Cmd 键可多选文件
- 点击空白区域可取消选中

### Dock 栏
- 鼠标悬停在 Dock 图标上会触发鱼眼缩放效果
- 点击应用图标可打开对应窗口
- 点击已最小化的应用图标可恢复窗口

### 菜单栏
- 左侧显示苹果 Logo 和应用菜单
- 右侧显示系统时间、Wi-Fi、电池等状态
- 点击时间区域打开通知中心
- 点击状态图标打开控制中心

### 窗口操作
- **拖拽**：拖拽窗口标题栏移动窗口
- **置顶**：点击窗口任意位置将其置顶
- **关闭**：点击红色交通灯按钮关闭窗口
- **最小化**：点击黄色交通灯按钮最小化到 Dock
- **全屏**：点击绿色交通灯按钮切换全屏
- **应用内容**：根据 AppID 显示不同应用界面

### 通知中心
- 点击菜单栏时间区域打开
- 显示最近通知
- 包含天气、日历、股票等小组件
- 支持清除单个或全部通知

### 控制中心
- 点击菜单栏状态图标打开
- 快捷开关：飞行模式、Wi-Fi、蓝牙、勿扰模式
- 滑块控制：亮度、音量
- 音乐播放器
- 外观切换：浅色/深色模式
- 强调色选择

### Finder 文件管理器
- 左侧显示常用路径（桌面、文档、下载、应用程序）
- 右侧显示当前路径下的文件列表
- 双击文件夹进入下级目录
- 双击文件打开对应应用（如 TextEdit）
- 右键菜单：新建文件夹、重命名、删除
- 支持网格和列表视图切换
- 面包屑导航

### TextEdit 文本编辑器
- 支持从 Finder 双击 .txt 文件打开
- 保存功能修改 VFS 中的文件内容
- 显示保存状态（已保存/修改中/保存中）
- 快捷键保存（⌘ + S / Ctrl + S）
- 显示字数统计
- 强调色选择

## 自定义

### 修改壁纸
在 `src/stores/systemStore.ts` 中修改 `wallpaper.currentWallpaper` 字段。

### 添加新应用
1. 在 `src/components/apps/` 创建新应用组件
2. 在 `apps/index.ts` 导出新组件
3. 在 `WindowShell.tsx` 的 `WindowContent` 中添加路由
4. 在 `Dock.tsx` 的 `dockApps` 中添加图标

### 修改文件系统
在 `src/stores/vfsStore.ts` 中的 `createInitialFileSystem` 函数修改初始文件结构。

### 修改外观
- 浅色/深色模式：通过控制中心切换
- 强调色：通过控制中心选择
- 壁纸：通过系统设置修改

## 开发说明

### 添加新组件
1. 在 `src/components/` 目录创建新组件
2. 在 `src/App.tsx` 中导入并使用
3. 使用 Zustand store 管理状态

### 窗口组件
- `WindowShell`：通用窗口外壳，提供交通灯按钮、毛玻璃背景、拖拽、置顶等功能
- `TrafficLights`：交通灯按钮组件（红绿黄）
- `WindowContent`：内容分发器，根据 AppID 渲染不同应用

### 应用组件
每个应用都是独立的组件，位于 `src/components/apps/` 目录：
- `FinderApp`：文件浏览器，支持右键菜单、双击打开文件、网格和列表视图
- `SafariApp`：浏览器，支持标签页和书签
- `TerminalApp`：终端，支持命令行交互
- `CalculatorApp`：计算器，支持基本运算
- `TextEditApp`：文本编辑器，支持从 Finder 打开文件和保存到 VFS
- `CalendarApp`：日历，支持事件管理
- `NotesApp`：备忘录，支持文件夹分类
- `PhotosApp`：照片浏览器，支持分类和详情
- `SettingsApp`：系统设置，支持外观和通用设置

### 系统组件
- `NotificationCenter`：通知中心，显示通知和小组件
- `ControlCenter`：控制中心，快捷开关和滑块控制

### 状态管理
- `useVFSStore`：文件系统操作
- `useWindowStore`：窗口管理
- `useSystemStore`：系统设置（深色模式、强调色、壁纸等）

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 许可证

MIT