
import React, { useState, useRef, useEffect } from 'react';
import type { AppProps } from '../types';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

const Terminal: React.FC<AppProps> = ({ onClose }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (command: string) => {
    let output: React.ReactNode = `command not found: ${command}`;
    const [cmd, ...args] = command.toLowerCase().split(' ');

    switch (cmd) {
      case 'help':
        output = (
          <div>
            <p>Available commands:</p>
            <ul className="list-disc list-inside">
              <li>help - Shows this help message</li>
              <li>about - Displays information about Aura OS</li>
              <li>date - Shows the current date and time</li>
              <li>clear - Clears the terminal screen</li>
              <li>echo [text] - Prints text to the terminal</li>
            </ul>
          </div>
        );
        break;
      case 'about':
        output = 'Aura OS v1.0 (2025) - A futuristic web-based operating system.';
        break;
      case 'date':
        output = new Date().toLocaleString();
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'echo':
        output = args.join(' ');
        break;
    }

    setHistory([...history, { command, output }]);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="h-full bg-black/80 text-green-400 font-mono p-2 text-sm" onClick={() => inputRef.current?.focus()}>
      <div className="overflow-y-auto h-full">
        <p>Aura OS Terminal [Version 1.0.2025]</p>
        <p>(c) 2025 Aura Corporation. All rights reserved.</p>
        <br />
        {history.map((item, index) => (
          <div key={index}>
            <p><span className="text-cyan-400">user@aura-os:~$</span> {item.command}</p>
            <div>{item.output}</div>
          </div>
        ))}
        <div className="flex">
          <span className="text-cyan-400">user@aura-os:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent border-none text-green-400 focus:outline-none ml-2"
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default Terminal;
