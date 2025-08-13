import React, { useState, useEffect } from 'react';
import MainMenu from './components/MainMenu';
import Game from './components/Game';
import ThemesMenu from './components/ThemesMenu';
import PowerUpsMenu from './components/PowerUpsMenu';
import SettingsMenu from './components/SettingsMenu';
import { useGameState } from './hooks/useGameState';
import { loadAudioAssets } from './utils/audio';
import './styles/themes.css';

type Screen = 'menu' | 'game' | 'themes' | 'powerups' | 'settings';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const { gameState, updateGameState } = useGameState();

  useEffect(() => {
    // Load audio assets on app start
    loadAudioAssets();
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'game':
        return <Game onBack={() => setCurrentScreen('menu')} />;
      case 'themes':
        return <ThemesMenu onBack={() => setCurrentScreen('menu')} />;
      case 'powerups':
        return <PowerUpsMenu onBack={() => setCurrentScreen('menu')} />;
      case 'settings':
        return <SettingsMenu onBack={() => setCurrentScreen('menu')} />;
      default:
        return <MainMenu onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className={`min-h-screen w-full theme-${gameState.currentTheme}`}>
      {renderScreen()}
    </div>
  );
}

export default App;
