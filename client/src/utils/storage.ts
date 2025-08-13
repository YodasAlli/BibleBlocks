import { GameState } from '../hooks/useGameState';

const STORAGE_KEY = 'faith_tetris_game_state';

export const saveGameState = (state: GameState): void => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (error) {
    console.warn('Failed to save game state:', error);
  }
};

export const loadGameState = (): GameState | null => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return null;
    }
    return JSON.parse(serializedState);
  } catch (error) {
    console.warn('Failed to load game state:', error);
    return null;
  }
};

export const clearGameState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('Failed to clear game state:', error);
  }
};

export const exportGameState = (): string => {
  const state = loadGameState();
  return state ? JSON.stringify(state, null, 2) : '';
};

export const importGameState = (stateString: string): boolean => {
  try {
    const state = JSON.parse(stateString);
    saveGameState(state);
    return true;
  } catch (error) {
    console.warn('Failed to import game state:', error);
    return false;
  }
};
