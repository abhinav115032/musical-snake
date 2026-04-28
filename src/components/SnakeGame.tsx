import React, { useState, useEffect, useCallback } from 'react';
import { useInterval } from '../hooks/useInterval';

const GRID_SIZE = 20;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // Ensure food doesn't spawn on the snake
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

const initialSnake = [
  { x: 10, y: 15 },
  { x: 10, y: 16 },
  { x: 10, y: 17 }
];

interface SnakeGameProps {
  onScoreUpdate: (score: number) => void;
  isActive: boolean;
}

export default function SnakeGame({ onScoreUpdate, isActive }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(initialSnake);
  const [food, setFood] = useState<Point>({ x: 10, y: 5 });
  const [dir, setDir] = useState<Point>({ x: 0, y: -1 }); // Moving up initially
  const [nextDir, setNextDir] = useState<Point>({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);

  const resetGame = () => {
    setSnake(initialSnake);
    setDir({ x: 0, y: -1 });
    setNextDir({ x: 0, y: -1 });
    setFood(generateFood(initialSnake));
    setGameOver(false);
    setScore(0);
    setStarted(false);
    onScoreUpdate(0);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isActive) return;
    
    // Prevent default scrolling for arrow keys
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "w", "a", "s", "d"].includes(e.key)) {
      e.preventDefault();
    }

    if (gameOver && e.key === 'Enter') {
      resetGame();
      return;
    }

    if (!started && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(e.key)) {
      setStarted(true);
    }

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
        if (dir.y === 0) setNextDir({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
        if (dir.y === 0) setNextDir({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
        if (dir.x === 0) setNextDir({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
        if (dir.x === 0) setNextDir({ x: 1, y: 0 });
        break;
    }
  }, [dir, gameOver, started, isActive]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const gameLoop = () => {
    if (gameOver || !started || !isActive) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { x: head.x + nextDir.x, y: head.y + nextDir.y };

      // Check walls collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];
      setDir(nextDir);

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreUpdate(newScore);
        setFood(generateFood(newSnake));
        // Don't pop to grow
      } else {
        newSnake.pop(); // Remove tail
      }

      return newSnake;
    });
  };

  useInterval(gameLoop, !gameOver && started && isActive ? 100 : null);

  return (
    <div className="w-[400px] h-[400px] sm:w-[512px] sm:h-[512px] bg-[#0a0a0a] border-2 border-[#333] relative shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden flex items-center justify-center p-0 box-border aspect-square">
      {/* Internal Grid Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(0deg, #111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)', backgroundSize: '5% 5%' }}></div>
      <div className="absolute top-4 left-4 text-[10px] text-white/20 font-mono tracking-widest uppercase pointer-events-none">Sector: Alpha-9</div>
      
      {/* Grid container */}
      <div className="w-full h-full grid relative" style={{ 
        gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
        gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        gap: '0px'
      }}>
        {/* Draw Snake */}
        {snake.map((segment, i) => {
          const isHead = i === 0;
          return (
             <div 
              key={`snake-${i}`}
              className={`absolute w-full h-full ${isHead ? 'bg-lime-200 border-2 border-white/40 z-20 shadow-[0_0_15px_rgba(163,230,71,0.8)]' : 'bg-lime-400 border border-black/20 z-10'}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1
              }}
            />
          );
        })}
        
        {/* Draw Food */}
        <div 
          className="absolute w-full h-full bg-rose-500 rounded-full shadow-[0_0_20px_rgba(244,63,94,1)] animate-pulse z-10"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
            margin: '20%'
          }}
        />
      </div>

      {/* Overlays */}
      {!started && !gameOver && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-30">
          <p className="font-mono text-cyan-400 animate-pulse uppercase tracking-widest text-sm mb-2 shadow-[0_0_10px_rgba(6,182,212,0.8)]">System Ready</p>
          <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">Initialization Pending</p>
        </div>
      )}

      {gameOver && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center z-30">
          <h2 className="text-4xl font-bold tracking-widest text-rose-500 mb-4 drop-shadow-[0_0_20px_rgba(244,63,94,0.5)]">CRITICAL FAILURE</h2>
          <p className="font-mono text-gray-400 mb-6 text-sm uppercase tracking-widest">FINAL SCORE: {score}</p>
          <button 
            onClick={resetGame}
            className="px-6 py-2 bg-transparent border border-cyan-500 font-mono text-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all uppercase tracking-widest text-xs"
          >
            Reboot System
          </button>
        </div>
      )}
    </div>
  );
}
