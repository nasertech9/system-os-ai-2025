
import React from 'react';

export interface AppDefinition {
  id: string;
  name: string;
  icon: React.ReactNode;
  component: React.ComponentType<AppProps>;
  defaultSize: { width: number; height: number };
}

export interface WindowInstance {
  id: string;
  appId: string;
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isMinimized: boolean;
  component: React.ComponentType<AppProps>;
}

export interface AppProps {
  onClose: () => void;
  appId: string;
  executeCommand: (command: string, params?: any) => void;
  settings: Settings;
}

export interface FileSystemItem {
  id: string;
  name:string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileSystemItem[];
}

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  wallpaper: string;
  aiVoice: boolean;
}
