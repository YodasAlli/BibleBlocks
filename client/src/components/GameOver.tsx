import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface GameOverProps {
  score: number;
  highScore: number;
  coinsEarned: number;
  onRestart: () => void;
  onMainMenu: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ 
  score, 
  highScore, 
  coinsEarned, 
  onRestart, 
  onMainMenu 
}) => {
  const isNewHighScore = score >= highScore;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-400 to-red-600 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">GAME OVER</h1>
        
        {isNewHighScore && (
          <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4 mb-4">
            <div className="text-2xl">🎉</div>
            <div className="text-lg font-bold text-yellow-800">NEW HIGH SCORE!</div>
          </div>
        )}
        
        <div className="space-y-4 mb-8">
          <div>
            <div className="text-gray-600 text-sm">FINAL SCORE</div>
            <div className="text-3xl font-bold text-gray-900">{score.toLocaleString()}</div>
          </div>
          
          <div>
            <div className="text-gray-600 text-sm">HIGH SCORE</div>
            <div className="text-xl font-bold text-gray-700">{highScore.toLocaleString()}</div>
          </div>
          
          <div>
            <div className="text-gray-600 text-sm">COINS EARNED</div>
            <div className="text-xl font-bold text-yellow-600">💰 {coinsEarned}</div>
          </div>
        </div>
        
        <div className="space-y-3">
          <Button
            onClick={onRestart}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg"
          >
            PLAY AGAIN
          </Button>
          
          <Button
            onClick={onMainMenu}
            className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg"
          >
            MAIN MENU
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default GameOver;
