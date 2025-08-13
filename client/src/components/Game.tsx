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
    <div className={`min-h-screen theme-${gameState.currentTheme} p-4 relative`} {...touchHandlers}
         style={{ background: 'linear-gradient(to bottom, #60a5fa, #2563eb)' }}>
      {/* Floating stars background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-16 w-2 h-2 bg-white rounded-full animate-ping"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-white rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-60 left-24 w-2 h-2 bg-white rounded-full animate-ping delay-2000"></div>
        <div className="absolute bottom-32 right-16 w-1 h-1 bg-white rounded-full animate-ping delay-500"></div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-4 relative z-10">
        <Button
          onClick={onBack}
          className="bg-gradient-to-b from-gray-500 to-gray-700 hover:from-gray-600 hover:to-gray-800 text-white px-6 py-3 rounded-full shadow-lg border-2 border-gray-400 font-bold"
        >
          ← Back
        </Button>
        
        <div className="flex items-center space-x-4">
          <Button
            onClick={isPaused ? resume : pause}
            className="bg-gradient-to-b from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-6 py-3 rounded-full shadow-lg border-2 border-blue-400 font-bold"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto relative z-10">
        {/* Game Stats - Left Side */}
        <div className="lg:w-72 space-y-4">
          <div className="rounded-xl p-5 border-4 shadow-2xl"
               style={{
                 background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                 borderColor: '#fcd34d'
               }}>
            <div className="text-sm font-black text-white mb-2 tracking-wide">SCORE</div>
            <div className="text-3xl font-black text-white drop-shadow-lg">{formatNumber(score)}</div>
          </div>

          <div className="rounded-xl p-5 border-4 shadow-2xl"
               style={{
                 background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                 borderColor: '#fcd34d'
               }}>
            <div className="text-sm font-black text-white mb-2 tracking-wide">LEVEL</div>
            <div className="text-3xl font-black text-white drop-shadow-lg">{level}</div>
          </div>

          <div className="rounded-xl p-5 border-4 shadow-2xl"
               style={{
                 background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                 borderColor: '#fcd34d'
               }}>
            <div className="text-sm font-black text-white mb-2 tracking-wide">💰 COINS</div>
            <div className="text-3xl font-black text-white drop-shadow-lg">{gameState.coins}</div>
          </div>
        </div>

        {/* Game Board - Center */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <GameBoard
              board={board}
              currentPiece={currentPiece}
              isPaused={isPaused}
            />
          </div>
        </div>

        {/* Next Piece - Right Side */}
        <div className="lg:w-72">
          <div className="rounded-xl p-5 border-4 shadow-2xl mb-4"
               style={{
                 background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                 borderColor: '#a78bfa'
               }}>
            <div className="text-sm font-black text-white mb-3 tracking-wide">NEXT</div>
            {nextPiece && (
              <div className="bg-black/30 rounded-lg p-3 backdrop-blur-sm">
                <div 
                  className={`w-20 h-20 ${nextPiece.color} rounded-lg flex items-center justify-center text-white font-bold text-sm text-center leading-tight shadow-lg border-2 border-white/20`}
                  style={{ background: 'linear-gradient(135deg, currentColor, rgba(0,0,0,0.2))' }}
                >
                  {nextPiece.word}
                </div>
              </div>
            )}
          </div>

          {/* Power-ups Store */}
          <div className="rounded-xl p-5 border-4 shadow-2xl"
               style={{
                 background: 'linear-gradient(135deg, #d4b896, #b8860b)',
                 borderColor: '#f4d03f'
               }}>
            <div className="text-sm font-black text-white mb-3 tracking-wide">STORE</div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3">
                <div className="text-2xl">⚡</div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-white">Holy Light</div>
                  <div className="text-xs text-white/80">💰 150</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3">
                <div className="text-2xl">⏰</div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-white">Grace Drop</div>
                  <div className="text-xs text-white/80">💰 300</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3">
                <div className="text-2xl">👼</div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-white">Angel Aid</div>
                  <div className="text-xs text-white/80">💰 250</div>
                </div>
              </div>
            </div>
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
