
import React, { useState, useEffect, useCallback } from 'react';
import { AppDefinition, WindowInstance, Settings } from './types';
import BootScreen from './components/BootScreen';
import LoginScreen from './components/LoginScreen';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import Window from './components/Window';
import AiAssistant from './apps/AiAssistant';
import FileExplorer from './apps/FileExplorer';
import Terminal from './apps/Terminal';
import SettingsApp from './apps/Settings';
import Browser from './apps/Browser';
import { WALLPAPERS } from './constants';

const App: React.FC = () => {
    const [authState, setAuthState] = useState<'booting' | 'login' | 'authenticated'>('booting');
    const [openWindows, setOpenWindows] = useState<WindowInstance[]>([]);
    const [zCounter, setZCounter] = useState(10);
    const [settings, setSettings] = useState<Settings>({
        theme: 'dark',
        wallpaper: WALLPAPERS[0],
        aiVoice: true,
    });
    
    const apps: AppDefinition[] = [
        { id: 'ai-assistant', name: 'Aura AI', icon: <>🤖</>, component: AiAssistant, defaultSize: { width: 500, height: 600 } },
        { id: 'file-explorer', name: 'Files', icon: <>📁</>, component: FileExplorer, defaultSize: { width: 700, height: 500 } },
        { id: 'terminal', name: 'Terminal', icon: <>💻</>, component: Terminal, defaultSize: { width: 600, height: 400 } },
        { id: 'settings', name: 'Settings', icon: <>⚙️</>, component: SettingsApp, defaultSize: { width: 500, height: 550 } },
        { id: 'browser', name: 'Browser', icon: <>🌐</>, component: Browser, defaultSize: { width: 800, height: 600 } },
    ];

    useEffect(() => {
        const bootTimer = setTimeout(() => {
            setAuthState('login');
        }, 4000);
        return () => clearTimeout(bootTimer);
    }, []);

    const handleLogin = () => {
        setAuthState('authenticated');
    };

    const openApp = useCallback((appId: string) => {
        const appDef = apps.find(app => app.id === appId);
        if (!appDef) return;

        // Check if a window for this app is already open
        const existingWindow = openWindows.find(win => win.appId === appId);
        if (existingWindow) {
            focusWindow(existingWindow.id);
            return;
        }

        const newWindow: WindowInstance = {
            id: `win-${Date.now()}`,
            appId: appDef.id,
            title: appDef.name,
            position: { x: Math.random() * 200 + 100, y: Math.random() * 100 + 50 },
            size: appDef.defaultSize,
            isMinimized: false,
            component: appDef.component,
        };
        
        setOpenWindows(prev => [...prev, newWindow]);
        focusWindow(newWindow.id);
    }, [apps, openWindows]);

    const closeApp = (id: string) => {
        setOpenWindows(prev => prev.filter(win => win.id !== id));
    };

    const focusWindow = (id: string) => {
        const windowElement = document.querySelector(`[data-window-id="${id}"]`) as HTMLElement;
        if (windowElement) {
            const newZ = zCounter + 1;
            windowElement.style.zIndex = newZ.toString();
            setZCounter(newZ);
        }
    };
    
    const executeCommand = useCallback((command: string, params?: any) => {
        switch (command) {
            case 'open':
                openApp(params);
                break;
            case 'change-wallpaper':
                const currentIdx = WALLPAPERS.indexOf(settings.wallpaper);
                const nextIdx = (currentIdx + 1) % WALLPAPERS.length;
                setSettings(s => ({...s, wallpaper: WALLPAPERS[nextIdx]}));
                break;
            case 'set-setting':
                 setSettings(s => ({ ...s, [params.key]: params.value }));
                break;
        }
    }, [openApp, settings.wallpaper]);

    useEffect(() => {
        if (settings.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [settings.theme]);


    if (authState === 'booting') {
        return <BootScreen />;
    }

    if (authState === 'login') {
        return <LoginScreen onLogin={handleLogin} />;
    }

    return (
        <main className="h-screen w-screen overflow-hidden bg-cover bg-center transition-all duration-500" style={{ backgroundImage: `url(${settings.wallpaper})`}}>
            <Desktop apps={apps} openApp={openApp} />
            
            {openWindows.map((win, index) => {
                 const AppToRender = win.component;
                 return (
                     <div key={win.id} data-window-id={win.id}>
                         <Window
                            id={win.id}
                            title={win.title}
                            initialPosition={win.position}
                            initialSize={win.size}
                            onClose={() => closeApp(win.id)}
                            onFocus={() => focusWindow(win.id)}
                            zIndex={10 + index}
                         >
                             <AppToRender 
                                onClose={() => closeApp(win.id)} 
                                appId={win.appId} 
                                executeCommand={executeCommand}
                                settings={settings}
                             />
                         </Window>
                     </div>
                 )
            })}

            <Taskbar openWindows={openWindows} apps={apps} onFocus={focusWindow} />
        </main>
    );
};

export default App;
