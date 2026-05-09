import { useState } from 'react';

export const CalculatorApp = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [resetDisplay, setResetDisplay] = useState(false);

  const handleNumber = (num: string) => {
    if (resetDisplay) {
      setDisplay(num);
      setResetDisplay(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    
    if (previousValue !== null && operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(result.toString());
      setPreviousValue(result);
    } else {
      setPreviousValue(current);
    }
    
    setOperation(op);
    setResetDisplay(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (previousValue === null || !operation) return;
    
    const current = parseFloat(display);
    const result = calculate(previousValue, current, operation);
    
    setDisplay(result.toString());
    setPreviousValue(null);
    setOperation(null);
    setResetDisplay(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setResetDisplay(false);
  };

  const handleToggleSign = () => {
    setDisplay((parseFloat(display) * -1).toString());
  };

  const handlePercent = () => {
    setDisplay((parseFloat(display) / 100).toString());
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setResetDisplay(false);
    }
  };

  const buttons = [
    { label: 'AC', action: handleClear, type: 'function' },
    { label: '±', action: handleToggleSign, type: 'function' },
    { label: '%', action: handlePercent, type: 'function' },
    { label: '÷', action: () => handleOperation('÷'), type: 'operator' },
    { label: '7', action: () => handleNumber('7'), type: 'number' },
    { label: '8', action: () => handleNumber('8'), type: 'number' },
    { label: '9', action: () => handleNumber('9'), type: 'number' },
    { label: '×', action: () => handleOperation('×'), type: 'operator' },
    { label: '4', action: () => handleNumber('4'), type: 'number' },
    { label: '5', action: () => handleNumber('5'), type: 'number' },
    { label: '6', action: () => handleNumber('6'), type: 'number' },
    { label: '-', action: () => handleOperation('-'), type: 'operator' },
    { label: '1', action: () => handleNumber('1'), type: 'number' },
    { label: '2', action: () => handleNumber('2'), type: 'number' },
    { label: '3', action: () => handleNumber('3'), type: 'number' },
    { label: '+', action: () => handleOperation('+'), type: 'operator' },
    { label: '0', action: () => handleNumber('0'), type: 'number', wide: true },
    { label: '.', action: handleDecimal, type: 'number' },
    { label: '=', action: handleEquals, type: 'operator' },
  ];

  const getButtonStyle = (type: string) => {
    switch (type) {
      case 'function':
        return 'bg-gray-400 dark:bg-gray-500 hover:bg-gray-300 dark:hover:bg-gray-400 text-black';
      case 'operator':
        return 'bg-orange-500 hover:bg-orange-400 text-white';
      case 'number':
        return 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-black dark:text-white';
      default:
        return '';
    }
  };

  // 格式化显示值
  const formatDisplay = (value: string) => {
    const num = parseFloat(value);
    if (isNaN(num)) return value;
    
    // 如果数字太长，使用科学计数法
    if (value.length > 12) {
      return num.toExponential(6);
    }
    
    return value;
  };

  return (
    <div className="h-full bg-black flex flex-col">
      {/* 显示屏 */}
      <div className="flex-1 flex items-end justify-end p-6">
        <div className="text-right">
          {operation && previousValue !== null && (
            <div className="text-gray-400 text-sm mb-1">
              {previousValue} {operation}
            </div>
          )}
          <div className="text-white text-5xl font-light tracking-tight">
            {formatDisplay(display)}
          </div>
        </div>
      </div>
      
      {/* 按钮网格 */}
      <div className="grid grid-cols-4 gap-1 p-2">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={btn.action}
            className={`
              h-16 rounded-full text-xl font-medium transition-colors
              ${getButtonStyle(btn.type)}
              ${btn.wide ? 'col-span-2 pl-7 justify-start' : ''}
              ${btn.label === operation ? 'bg-white text-orange-500' : ''}
            `}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};
