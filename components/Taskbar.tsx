
import React, { useState, useEffect } from 'react';
import { AppDefinition, WindowInstance } from '../types';
import SystemStats from './SystemStats';

interface TaskbarProps {
  openWindows: WindowInstance[];
  apps: AppDefinition[];
  onFocus: (id: string) => void;
}

const Taskbar: React.FC<TaskbarProps> = ({ openWindows, apps, onFocus }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getAppDefinition = (appId: string) => apps.find(app => app.id === appId);

  return (
    <div className="absolute bottom-0 left-0 w-full h-12 bg-black/50 backdrop-blur-lg border-t border-cyan-500/30 flex items-center justify-between px-4 z-50">
      <div className="flex items-center space-x-2">
         <div className="w-8 h-8 flex items-center justify-center bg-cyan-500/20 rounded-full text-cyan-300 font-orbitron text-xl">
           A
         </div>
        {openWindows.map(win => {
          const app = getAppDefinition(win.appId);
          return (
             <button key={win.id} onClick={() => onFocus(win.id)} className="p-2 rounded hover:bg-cyan-500/20 text-2xl text-cyan-300">
                {app?.icon}
             </button>
          )
        })}
      </div>
      <div className="flex items-center space-x-6">
        <SystemStats />
        <div className="text-cyan-300 font-orbitron text-sm">
          {time.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
