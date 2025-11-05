
import React, { useState } from 'react';
import type { AppProps, FileSystemItem } from '../types';

const initialFileSystem: FileSystemItem[] = [
  { id: '1', name: 'Documents', type: 'folder', children: [
    { id: '1-1', name: 'Project_Aura.txt', type: 'file', content: 'System specifications for Aura OS.' },
    { id: '1-2', name: 'Meeting_Notes.txt', type: 'file', content: 'Notes from the 2025 development meeting.' },
  ]},
  { id: '2', name: 'Images', type: 'folder', children: [
    { id: '2-1', name: 'wallpaper.jpg', type: 'file', content: 'Image data...' },
  ]},
  { id: '3', name: 'system_log.log', type: 'file', content: 'All systems operational.' },
];

const FileExplorer: React.FC<AppProps> = ({ onClose }) => {
  const [fs, setFs] = useState<FileSystemItem[]>(initialFileSystem);
  const [currentPath, setCurrentPath] = useState<FileSystemItem[]>(fs);
  const [selectedFile, setSelectedFile] = useState<FileSystemItem | null>(null);

  const openItem = (item: FileSystemItem) => {
    if (item.type === 'folder' && item.children) {
      setCurrentPath(item.children);
    } else {
      setSelectedFile(item);
    }
  };

  const deleteItem = (itemId: string) => {
    setCurrentPath(currentPath.filter(item => item.id !== itemId));
  };

  return (
    <div className="h-full flex bg-gray-900/50 text-white">
      <div className="w-1/3 border-r border-cyan-800 p-2 overflow-y-auto">
        <h2 className="text-lg font-orbitron text-cyan-400 mb-2">Files</h2>
        <ul>
          {currentPath.map(item => (
            <li
              key={item.id}
              className="flex items-center justify-between p-1 rounded hover:bg-cyan-500/20 cursor-pointer"
            >
              <div className="flex items-center" onDoubleClick={() => openItem(item)}>
                <span className="mr-2">{item.type === 'folder' ? '📁' : '📄'}</span>
                <span>{item.name}</span>
              </div>
              <button onClick={() => deleteItem(item.id)} className="text-red-500 hover:text-red-400">
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="w-2/3 p-4">
        {selectedFile ? (
          <div>
            <h3 className="text-xl font-orbitron text-cyan-300 mb-2">{selectedFile.name}</h3>
            <div className="bg-gray-800 p-4 rounded-md h-64 overflow-y-auto font-mono text-sm">
              <p>{selectedFile.content}</p>
            </div>
            <button onClick={() => setSelectedFile(null)} className="mt-4 bg-cyan-600 hover:bg-cyan-500 text-black font-bold py-1 px-3 rounded">Close Preview</button>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>Select a file to preview its content.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileExplorer;
