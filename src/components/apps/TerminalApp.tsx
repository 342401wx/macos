import { useState, useRef, useEffect } from 'react';

// 模拟文件系统
const fileSystem: Record<string, string[]> = {
  '/': ['Users', 'Applications', 'System', 'Library'],
  '/Users': ['Admin'],
  '/Users/Admin': ['Desktop', 'Documents', 'Downloads', 'Music', 'Pictures'],
  '/Users/Admin/Desktop': ['README.md', '笔记.txt'],
  '/Users/Admin/Documents': ['项目计划.docx'],
  '/Users/Admin/Downloads': ['截图.png'],
  '/Applications': ['Finder.app', 'Safari.app', 'Terminal.app', 'Calculator.app'],
};

// 命令历史
const commandHistory: string[] = [];

export const TerminalApp = () => {
  const [lines, setLines] = useState<Array<{ type: 'input' | 'output'; text: string }>>([
    { type: 'output', text: 'Last login: ' + new Date().toLocaleString('zh-CN') + ' on ttys000' },
    { type: 'output', text: 'Welcome to macOS Terminal' },
    { type: 'output', text: '' },
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [currentPath, setCurrentPath] = useState('/Users/Admin');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  // 聚焦输入框
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // 执行命令
  const executeCommand = (command: string) => {
    const parts = command.trim().split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    // 添加到历史记录
    if (command.trim()) {
      commandHistory.push(command);
    }

    // 添加输入行
    const newLines = [
      ...lines,
      { type: 'input' as const, text: `admin@macOS ${currentPath} % ${command}` },
    ];

    // 处理命令
    let output = '';
    let newPath = currentPath;

    switch (cmd) {
      case 'ls':
        const targetPath = args[0] 
          ? (args[0].startsWith('/') ? args[0] : `${currentPath}/${args[0]}`)
          : currentPath;
        const contents = fileSystem[targetPath];
        if (contents) {
          output = contents.join('  ');
        } else {
          output = `ls: ${args[0] || targetPath}: No such file or directory`;
        }
        break;

      case 'cd':
        if (!args[0] || args[0] === '~') {
          newPath = '/Users/Admin';
        } else if (args[0] === '..') {
          const parentPath = currentPath.split('/').slice(0, -1).join('/') || '/';
          newPath = parentPath;
        } else if (args[0] === '/') {
          newPath = '/';
        } else if (args[0].startsWith('/')) {
          if (fileSystem[args[0]]) {
            newPath = args[0];
          } else {
            output = `cd: no such file or directory: ${args[0]}`;
          }
        } else {
          const targetPath = `${currentPath}/${args[0]}`;
          if (fileSystem[targetPath]) {
            newPath = targetPath;
          } else {
            output = `cd: no such file or directory: ${args[0]}`;
          }
        }
        break;

      case 'pwd':
        output = currentPath;
        break;

      case 'echo':
        output = args.join(' ');
        break;

      case 'date':
        output = new Date().toLocaleString('zh-CN');
        break;

      case 'whoami':
        output = 'admin';
        break;

      case 'hostname':
        output = 'macOS.local';
        break;

      case 'uname':
        if (args[0] === '-a') {
          output = 'Darwin macOS.local 23.0.0 Darwin Kernel Version 23.0.0 arm64';
        } else {
          output = 'Darwin';
        }
        break;

      case 'clear':
        setLines([]);
        return;

      case 'help':
        output = `可用命令:
  ls [目录]     - 列出目录内容
  cd [目录]     - 切换目录
  pwd           - 显示当前目录
  echo [文本]   - 显示文本
  date          - 显示日期和时间
  whoami        - 显示当前用户
  hostname      - 显示主机名
  uname [-a]    - 显示系统信息
  clear         - 清除屏幕
  help          - 显示此帮助信息
  history       - 显示命令历史
  neofetch      - 显示系统信息`;
        break;

      case 'history':
        output = commandHistory.map((cmd, i) => `  ${i + 1}  ${cmd}`).join('\n');
        break;

      case 'neofetch':
        output = `                    'c.          admin@macOS
                 ,xNMM.          ---------------
               .OMMMMo           OS: macOS 14.0 Sonoma arm64
               OMMM0,            Host: MacBook Pro (14-inch, 2023)
     .;loddo:' loolloddol;.     Kernel: 23.0.0
   cKMMMMMMMMMMNWMMMMMMMMMM0:    Uptime: 1 day, 2 hours
 .KMMMMMMMMMMMMMMMMMMMMMMMWd.    Packages: 142 (brew)
 XMMMMMMMMMMMMMMMMMMMMMMMX.     Shell: zsh 5.9
;MMMMMMMMMMMMMMMMMMMMMMMM:      Resolution: 3024x1964
:MMMMMMMMMMMMMMMMMMMMMMMM:      DE: Aqua
.MMMMMMMMMMMMMMMMMMMMMMMMX.     WM: Quartz Compositor
 kMMMMMMMMMMMMMMMMMMMMMMMMWd.   Terminal: macOS Terminal
 .XMMMMMMMMMMMMMMMMMMMMMMMMMMk  CPU: Apple M2 Pro
  .XMMMMMMMMMMMMMMMMMMMMMMMMK.  Memory: 8192MB / 16384MB
    kMMMMMMMMMMMMMMMMMMMMMMd
     ;KMMMMMMMWXXWMMMMMMMk.
       .cooc,.    .,coo:.`;
        break;

      case '':
        break;

      default:
        output = `zsh: command not found: ${cmd}`;
    }

    // 更新行和路径
    setLines([
      ...newLines,
      ...(output ? output.split('\n').map(line => ({ type: 'output' as const, text: line })) : []),
    ]);
    setCurrentPath(newPath);
    setCurrentInput('');
    setHistoryIndex(-1);
  };

  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setCurrentInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // 简单的 Tab 补全
      const parts = currentInput.split(/\s+/);
      const lastPart = parts[parts.length - 1];
      const contents = fileSystem[currentPath] || [];
      const matches = contents.filter(item => item.toLowerCase().startsWith(lastPart.toLowerCase()));
      if (matches.length === 1) {
        parts[parts.length - 1] = matches[0];
        setCurrentInput(parts.join(' '));
      }
    } else if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault();
      setCurrentInput('');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div 
      className="h-full bg-black text-green-400 font-mono text-sm p-4 overflow-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
      ref={scrollRef}
    >
      {lines.map((line, index) => (
        <div key={index} className="whitespace-pre-wrap">
          {line.type === 'input' ? (
            <span>
              <span className="text-blue-400">admin@macOS</span>
              <span className="text-white"> </span>
              <span className="text-yellow-400">{currentPath}</span>
              <span className="text-white"> % </span>
              <span>{line.text.split(' % ').slice(1).join(' % ')}</span>
            </span>
          ) : (
            <span>{line.text}</span>
          )}
        </div>
      ))}
      <div className="flex items-center">
        <span className="text-blue-400">admin@macOS</span>
        <span className="text-white"> </span>
        <span className="text-yellow-400">{currentPath}</span>
        <span className="text-white"> % </span>
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none border-none text-green-400 caret-green-400"
          autoFocus
        />
      </div>
    </div>
  );
};
