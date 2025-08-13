import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useGameState } from '../hooks/useGameState';
import { themes } from '../data/themes';

interface ThemesMenuProps {
  onBack: () => void;
}

const ThemesMenu: React.FC<ThemesMenuProps> = ({ onBack }) => {
  const { gameState, updateGameState } = useGameState();

  const selectTheme = (themeId: string, cost: number) => {
    if (gameState.ownedThemes.includes(themeId) || cost === 0) {
      updateGameState({ currentTheme: themeId });
    } else if (gameState.coins >= cost) {
      updateGameState({ 
        coins: gameState.coins - cost,
        ownedThemes: [...gameState.ownedThemes, themeId],
        currentTheme: themeId
      });
    }
  };

  return (
    <div className={`min-h-screen theme-${gameState.currentTheme} p-4`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={onBack}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg"
          >
            ← Back
          </Button>
          
          <h1 className="text-3xl font-bold text-white">THEMES</h1>
          
          <div className="bg-yellow-500 px-4 py-2 rounded-lg">
            <span className="text-white font-bold">💰 {gameState.coins}</span>
          </div>
        </div>

        {/* Themes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((theme) => {
            const isOwned = gameState.ownedThemes.includes(theme.id) || theme.cost === 0;
            const isSelected = gameState.currentTheme === theme.id;
            const canAfford = gameState.coins >= theme.cost;

            return (
              <Card key={theme.id} className="overflow-hidden">
                <div className={`h-32 ${theme.backgroundClass} relative`}>
                  {/* Theme preview */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-4xl">{theme.icon}</div>
                  </div>
                  
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                      ACTIVE
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{theme.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{theme.description}</p>
                  
                  <Button
                    onClick={() => selectTheme(theme.id, theme.cost)}
                    disabled={!isOwned && !canAfford}
                    className={`w-full ${
                      isSelected 
                        ? 'bg-green-500 hover:bg-green-600' 
                        : isOwned 
                          ? 'bg-blue-500 hover:bg-blue-600'
                          : canAfford
                            ? 'bg-yellow-500 hover:bg-yellow-600'
                            : 'bg-gray-400 cursor-not-allowed'
                    } text-white font-bold py-2 px-4 rounded`}
                  >
                    {isSelected 
                      ? 'SELECTED' 
                      : isOwned 
                        ? 'SELECT'
                        : `BUY - 💰 ${theme.cost}`
                    }
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ThemesMenu;
