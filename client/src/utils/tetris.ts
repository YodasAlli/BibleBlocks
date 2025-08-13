import { biblicalWords, getWordColor } from '../data/words';

export interface Piece {
  shape: (boolean | null)[][];
  x: number;
  y: number;
  color: string;
  word: string;
}

export interface Block {
  color: string;
  word: string;
}

// Tetromino shapes
const SHAPES = [
  // I-piece
  [
    [true, true, true, true]
  ],
  // O-piece
  [
    [true, true],
    [true, true]
  ],
  // T-piece
  [
    [false, true, false],
    [true, true, true]
  ],
  // S-piece
  [
    [false, true, true],
    [true, true, false]
  ],
  // Z-piece
  [
    [true, true, false],
    [false, true, true]
  ],
  // J-piece
  [
    [true, false, false],
    [true, true, true]
  ],
  // L-piece
  [
    [false, false, true],
    [true, true, true]
  ]
];

export const createPiece = (word: string): Piece => {
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  const color = getWordColor(word);
  
  return {
    shape,
    x: Math.floor(10 / 2) - Math.floor(shape[0].length / 2),
    y: 0,
    color,
    word
  };
};

export const rotatePiece = (piece: Piece): Piece => {
  const rotated = piece.shape[0].map((_, index) =>
    piece.shape.map(row => row[index]).reverse()
  );
  
  return {
    ...piece,
    shape: rotated
  };
};

export const canPlacePiece = (board: (Block | null)[][], piece: Piece): boolean => {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const newX = piece.x + x;
        const newY = piece.y + y;
        
        // Check boundaries
        if (newX < 0 || newX >= 10 || newY >= 20) {
          return false;
        }
        
        // Check collision with existing blocks
        if (newY >= 0 && board[newY][newX]) {
          return false;
        }
      }
    }
  }
  return true;
};

export const placePiece = (board: (Block | null)[][], piece: Piece): (Block | null)[][] => {
  const newBoard = board.map(row => [...row]);
  
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const newX = piece.x + x;
        const newY = piece.y + y;
        
        if (newY >= 0 && newY < 20 && newX >= 0 && newX < 10) {
          newBoard[newY][newX] = {
            color: piece.color,
            word: piece.word
          };
        }
      }
    }
  }
  
  return newBoard;
};

export const clearLines = (board: (Block | null)[][]): {
  board: (Block | null)[][];
  linesCleared: number;
  clearedWords: string[];
} => {
  const clearedWords: string[] = [];
  const newBoard: (Block | null)[][] = [];
  let linesCleared = 0;
  
  for (let y = 0; y < board.length; y++) {
    const row = board[y];
    const isFullLine = row.every(cell => cell !== null);
    
    if (isFullLine) {
      linesCleared++;
      // Collect words from cleared line
      row.forEach(cell => {
        if (cell) {
          clearedWords.push(cell.word);
        }
      });
    } else {
      newBoard.push(row);
    }
  }
  
  // Add empty rows at the top
  while (newBoard.length < 20) {
    newBoard.unshift(Array(10).fill(null));
  }
  
  return { board: newBoard, linesCleared, clearedWords };
};

export const getGhostPosition = (board: (Block | null)[][], piece: Piece): Piece => {
  let ghostPiece = { ...piece };
  
  while (canPlacePiece(board, { ...ghostPiece, y: ghostPiece.y + 1 })) {
    ghostPiece.y++;
  }
  
  return ghostPiece;
};

export const formatNumber = (num: number): string => {
  return num.toLocaleString();
};

export const calculateScore = (linesCleared: number, level: number, comboCount: number = 0): number => {
  const baseScore = [0, 40, 100, 300, 1200][linesCleared] || 0;
  const levelMultiplier = level;
  const comboBonus = comboCount * 50;
  
  return baseScore * levelMultiplier + comboBonus;
};
