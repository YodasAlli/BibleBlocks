import React, { useRef, useEffect } from 'react';

interface GameBoardProps {
  board: any[][];
  currentPiece: any;
  isPaused: boolean;
}

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const CELL_SIZE = 30;

const GameBoard: React.FC<GameBoardProps> = ({ board, currentPiece, isPaused }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#404040';
    ctx.lineWidth = 1;
    for (let x = 0; x <= BOARD_WIDTH; x++) {
      ctx.beginPath();
      ctx.moveTo(x * CELL_SIZE, 0);
      ctx.lineTo(x * CELL_SIZE, BOARD_HEIGHT * CELL_SIZE);
      ctx.stroke();
    }
    for (let y = 0; y <= BOARD_HEIGHT; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * CELL_SIZE);
      ctx.lineTo(BOARD_WIDTH * CELL_SIZE, y * CELL_SIZE);
      ctx.stroke();
    }

    // Draw placed blocks
    for (let y = 0; y < BOARD_HEIGHT; y++) {
      for (let x = 0; x < BOARD_WIDTH; x++) {
        const cell = board[y]?.[x];
        if (cell) {
          drawBlock(ctx, x, y, cell.color, cell.word);
        }
      }
    }

    // Draw current piece
    if (currentPiece && !isPaused) {
      currentPiece.shape.forEach((row: any[], dy: number) => {
        row.forEach((cell: any, dx: number) => {
          if (cell) {
            const x = currentPiece.x + dx;
            const y = currentPiece.y + dy;
            if (x >= 0 && x < BOARD_WIDTH && y >= 0 && y < BOARD_HEIGHT) {
              drawBlock(ctx, x, y, currentPiece.color, currentPiece.word, 0.8);
            }
          }
        });
      });
    }

    // Draw pause overlay
    if (isPaused) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = 'white';
      ctx.font = 'bold 24px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2);
    }
  }, [board, currentPiece, isPaused]);

  const drawBlock = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string, word: string, alpha = 1) => {
    const pixelX = x * CELL_SIZE;
    const pixelY = y * CELL_SIZE;

    // Create gradient for 3D effect
    const gradient = ctx.createLinearGradient(pixelX, pixelY, pixelX + CELL_SIZE, pixelY + CELL_SIZE);
    const baseColor = getColorValue(color);
    gradient.addColorStop(0, lightenColor(baseColor, 20));
    gradient.addColorStop(1, darkenColor(baseColor, 20));

    // Draw block background with gradient
    ctx.globalAlpha = alpha;
    ctx.fillStyle = gradient;
    ctx.fillRect(pixelX + 2, pixelY + 2, CELL_SIZE - 4, CELL_SIZE - 4);

    // Draw highlight on top and left
    ctx.fillStyle = lightenColor(baseColor, 40);
    ctx.fillRect(pixelX + 1, pixelY + 1, CELL_SIZE - 2, 2); // top
    ctx.fillRect(pixelX + 1, pixelY + 1, 2, CELL_SIZE - 2); // left

    // Draw shadow on bottom and right
    ctx.fillStyle = darkenColor(baseColor, 40);
    ctx.fillRect(pixelX + 1, pixelY + CELL_SIZE - 3, CELL_SIZE - 2, 2); // bottom
    ctx.fillRect(pixelX + CELL_SIZE - 3, pixelY + 1, 2, CELL_SIZE - 2); // right

    // Draw main border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.strokeRect(pixelX + 1.5, pixelY + 1.5, CELL_SIZE - 3, CELL_SIZE - 3);

    // Draw word text with shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.font = 'bold 7px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Split long words
    const words = word.length > 8 ? [word.slice(0, 4), word.slice(4)] : [word];
    words.forEach((w, i) => {
      // Text shadow
      ctx.fillText(
        w, 
        pixelX + CELL_SIZE / 2 + 1, 
        pixelY + CELL_SIZE / 2 + 1 + (words.length > 1 ? (i - 0.5) * 6 : 0)
      );
    });

    // Draw actual text
    ctx.fillStyle = 'white';
    words.forEach((w, i) => {
      ctx.fillText(
        w, 
        pixelX + CELL_SIZE / 2, 
        pixelY + CELL_SIZE / 2 + (words.length > 1 ? (i - 0.5) * 6 : 0)
      );
    });

    ctx.globalAlpha = 1;
  };

  const lightenColor = (color: string, percent: number): string => {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  };

  const darkenColor = (color: string, percent: number): string => {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R > 255 ? 255 : R < 0 ? 0 : R) * 0x10000 +
      (G > 255 ? 255 : G < 0 ? 0 : G) * 0x100 +
      (B > 255 ? 255 : B < 0 ? 0 : B)).toString(16).slice(1);
  };

  const getColorValue = (color: string): string => {
    const colorMap: { [key: string]: string } = {
      'bg-red-500': '#ef4444',
      'bg-blue-500': '#3b82f6',
      'bg-green-500': '#22c55e',
      'bg-yellow-500': '#eab308',
      'bg-purple-500': '#a855f7',
      'bg-pink-500': '#ec4899',
      'bg-orange-500': '#f97316',
      'bg-teal-500': '#14b8a6',
      'bg-indigo-500': '#6366f1',
      'bg-cyan-500': '#06b6d4'
    };
    return colorMap[color] || '#6b7280';
  };

  return (
    <div className="relative">
      <div className="p-2 rounded-2xl shadow-2xl border-4"
           style={{
             background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
             borderColor: '#fcd34d'
           }}>
        <canvas
          ref={canvasRef}
          width={BOARD_WIDTH * CELL_SIZE}
          height={BOARD_HEIGHT * CELL_SIZE}
          className="rounded-xl shadow-inner"
          style={{ backgroundColor: '#1f2937' }}
        />
      </div>
    </div>
  );
};

export default GameBoard;
