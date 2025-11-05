
import React from 'react';

interface IconProps {
  icon: React.ReactNode;
  label: string;
  onDoubleClick: () => void;
}

const Icon: React.FC<IconProps> = ({ icon, label, onDoubleClick }) => {
  return (
    <div
      className="flex flex-col items-center justify-center p-2 rounded-md hover:bg-cyan-500/20 transition-colors cursor-pointer w-24 h-24 text-center"
      onDoubleClick={onDoubleClick}
    >
      <div className="text-cyan-300 text-4xl mb-1">{icon}</div>
      <span className="text-white text-xs select-none">{label}</span>
    </div>
  );
};

export default Icon;
