
import React from 'react';
import { useDraggable } from '../hooks/useDraggable';

interface WindowProps {
  id: string;
  title: string;
  initialPosition: { x: number; y: number };
  initialSize: { width: number; height: number };
  children: React.ReactNode;
  onClose: () => void;
  onFocus: () => void;
  zIndex: number;
}

const Window: React.FC<WindowProps> = ({ id, title, initialPosition, initialSize, children, onClose, onFocus, zIndex }) => {
  const { ref, position, handleMouseDown } = useDraggable(initialPosition);
  const [isMaximized, setIsMaximized] = React.useState(false);

  const toggleMaximize = () => {
    setIsMaximized(!isMaximized);
  };
  
  const windowStyle: React.CSSProperties = isMaximized ? {
    top: 0,
    left: 0,
    width: '100vw',
    height: 'calc(100vh - 48px)', // Subtract taskbar height
    zIndex,
  } : {
    top: `${position.y}px`,
    left: `${position.x}px`,
    width: `${initialSize.width}px`,
    height: `${initialSize.height}px`,
    zIndex,
  };

  return (
    <div
      ref={ref}
      className="absolute bg-black/30 backdrop-blur-xl border border-cyan-500/30 rounded-lg shadow-2xl shadow-cyan-500/10 flex flex-col transition-all duration-300 ease-in-out"
      style={windowStyle}
      onClick={onFocus}
      onMouseDown={onFocus}
    >
      <div
        className="h-8 bg-cyan-900/50 flex items-center justify-between px-2 rounded-t-lg cursor-move select-none"
        onMouseDown={!isMaximized ? handleMouseDown : undefined}
      >
        <span className="text-cyan-300 text-sm font-orbitron">{title}</span>
        <div className="flex items-center space-x-2">
          <button onClick={onClose} className="w-4 h-4 bg-red-500 rounded-full hover:bg-red-400 transition-colors"></button>
          <button onClick={toggleMaximize} className="w-4 h-4 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors"></button>
        </div>
      </div>
      <div className="flex-grow p-1 overflow-auto text-gray-200">
        {children}
      </div>
    </div>
  );
};

export default Window;
