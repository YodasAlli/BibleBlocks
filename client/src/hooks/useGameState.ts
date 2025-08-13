import { useState, useEffect } from 'react';
import { loadGameState, saveGameState } from '../utils/storage';

export interface GameState {
  coins: number;
  totalCoins: number;
  highScore: number;
  lastScore: number;
  currentTheme: string;
  ownedThemes: string[];
  powerUps: {
    holyLight: number;
    graceDrop: number;
    angelAid: number;
  };
  versesUnlocked: string[];
  gamesPlayed: number;
  settings: {
    musicEnabled: boolean;
    soundEnabled: boolean;
    hapticEnabled: boolean;
    showGhost: boolean;
  };
}

const initialState: GameState = {
  coins: 100,
  totalCoins: 0,
  highScore: 0,
  lastScore: 0,
  currentTheme: 'heaven',
  ownedThemes: ['heaven'],
  powerUps: {
    holyLight: 0,
    graceDrop: 0,
    angelAid: 0
  },
  versesUnlocked: [],
  gamesPlayed: 0,
  settings: {
    musicEnabled: true,
    soundEnabled: true,
    hapticEnabled: true,
    showGhost: true
  }
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialState);

  useEffect(() => {
    // Load saved state on component mount
    const savedState = loadGameState();
    if (savedState) {
      setGameState({ ...initialState, ...savedState });
    }
  }, []);

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prevState => {
      const newState = { ...prevState, ...updates };
      saveGameState(newState);
      return newState;
    });
  };

  return { gameState, updateGameState };
};
