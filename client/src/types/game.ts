export interface Block {
  color: string;
  word: string;
}

export interface Piece {
  shape: (Block | null)[][];
  x: number;
  y: number;
  color: string;
  word: string;
}

export interface GameBoard {
  grid: (Block | null)[][];
  width: number;
  height: number;
}

export interface GameStats {
  score: number;
  level: number;
  lines: number;
  time: number;
}

export interface PowerUp {
  id: string;
  name: string;
  description: string;
  cost: number;
  effect: () => void;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  requirement: string;
}
