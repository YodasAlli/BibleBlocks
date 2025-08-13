import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useGameState } from '../hooks/useGameState';

interface PowerUpsMenuProps {
  onBack: () => void;
}

const powerUpData = [
  {
    id: 'holyLight',
    name: 'Holy Light',
    icon: '⚡',
    description: 'Clear any chosen row instantly',
    cost: 150
  },
  {
    id: 'graceDrop',
    name: 'Grace Drop',
    icon: '⏰',
    description: 'Slow time for several seconds',
    cost: 300
  },
  {
    id: 'angelAid',
    name: 'Angel Aid',
    icon: '👼',
    description: 'Auto-align next piece perfectly',
    cost: 250
  }
];

const PowerUpsMenu: React.FC<PowerUpsMenuProps> = ({ onBack }) => {
  const { gameState, updateGameState } = useGameState();

  const buyPowerUp = (powerUpId: string, cost: number) => {
    if (gameState.coins >= cost) {
      updateGameState({
        coins: gameState.coins - cost,
        powerUps: {
          ...gameState.powerUps,
          [powerUpId]: gameState.powerUps[powerUpId as keyof typeof gameState.powerUps] + 1
        }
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
          
          <h1 className="text-3xl font-bold text-white">POWER-UPS</h1>
          
          <div className="bg-yellow-500 px-4 py-2 rounded-lg">
            <span className="text-white font-bold">💰 {gameState.coins}</span>
          </div>
        </div>

        {/* Current Power-ups */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Your Power-ups</h2>
          <div className="grid grid-cols-3 gap-4">
            <Card className="p-4 text-center">
              <div className="text-2xl mb-2">⚡</div>
              <div className="font-bold">Holy Light</div>
              <div className="text-gray-600">Owned: {gameState.powerUps.holyLight}</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl mb-2">⏰</div>
              <div className="font-bold">Grace Drop</div>
              <div className="text-gray-600">Owned: {gameState.powerUps.graceDrop}</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl mb-2">👼</div>
              <div className="font-bold">Angel Aid</div>
              <div className="text-gray-600">Owned: {gameState.powerUps.angelAid}</div>
            </Card>
          </div>
        </div>

        {/* Store */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">STORE</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {powerUpData.map((powerUp) => {
              const canAfford = gameState.coins >= powerUp.cost;

              return (
                <Card key={powerUp.id} className="p-6">
                  <div className="text-center">
                    <div className="text-4xl mb-4">{powerUp.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{powerUp.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{powerUp.description}</p>
                    
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-yellow-600">💰 {powerUp.cost}</span>
                    </div>
                    
                    <Button
                      onClick={() => buyPowerUp(powerUp.id, powerUp.cost)}
                      disabled={!canAfford}
                      className={`w-full ${
                        canAfford
                          ? 'bg-yellow-500 hover:bg-yellow-600'
                          : 'bg-gray-400 cursor-not-allowed'
                      } text-white font-bold py-2 px-4 rounded`}
                    >
                      {canAfford ? 'BUY' : 'NOT ENOUGH COINS'}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PowerUpsMenu;
