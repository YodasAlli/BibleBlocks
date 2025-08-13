import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface MainMenuProps {
  onNavigate: (screen: 'game' | 'themes' | 'powerups' | 'settings') => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-400 to-blue-600 p-4">
      <div className="w-full max-w-md">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-yellow-300 mb-2 drop-shadow-lg">
            TETRIS
          </h1>
          <h2 className="text-xl text-white mb-1">WITH A TWIST</h2>
          <h3 className="text-lg text-white/80">(FAITH EDITION)</h3>
        </div>

        {/* Logo Block */}
        <div className="flex justify-center mb-8">
          <div className="grid grid-cols-2 gap-1">
            <div className="w-16 h-16 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-sm">
              FAITH
            </div>
            <div className="w-16 h-16 bg-red-500 rounded flex items-center justify-center text-white font-bold text-sm">
              <span className="text-2xl">✝</span>
            </div>
            <div className="w-16 h-16 bg-green-500 rounded flex items-center justify-center text-white font-bold text-sm">
              GRACE
            </div>
            <div className="w-16 h-16 bg-red-600 rounded flex items-center justify-center text-white font-bold text-sm">
              LOVE
            </div>
          </div>
        </div>

        {/* Menu Buttons */}
        <div className="space-y-4">
          <Button
            onClick={() => onNavigate('game')}
            className="w-full h-16 text-xl font-bold bg-yellow-500 hover:bg-yellow-600 text-white rounded-full border-4 border-yellow-300 shadow-lg"
          >
            PLAY
          </Button>
          
          <Button
            onClick={() => onNavigate('themes')}
            className="w-full h-16 text-xl font-bold bg-yellow-500 hover:bg-yellow-600 text-white rounded-full border-4 border-yellow-300 shadow-lg"
          >
            THEMES
          </Button>
          
          <Button
            onClick={() => onNavigate('powerups')}
            className="w-full h-16 text-xl font-bold bg-yellow-500 hover:bg-yellow-600 text-white rounded-full border-4 border-yellow-300 shadow-lg"
          >
            POWER-UPS
          </Button>
          
          <Button
            onClick={() => onNavigate('settings')}
            className="w-full h-16 text-xl font-bold bg-yellow-500 hover:bg-yellow-600 text-white rounded-full border-4 border-yellow-300 shadow-lg"
          >
            SETTINGS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
