import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ThemeConfig } from '../types';
import { sound } from '../utils/sound';

interface SnakeGameProps {
  theme: ThemeConfig;
  onClose: () => void;
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type Position = { x: number; y: number };

const GRID_WIDTH = 22;
const GRID_HEIGHT = 11;

const INITIAL_SNAKE: Position[] = [
  { x: 11, y: 5 },
  { x: 11, y: 6 },
  { x: 11, y: 7 },
];
const INITIAL_DIRECTION: Direction = 'UP';

export const SnakeGame: React.FC<SnakeGameProps> = ({ onClose }) => {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Position>({ x: 5, y: 3 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    return parseInt(localStorage.getItem('terminal_snake_highscore') || '0', 10);
  });
  const nextDirectionRef = useRef<Direction>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Position[]): Position => {
    while (true) {
      const newFood = {
        x: Math.floor(Math.random() * GRID_WIDTH),
        y: Math.floor(Math.random() * GRID_HEIGHT),
      };
      const collision = currentSnake.some(
        segment => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!collision) return newFood;
    }
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    sound.playEnter();
  };

  const handleDirectionChange = (newDir: Direction) => {
    const current = nextDirectionRef.current;
    if (
      (newDir === 'UP' && current !== 'DOWN') ||
      (newDir === 'DOWN' && current !== 'UP') ||
      (newDir === 'LEFT' && current !== 'RIGHT') ||
      (newDir === 'RIGHT' && current !== 'LEFT')
    ) {
      nextDirectionRef.current = newDir;
      setDirection(newDir);
      sound.playKeyClick();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'KeyW', 'w', 'W'].includes(e.key)) {
        e.preventDefault();
        handleDirectionChange('UP');
      } else if (['ArrowDown', 'KeyS', 's', 'S'].includes(e.key)) {
        e.preventDefault();
        handleDirectionChange('DOWN');
      } else if (['ArrowLeft', 'KeyA', 'a', 'A'].includes(e.key)) {
        e.preventDefault();
        handleDirectionChange('LEFT');
      } else if (['ArrowRight', 'KeyD', 'd', 'D'].includes(e.key)) {
        e.preventDefault();
        handleDirectionChange('RIGHT');
      } else if (['KeyR', 'r', 'R'].includes(e.key)) {
        e.preventDefault();
        resetGame();
      } else if (['KeyQ', 'q', 'Q', 'Escape'].includes(e.key)) {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (gameOver) return;

    const moveInterval = setInterval(() => {
      setSnake(prevSnake => {
        const head = { ...prevSnake[0] };
        const currentDir = nextDirectionRef.current;

        switch (currentDir) {
          case 'UP':
            head.y -= 1;
            break;
          case 'DOWN':
            head.y += 1;
            break;
          case 'LEFT':
            head.x -= 1;
            break;
          case 'RIGHT':
            head.x += 1;
            break;
        }

        // Wall collision
        if (head.x < 0 || head.x >= GRID_WIDTH || head.y < 0 || head.y >= GRID_HEIGHT) {
          setGameOver(true);
          sound.playError();
          return prevSnake;
        }

        // Self collision
        for (let i = 0; i < prevSnake.length; i++) {
          if (head.x === prevSnake[i].x && head.y === prevSnake[i].y) {
            setGameOver(true);
            sound.playError();
            return prevSnake;
          }
        }

        const newSnake = [head, ...prevSnake];

        // Food collision
        if (head.x === food.x && head.y === food.y) {
          sound.playSuccess();
          const newScore = score + 10;
          setScore(newScore);
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('terminal_snake_highscore', String(newScore));
          }
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 130);

    return () => clearInterval(moveInterval);
  }, [gameOver, food, score, highScore, generateFood]);

  return (
    <div className="font-mono text-xs my-2 max-w-md select-none bg-transparent">
      {/* Minimal Header */}
      <div className="flex items-center justify-between py-1 text-slate-300 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="text-[#34D399] font-bold">&gt; SNAKE</span>
          <span className="text-slate-500">|</span>
          <span>SCORE: <strong className="text-white">{score}</strong></span>
          <span>HI: <strong className="text-slate-400">{highScore}</strong></span>
        </div>
        <div>
          {gameOver ? (
            <span className="text-[#FB7185] font-bold">GAME OVER</span>
          ) : (
            <span className="text-[#34D399]">ATIVO</span>
          )}
        </div>
      </div>

      {/* Squares Board - Completely transparent background */}
      <div className="my-2 py-1 text-center overflow-x-auto">
        <div className="inline-block text-left text-base sm:text-lg font-mono leading-[1.1] tracking-widest">
          {Array.from({ length: GRID_HEIGHT }).map((_, y) => (
            <div key={y} className="whitespace-pre">
              {Array.from({ length: GRID_WIDTH }).map((_, x) => {
                const isHead = snake[0].x === x && snake[0].y === y;
                const isBody = snake.slice(1).some(seg => seg.x === x && seg.y === y);
                const isFood = food.x === x && food.y === y;

                if (isHead) {
                  return (
                    <span key={x} className="text-[#34D399] font-bold">
                      ■
                    </span>
                  );
                }
                if (isBody) {
                  return (
                    <span key={x} className="text-[#10B981]">
                      ■
                    </span>
                  );
                }
                if (isFood) {
                  return (
                    <span key={x} className="text-[#FB7185] font-bold">
                      ■
                    </span>
                  );
                }
                return (
                  <span key={x} className="text-white/[0.08]">
                    ·
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Minimal Controls */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/10">
        <div className="flex items-center gap-3">
          <span>[W/A/S/D] Mover</span>
          <button
            type="button"
            onClick={resetGame}
            className="text-slate-300 hover:text-white underline cursor-pointer"
          >
            [R] Reiniciar
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-[#FB7185] underline cursor-pointer"
          >
            [Q] Fechar
          </button>
        </div>
        {gameOver && (
          <span className="text-[#FB7185] font-semibold">Pressione [R]</span>
        )}
      </div>

      {/* Mobile Controls */}
      <div className="sm:hidden flex flex-col items-center gap-1 mt-3">
        <button
          type="button"
          onClick={() => handleDirectionChange('UP')}
          className="w-10 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-slate-200 active:bg-white/20 text-sm"
        >
          ▲
        </button>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => handleDirectionChange('LEFT')}
            className="w-10 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-slate-200 active:bg-white/20 text-sm"
          >
            ◄
          </button>
          <button
            type="button"
            onClick={() => handleDirectionChange('DOWN')}
            className="w-10 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-slate-200 active:bg-white/20 text-sm"
          >
            ▼
          </button>
          <button
            type="button"
            onClick={() => handleDirectionChange('RIGHT')}
            className="w-10 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-slate-200 active:bg-white/20 text-sm"
          >
            ►
          </button>
        </div>
      </div>
    </div>
  );
};
