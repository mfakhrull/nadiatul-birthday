'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

interface HeartCatchingGameProps {
  onWin: () => void;
  onBack: () => void;
}

interface Heart {
  id: number;
  x: number;
  y: number;
  speed: number;
}

interface Player {
  x: number;
  y: number;
}

export default function HeartCatchingGame({ onWin, onBack }: HeartCatchingGameProps) {
  const [player, setPlayer] = useState<Player>({ x: 50, y: 80 });
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [score, setScore] = useState(0);
  const [gameRunning, setGameRunning] = useState(true);

  const GAME_WIDTH = 100; // percentage
  const GAME_HEIGHT = 100; // percentage
  const PLAYER_SIZE = 8; // percentage
  const HEART_SIZE = 4; // percentage
  const TARGET_SCORE = 20;

  // Add new hearts
  useEffect(() => {
    if (!gameRunning) return;

    const interval = setInterval(() => {
      setHearts(prev => [...prev, {
        id: Date.now() + Math.random(),
        x: Math.random() * (GAME_WIDTH - HEART_SIZE),
        y: -HEART_SIZE,
        speed: Math.random() * 2 + 1
      }]);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameRunning]);

  // Move hearts and check collisions
  useEffect(() => {
    if (!gameRunning) return;

    const gameLoop = setInterval(() => {
      setHearts(prev => {
        const newHearts: Heart[] = [];
        let scoreIncrease = 0;

        prev.forEach(heart => {
          const newY = heart.y + heart.speed;
          
          // Check collision with player
          if (
            heart.x < player.x + PLAYER_SIZE &&
            heart.x + HEART_SIZE > player.x &&
            newY < player.y + PLAYER_SIZE &&
            newY + HEART_SIZE > player.y
          ) {
            scoreIncrease++;
          } else if (newY < GAME_HEIGHT) {
            newHearts.push({ ...heart, y: newY });
          }
        });

        if (scoreIncrease > 0) {
          setScore(prevScore => {
            const newScore = prevScore + scoreIncrease;
            if (newScore >= TARGET_SCORE) {
              setGameRunning(false);
              setTimeout(() => onWin(), 1000);
            }
            return newScore;
          });
        }

        return newHearts;
      });
    }, 50);

    return () => clearInterval(gameLoop);
  }, [gameRunning, player.x, player.y, onWin]);

  // Player movement
  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (!gameRunning) return;

    setPlayer(prev => {
      let newX = prev.x;
      let newY = prev.y;

      switch (e.key.toLowerCase()) {
        case 'arrowleft':
        case 'a':
          newX = Math.max(0, prev.x - 3);
          break;
        case 'arrowright':
        case 'd':
          newX = Math.min(GAME_WIDTH - PLAYER_SIZE, prev.x + 3);
          break;
        case 'arrowup':
        case 'w':
          newY = Math.max(0, prev.y - 3);
          break;
        case 'arrowdown':
        case 's':
          newY = Math.min(GAME_HEIGHT - PLAYER_SIZE, prev.y + 3);
          break;
      }

      return { x: newX, y: newY };
    });
  }, [gameRunning]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const restartGame = () => {
    setPlayer({ x: 50, y: 80 });
    setHearts([]);
    setScore(0);
    setGameRunning(true);
  };

  // Mobile controls - movement functions
  const movePlayer = useCallback((direction: 'left' | 'right' | 'up' | 'down') => {
    if (!gameRunning) return;

    setPlayer(prev => {
      let newX = prev.x;
      let newY = prev.y;

      switch (direction) {
        case 'left':
          newX = Math.max(0, prev.x - 5);
          break;
        case 'right':
          newX = Math.min(GAME_WIDTH - PLAYER_SIZE, prev.x + 5);
          break;
        case 'up':
          newY = Math.max(0, prev.y - 5);
          break;
        case 'down':
          newY = Math.min(GAME_HEIGHT - PLAYER_SIZE, prev.y + 5);
          break;
      }

      return { x: newX, y: newY };
    });
  }, [gameRunning]);

  return (
    <div className="min-h-screen p-4 relative overflow-hidden">
      {/* Retro UI Header */}
      <div className="flex justify-between items-center mb-6 relative z-10">
        <button 
          onClick={onBack}
          className="retro-button-secondary retro-button-small"
        >
          ← HOME
        </button>
        
        <div className="retro-score">
          HEARTS: {score}/{TARGET_SCORE}
        </div>

        <button 
          onClick={restartGame}
          className="retro-button-secondary retro-button-small"
        >
          RESTART
        </button>
      </div>

      {/* Retro Game Screen */}
      <div className="relative w-full max-w-4xl mx-auto retro-screen animate-screen-flicker" 
           style={{ height: '70vh', minHeight: '400px' }}>
        
        {/* Mobile Controls - Left and Right arrows inside game screen */}
        <div className="absolute inset-y-0 left-4 flex items-center md:hidden z-20">
          <button
            onTouchStart={() => movePlayer('left')}
            onMouseDown={() => movePlayer('left')}
            className="retro-button-secondary p-3 opacity-30 hover:opacity-60 active:opacity-80 transition-opacity"
            style={{ minWidth: '50px', minHeight: '50px' }}
          >
            <Image 
              src="/left-arrow-pixel-art.svg"
              alt="Left"
              width={24}
              height={24}
              style={{ imageRendering: 'pixelated' }}
            />
          </button>
        </div>
        
        <div className="absolute inset-y-0 right-4 flex items-center md:hidden z-20">
          <button
            onTouchStart={() => movePlayer('right')}
            onMouseDown={() => movePlayer('right')}
            className="retro-button-secondary p-3 opacity-30 hover:opacity-60 active:opacity-80 transition-opacity"
            style={{ minWidth: '50px', minHeight: '50px' }}
          >
            <Image 
              src="/right-arrow-pixel-art.svg"
              alt="Right"
              width={24}
              height={24}
              style={{ imageRendering: 'pixelated' }}
            />
          </button>
        </div>

        {/* Player Character */}
        <div 
          className="absolute transition-all duration-100 ease-out pixel-character"
          style={{ 
            left: `${player.x}%`, 
            top: `${player.y}%`,
            width: `${PLAYER_SIZE}%`,
            height: `${PLAYER_SIZE}%`
          }}
        >
          <div className="animate-pixel-bounce flex justify-center">
            <Image 
              src="/star-pixel-art.svg"
              alt="Player star"
              width={64}
              height={64}
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </div>

        {/* Falling Hearts */}
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute retro-icon"
            style={{ 
              left: `${heart.x}%`, 
              top: `${heart.y}%`,
              width: `${HEART_SIZE}%`,
              height: `${HEART_SIZE}%`
            }}
          >
            <Image 
              src="/arcade-heart-red-pixel-art.svg"
              alt="Heart"
              width={48}
              height={48}
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        ))}

        {/* Win Screen */}
        {!gameRunning && score >= TARGET_SCORE && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-400 to-pink-400 bg-opacity-90">
            <div className="retro-popup text-center p-8 animate-pixel-bounce">
              <div className="mb-4 flex justify-center">
                <Image 
                  src="/winner-cup-with-confeti-pixel-art.svg"
                  alt="Winner trophy"
                  width={96}
                  height={96}
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
              <div className="retro-title text-2xl mb-2">LEVEL COMPLETE!</div>
              <div className="retro-text text-sm">Loading special message...</div>
            </div>
          </div>
        )}

        {/* Retro Screen Elements */}
        <div className="absolute bottom-4 left-4 retro-small opacity-50">
          SCORE: {score}
        </div>
        <div className="absolute bottom-4 right-4 retro-small opacity-50">
          TARGET: {TARGET_SCORE}
        </div>
      </div>

      {/* Retro Instructions */}
      <div className="text-center mt-6 relative z-10">
        <div className="retro-popup max-w-2xl mx-auto p-4">
          <p className="retro-text text-sm mb-2 flex items-center justify-center gap-2">
            <Image 
              src="/controller-pixel-art.svg"
              alt="Controller"
              width={40}
              height={40}
              style={{ imageRendering: 'pixelated' }}
            />
            Use ARROW KEYS or WASD to move your star!
          </p>
          <p className="retro-small opacity-70 flex items-center justify-center gap-2">
            Catch all the hearts to unlock something special...
            <Image 
              src="/pixel-cute-little-3-hearts.svg"
              alt="Hearts"
              width={48}
              height={24}
              style={{ imageRendering: 'pixelated' }}
            />
          </p>
        </div>
      </div>
    </div>
  );
}