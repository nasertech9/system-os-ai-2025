
import React, { useEffect, useState } from 'react';

const messages = [
  'Initializing Aura Core...',
  'Loading quantum processors...',
  'Establishing neural link...',
  'Syncing with global network...',
  'Calibrating holographic display...',
  'Welcome, User.'
];

const BootScreen: React.FC = () => {
    const [log, setLog] = useState<string[]>([]);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if(index < messages.length) {
            const timeout = setTimeout(() => {
                setLog(prev => [...prev, messages[index]]);
                setIndex(index + 1);
            }, 500);
            return () => clearTimeout(timeout);
        }
    }, [index]);

  return (
    <div className="bg-black text-cyan-300 h-screen w-screen flex flex-col items-center justify-center font-orbitron">
        <div className="w-32 h-32 border-4 border-cyan-500 rounded-full animate-pulse flex items-center justify-center mb-8">
            <div className="w-24 h-24 border-2 border-cyan-400 rounded-full animate-spin"></div>
        </div>
        <h1 className="text-4xl mb-4">AURA OS</h1>
        <p className="text-lg">System Initializing</p>
        <div className="mt-8 text-left text-sm font-mono w-96 h-40 overflow-hidden">
            {log.map((entry, i) => (
                <p key={i} className="animate-fadeIn">{`> ${entry}`}</p>
            ))}
        </div>
    </div>
  );
};

export default BootScreen;
