import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useGameState } from '../hooks/useGameState';

interface SettingsMenuProps {
  onBack: () => void;
}

const SettingsMenu: React.FC<SettingsMenuProps> = ({ onBack }) => {
  const { gameState, updateGameState } = useGameState();

  const toggleSetting = (setting: keyof typeof gameState.settings) => {
    updateGameState({
      settings: {
        ...gameState.settings,
        [setting]: !gameState.settings[setting]
      }
    });
  };

  return (
    <div className={`min-h-screen theme-${gameState.currentTheme} p-4`}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={onBack}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg"
          >
            ← Back
          </Button>
          
          <h1 className="text-3xl font-bold text-white">SETTINGS</h1>
          
          <div className="w-20"></div> {/* Spacer */}
        </div>

        {/* Settings */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Audio</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">Background Music</h3>
                  <p className="text-gray-600 text-sm">Play ambient theme music</p>
                </div>
                <Button
                  onClick={() => toggleSetting('musicEnabled')}
                  className={`w-16 h-8 rounded-full ${
                    gameState.settings.musicEnabled ? 'bg-green-500' : 'bg-gray-400'
                  } relative transition-colors`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-transform ${
                    gameState.settings.musicEnabled ? 'translate-x-8' : 'translate-x-1'
                  }`} />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">Sound Effects</h3>
                  <p className="text-gray-600 text-sm">Play game sound effects</p>
                </div>
                <Button
                  onClick={() => toggleSetting('soundEnabled')}
                  className={`w-16 h-8 rounded-full ${
                    gameState.settings.soundEnabled ? 'bg-green-500' : 'bg-gray-400'
                  } relative transition-colors`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-transform ${
                    gameState.settings.soundEnabled ? 'translate-x-8' : 'translate-x-1'
                  }`} />
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Gameplay</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">Haptic Feedback</h3>
                  <p className="text-gray-600 text-sm">Vibrate on actions (mobile)</p>
                </div>
                <Button
                  onClick={() => toggleSetting('hapticEnabled')}
                  className={`w-16 h-8 rounded-full ${
                    gameState.settings.hapticEnabled ? 'bg-green-500' : 'bg-gray-400'
                  } relative transition-colors`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-transform ${
                    gameState.settings.hapticEnabled ? 'translate-x-8' : 'translate-x-1'
                  }`} />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">Show Ghost Piece</h3>
                  <p className="text-gray-600 text-sm">Show where piece will land</p>
                </div>
                <Button
                  onClick={() => toggleSetting('showGhost')}
                  className={`w-16 h-8 rounded-full ${
                    gameState.settings.showGhost ? 'bg-green-500' : 'bg-gray-400'
                  } relative transition-colors`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-transform ${
                    gameState.settings.showGhost ? 'translate-x-8' : 'translate-x-1'
                  }`} />
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Game Statistics</h2>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{gameState.highScore.toLocaleString()}</div>
                <div className="text-gray-600">High Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{gameState.totalCoins}</div>
                <div className="text-gray-600">Total Coins Earned</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{gameState.versesUnlocked.length}</div>
                <div className="text-gray-600">Verses Unlocked</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">{gameState.gamesPlayed}</div>
                <div className="text-gray-600">Games Played</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SettingsMenu;
