import React, { useState, useCallback } from 'react';
import GameBoard from './GameBoard';
import GameOver from './GameOver';
import VerseModal from './VerseModal';
import { Button } from './ui/button';
import { useGameLogic } from '../hooks/useGameLogic';
import { useGameState } from '../hooks/useGameState';
import { useTouchControls } from '../hooks/useTouchControls';
import { formatNumber } from '../utils/tetris';

interface GameProps {
  onBack: () => void;
}

const Game: React.FC<GameProps> = ({ onBack }) => {
  const { gameState, updateGameState } = useGameState();
  const [showVerseModal, setShowVerseModal] = useState(false);
  const [completedVerse, setCompletedVerse] = useState<any>(null);

  const onVerseComplete = useCallback((verse: any) => {
    setCompletedVerse(verse);
    setShowVerseModal(true);
    // Award coins for verse completion
    updateGameState({ coins: gameState.coins + 50 });
  }, [gameState.coins, updateGameState]);

  const {
    board,
    currentPiece,
    nextPiece,
    score,
    level,
    lines,
    isGameOver,
    isPaused,
    restart,
    pause,
    resume
  } = useGameLogic(onVerseComplete);

  const { touchHandlers } = useTouchControls();

  const handleRestart = () => {
    restart();
    updateGameState({ lastScore: score });
    if (score > gameState.highScore) {
      updateGameState({ highScore: score });
    }
  };

  if (isGameOver) {
    return (
      <GameOver
        score={score}
        highScore={gameState.highScore}
        coinsEarned={Math.floor(score / 100)}
        onRestart={handleRestart}
        onMainMenu={onBack}
      />
    );
  }

  return (
    <div className={`min-h-screen theme-${gameState.currentTheme} p-4`} {...touchHandlers}>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <Button
          onClick={onBack}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
        >
          ← Back
        </Button>
        
        <div className="flex items-center space-x-4">
          <Button
            onClick={isPaused ? resume : pause}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 max-w-6xl mx-auto">
        {/* Game Stats - Left Side */}
        <div className="lg:w-64 space-y-4">
          <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-300">
            <div className="text-sm font-bold text-gray-700 mb-1">SCORE</div>
            <div className="text-2xl font-bold text-gray-900">{formatNumber(score)}</div>
          </div>

          <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-300">
            <div className="text-sm font-bold text-gray-700 mb-1">LEVEL</div>
            <div className="text-2xl font-bold text-gray-900">{level}</div>
          </div>

          <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-300">
            <div className="text-sm font-bold text-gray-700 mb-1">LINES</div>
            <div className="text-2xl font-bold text-gray-900">{lines}</div>
          </div>

          <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-300">
            <div className="text-sm font-bold text-gray-700 mb-1">💰 COINS</div>
            <div className="text-2xl font-bold text-gray-900">{gameState.coins}</div>
          </div>
        </div>

        {/* Game Board - Center */}
        <div className="flex-1 flex justify-center">
          <GameBoard
            board={board}
            currentPiece={currentPiece}
            isPaused={isPaused}
          />
        </div>

        {/* Next Piece - Right Side */}
        <div className="lg:w-64">
          <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-300">
            <div className="text-sm font-bold text-gray-700 mb-2">NEXT</div>
            {nextPiece && (
              <div className="bg-gray-800 rounded p-2">
                <div 
                  className={`w-16 h-16 ${nextPiece.color} rounded flex items-center justify-center text-white font-bold text-xs text-center leading-tight`}
                >
                  {nextPiece.word}
                </div>
              </div>
            )}
          </div>

          {/* Power-ups */}
          <div className="mt-4 space-y-2">
            {gameState.powerUps.holyLight > 0 && (
              <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                ⚡ Holy Light ({gameState.powerUps.holyLight})
              </Button>
            )}
            {gameState.powerUps.graceDrop > 0 && (
              <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                ⏰ Grace Drop ({gameState.powerUps.graceDrop})
              </Button>
            )}
            {gameState.powerUps.angelAid > 0 && (
              <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                👼 Angel Aid ({gameState.powerUps.angelAid})
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Verse Modal */}
      {showVerseModal && completedVerse && (
        <VerseModal
          verse={completedVerse}
          onClose={() => setShowVerseModal(false)}
        />
      )}
    </div>
  );
};

export default Game;
