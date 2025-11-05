
import React from 'react';
import type { AppProps } from '../types';

const Browser: React.FC<AppProps> = ({ onClose }) => {
  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-2 bg-gray-200 flex items-center">
        <div className="flex space-x-1">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-grow ml-4 bg-white rounded-full px-4 py-1 text-gray-700 text-sm">
          https://www.google.com/webhp?igu=1
        </div>
      </div>
       <div className="flex-grow flex items-center justify-center text-black text-center p-4">
        <div>
            <h2 className="text-2xl font-bold mb-2">Browser App</h2>
            <p className="text-gray-600">
                Due to modern web security policies (X-Frame-Options), embedding external websites is often restricted. 
                This browser simulation is for demonstration purposes.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Browser;
