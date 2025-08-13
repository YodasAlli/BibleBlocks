import { useState, useEffect, useCallback, useRef } from 'react';
import { createPiece, rotatePiece, canPlacePiece, placePiece, clearLines, getGhostPosition } from '../utils/tetris';
import { playGameSound, stopAllSounds } from '../utils/audio';
import { biblicalWords } from '../data/words';
import { verses } from '../data/verses';

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const INITIAL_DROP_TIME = 1000;

export const useGameLogic = (onVerseComplete: (verse: any) => void) => {
  const [board, setBoard] = useState<any[][]>(() => 
    Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null))
  );
  const [currentPiece, setCurrentPiece] = useState<any>(null);
  const [nextPiece, setNextPiece] = useState<any>(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dropTime, setDropTime] = useState(INITIAL_DROP_TIME);
  
  const dropTimeRef = useRef(dropTime);
  const gameIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize game
  useEffect(() => {
    restart();
  }, []);

  // Game loop
  useEffect(() => {
    if (!isGameOver && !isPaused) {
      gameIntervalRef.current = setInterval(() => {
        moveDown();
      }, dropTime);
    } else {
      if (gameIntervalRef.current) {
        clearInterval(gameIntervalRef.current);
        gameIntervalRef.current = null;
      }
    }

    return () => {
      if (gameIntervalRef.current) {
        clearInterval(gameIntervalRef.current);
      }
    };
  }, [dropTime, isGameOver, isPaused]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isGameOver || isPaused) return;

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          moveLeft();
          break;
        case 'ArrowRight':
          e.preventDefault();
          moveRight();
          break;
        case 'ArrowDown':
          e.preventDefault();
          moveDown();
          break;
        case 'ArrowUp':
        case ' ':
          e.preventDefault();
          rotate();
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          isPaused ? resume() : pause();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPiece, board, isGameOver, isPaused]);

  const createRandomPiece = useCallback(() => {
    const word = biblicalWords[Math.floor(Math.random() * biblicalWords.length)];
    return createPiece(word);
  }, []);

  const restart = useCallback(() => {
    const newBoard = Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null));
    const newPiece = createRandomPiece();
    const newNextPiece = createRandomPiece();
    
    setBoard(newBoard);
    setCurrentPiece(newPiece);
    setNextPiece(newNextPiece);
    setScore(0);
    setLevel(1);
    setLines(0);
    setIsGameOver(false);
    setIsPaused(false);
    setDropTime(INITIAL_DROP_TIME);
    dropTimeRef.current = INITIAL_DROP_TIME;
  }, [createRandomPiece]);

  const pause = useCallback(() => {
    setIsPaused(true);
  }, []);

  const resume = useCallback(() => {
    setIsPaused(false);
  }, []);

  const moveLeft = useCallback(() => {
    if (!currentPiece) return;
    
    const newPiece = { ...currentPiece, x: currentPiece.x - 1 };
    if (canPlacePiece(board, newPiece)) {
      setCurrentPiece(newPiece);
      playGameSound('move');
    }
  }, [currentPiece, board]);

  const moveRight = useCallback(() => {
    if (!currentPiece) return;
    
    const newPiece = { ...currentPiece, x: currentPiece.x + 1 };
    if (canPlacePiece(board, newPiece)) {
      setCurrentPiece(newPiece);
      playGameSound('move');
    }
  }, [currentPiece, board]);

  const rotate = useCallback(() => {
    if (!currentPiece) return;
    
    const rotatedPiece = rotatePiece(currentPiece);
    if (canPlacePiece(board, rotatedPiece)) {
      setCurrentPiece(rotatedPiece);
      playGameSound('rotate');
    }
  }, [currentPiece, board]);

  const moveDown = useCallback(() => {
    if (!currentPiece) return;
    
    const newPiece = { ...currentPiece, y: currentPiece.y + 1 };
    
    if (canPlacePiece(board, newPiece)) {
      setCurrentPiece(newPiece);
    } else {
      // Place piece and check for lines
      const newBoard = placePiece(board, currentPiece);
      const { board: clearedBoard, linesCleared, clearedWords } = clearLines(newBoard);
      
      // Check for verse completions
      if (clearedWords.length > 0) {
        checkVerseCompletion(clearedWords);
      }
      
      // Update score and level
      if (linesCleared > 0) {
        const lineScore = linesCleared * 100 * level;
        const comboBonus = linesCleared > 1 ? (linesCleared - 1) * 50 : 0;
        setScore(prev => prev + lineScore + comboBonus);
        setLines(prev => prev + linesCleared);
        
        // Level up every 10 lines
        const newLevel = Math.floor((lines + linesCleared) / 10) + 1;
        if (newLevel > level) {
          setLevel(newLevel);
          setDropTime(Math.max(100, INITIAL_DROP_TIME - (newLevel - 1) * 100));
        }
        
        playGameSound('lineClear');
      }
      
      setBoard(clearedBoard);
      
      // Spawn next piece
      const nextPieceToSpawn = nextPiece;
      const newNextPiece = createRandomPiece();
      
      if (canPlacePiece(clearedBoard, nextPieceToSpawn)) {
        setCurrentPiece(nextPieceToSpawn);
        setNextPiece(newNextPiece);
      } else {
        // Game over
        setIsGameOver(true);
        playGameSound('gameOver');
      }
      
      playGameSound('drop');
    }
  }, [currentPiece, board, nextPiece, level, lines, createRandomPiece]);

  const checkVerseCompletion = useCallback((clearedWords: string[]) => {
    const wordSet = new Set(clearedWords.map(w => w.toLowerCase()));
    
    for (const verse of verses) {
      const requiredWords = verse.keywords.map(k => k.toLowerCase());
      const hasAllKeywords = requiredWords.every(keyword => wordSet.has(keyword));
      
      if (hasAllKeywords) {
        onVerseComplete(verse);
        playGameSound('verse');
        break; // Only trigger one verse per clear
      }
    }
  }, [onVerseComplete]);

  return {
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
    resume,
    moveLeft,
    moveRight,
    rotate,
    moveDown
  };
};
