
import React from 'react';
import { AppDefinition } from '../types';
import Icon from './Icon';

interface DesktopProps {
  apps: AppDefinition[];
  openApp: (appId: string) => void;
}

const Desktop: React.FC<DesktopProps> = ({ apps, openApp }) => {
  return (
    <div className="absolute top-0 left-0 w-full h-full p-4">
      <div className="grid grid-cols-12 grid-rows-6 gap-2">
        {apps.map((app) => (
          <Icon
            key={app.id}
            label={app.name}
            icon={app.icon}
            onDoubleClick={() => openApp(app.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Desktop;
