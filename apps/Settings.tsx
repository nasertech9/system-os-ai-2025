
import React from 'react';
import type { AppProps } from '../types';
import { WALLPAPERS } from '../constants';

const Settings: React.FC<AppProps> = ({ onClose, executeCommand, settings }) => {
  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const theme = e.target.value as 'light' | 'dark' | 'system';
    executeCommand('set-setting', { key: 'theme', value: theme });
  };
  
  const handleWallpaperChange = (wallpaper: string) => {
    executeCommand('set-setting', { key: 'wallpaper', value: wallpaper });
  };

  const handleAiVoiceToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    executeCommand('set-setting', { key: 'aiVoice', value: e.target.checked });
  };

  return (
    <div className="h-full bg-gray-900/50 text-white p-4 overflow-y-auto">
      <h1 className="text-2xl font-orbitron text-cyan-300 mb-6">System Settings</h1>

      <div className="mb-6">
        <h2 className="text-lg text-cyan-400 mb-2">Theme</h2>
        <select onChange={handleThemeChange} value={settings.theme} className="bg-gray-800 border border-cyan-700 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
        <p className="text-xs text-gray-400 mt-1">Light theme is currently under development.</p>
      </div>
      
      <div className="mb-6">
        <h2 className="text-lg text-cyan-400 mb-2">AI Voice Assistant</h2>
         <label className="flex items-center space-x-2 cursor-pointer">
          <input type="checkbox" checked={settings.aiVoice} onChange={handleAiVoiceToggle} className="form-checkbox h-5 w-5 text-cyan-600 bg-gray-800 border-cyan-700 rounded focus:ring-cyan-500" />
          <span>Enable voice responses</span>
        </label>
      </div>

      <div>
        <h2 className="text-lg text-cyan-400 mb-2">Wallpaper</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {WALLPAPERS.map((wp, index) => (
            <div key={index} className={`relative rounded-md overflow-hidden border-2 ${settings.wallpaper === wp ? 'border-cyan-500' : 'border-transparent'} cursor-pointer`} onClick={() => handleWallpaperChange(wp)}>
              <img src={wp} alt={`Wallpaper ${index + 1}`} className="w-full h-24 object-cover"/>
               {settings.wallpaper === wp && <div className="absolute inset-0 bg-cyan-500/50 flex items-center justify-center">✓</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Settings;
