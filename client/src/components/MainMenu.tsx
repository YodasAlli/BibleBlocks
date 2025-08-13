import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface MainMenuProps {
  onNavigate: (screen: 'game' | 'themes' | 'powerups' | 'settings') => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
         style={{
           background: 'linear-gradient(to bottom, #60a5fa, #2563eb)',
         }}>
      {/* Floating clouds background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-20 bg-white/20 rounded-full blur-sm animate-pulse"></div>
        <div className="absolute top-32 right-20 w-40 h-24 bg-white/15 rounded-full blur-sm animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-36 h-22 bg-white/25 rounded-full blur-sm animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-10 w-44 h-26 bg-white/20 rounded-full blur-sm animate-pulse delay-500"></div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-yellow-300 mb-2 drop-shadow-2xl tracking-wider"
              style={{ textShadow: '3px 3px 0px #d97706, -1px -1px 0px #d97706, 1px -1px 0px #d97706, -1px 1px 0px #d97706' }}>
            TETRIS
          </h1>
          <h2 className="text-2xl text-white font-bold mb-1 drop-shadow-lg">WITH A TWIST</h2>
          <h3 className="text-xl text-white/90 font-semibold drop-shadow-md">(FAITH EDITION)</h3>
        </div>

        {/* Logo Block with 3D effect */}
        <div className="flex justify-center mb-10">
          <div className="grid grid-cols-2 gap-2 p-2 bg-white/10 rounded-xl backdrop-blur-sm shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg border-2 border-blue-300 transform hover:scale-105 transition-transform">
              FAITH
            </div>
            <div className="w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg border-2 border-red-300 transform hover:scale-105 transition-transform">
              <span className="text-3xl">✝</span>
            </div>
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg border-2 border-green-300 transform hover:scale-105 transition-transform">
              GRACE
            </div>
            <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg border-2 border-red-400 transform hover:scale-105 transition-transform">
              LOVE
            </div>
          </div>
        </div>

        {/* Menu Buttons with enhanced styling */}
        <div className="space-y-5 px-4">
          <Button
            onClick={() => onNavigate('game')}
            className="w-full h-18 text-2xl font-black rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 border-4"
            style={{
              background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)',
              borderColor: '#fcd34d',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.2)'
            }}
          >
            PLAY
          </Button>
          
          <Button
            onClick={() => onNavigate('themes')}
            className="w-full h-18 text-2xl font-black rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 border-4"
            style={{
              background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)',
              borderColor: '#fcd34d',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.2)'
            }}
          >
            THEMES
          </Button>
          
          <Button
            onClick={() => onNavigate('powerups')}
            className="w-full h-18 text-2xl font-black rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 border-4"
            style={{
              background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)',
              borderColor: '#fcd34d',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.2)'
            }}
          >
            POWER-UPS
          </Button>
          
          <Button
            onClick={() => onNavigate('settings')}
            className="w-full h-18 text-2xl font-black rounded-full shadow-2xl transform hover:scale-105 transition-all duration-200 border-4"
            style={{
              background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)',
              borderColor: '#fcd34d',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.2)'
            }}
          >
            SETTINGS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
