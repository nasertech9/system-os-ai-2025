
import React, { useState, useEffect } from 'react';

const SystemStats: React.FC = () => {
  const [cpu, setCpu] = useState(0);
  const [ram, setRam] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.floor(Math.random() * 20) + 5); // Simulate 5-25% CPU usage
      setRam(Math.floor(Math.random() * 30) + 40); // Simulate 40-70% RAM usage
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center space-x-4 text-xs text-cyan-300 font-orbitron">
      <div>
        <span>CPU:</span>
        <div className="w-16 h-2 bg-gray-700/50 rounded-full overflow-hidden ml-1 inline-block">
          <div className="h-full bg-cyan-400 transition-all duration-500" style={{ width: `${cpu}%` }}></div>
        </div>
        <span className="ml-1">{cpu}%</span>
      </div>
      <div>
        <span>RAM:</span>
        <div className="w-16 h-2 bg-gray-700/50 rounded-full overflow-hidden ml-1 inline-block">
          <div className="h-full bg-green-400 transition-all duration-500" style={{ width: `${ram}%` }}></div>
        </div>
        <span className="ml-1">{ram}%</span>
      </div>
    </div>
  );
};

export default SystemStats;
