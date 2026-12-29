'use client';

import { useRouter } from 'next/navigation';
import { useState, useCallback } from 'react';
import { speak } from '@/lib/tts';

/**
 * Intuition Game: pick which color you "feel".
 * Nothing is counted, and nothing about the child is kept.
 * CSS-only (no Framer Motion).
 */

const COLORS = [
  { name: 'red', hex: '#F44336' },
  { name: 'blue', hex: '#2196F3' },
  { name: 'green', hex: '#4CAF50' },
  { name: 'yellow', hex: '#FFC107' },
];

const PRIMARY = '#E8610A';

interface GameState {
  targetColor: number;
  lastResult: 'correct' | 'wrong' | null;
  isRevealing: boolean;
}

export default function IntuitionPage() {
  const router = useRouter();
  const [game, setGame] = useState<GameState>({
    targetColor: Math.floor(Math.random() * 4),
    lastResult: null,
    isRevealing: false,
  });

  const pickNewTarget = useCallback(() => {
    setGame((prev) => ({
      ...prev,
      targetColor: Math.floor(Math.random() * 4),
      isRevealing: false,
      lastResult: null,
    }));
  }, []);

  const handleGuess = useCallback(
    (colorIndex: number) => {
      if (game.isRevealing) return;

      const isCorrect = colorIndex === game.targetColor;

      if (navigator.vibrate) {
        navigator.vibrate(isCorrect ? [50, 50, 50] : 100);
      }

      if (isCorrect) {
        speak({ text: 'You got it!' });
      }

      setGame((prev) => ({
        ...prev,
        lastResult: isCorrect ? 'correct' : 'wrong',
        isRevealing: true,
      }));

      setTimeout(pickNewTarget, 1500);
    },
    [game.targetColor, game.isRevealing, pickNewTarget],
  );

  return (
    <div className="min-h-screen flex flex-col pb-24" style={{ backgroundColor: '#ECEFF1' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 relative" style={{ backgroundColor: PRIMARY }}>
        <button
          onClick={() => router.push('/')}
          className="flex items-center gap-0.5 text-white font-medium text-lg"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>Home</span>
        </button>

        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-semibold text-xl">
          Intuition
        </span>

      </div>

      {/* Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        {/* Instructions */}
        <div className={`text-center mb-8 transition-transform ${game.isRevealing ? 'scale-110' : ''}`}>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            {game.isRevealing
              ? game.lastResult === 'correct'
                ? 'You got it!'
                : `It was ${COLORS[game.targetColor].name}`
              : 'Which color do you feel?'}
          </h2>
          <p className="text-gray-500">Trust your intuition!</p>
        </div>

        {/* Color Cards */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
          {COLORS.map((color, index) => (
            <button
              key={color.name}
              onClick={() => handleGuess(index)}
              disabled={game.isRevealing}
              className={`
                aspect-square rounded-3xl shadow-lg relative overflow-hidden
                active:scale-95 transition-all
                ${game.isRevealing && index === game.targetColor ? 'ring-4 ring-white scale-105' : ''}
              `}
              style={{ backgroundColor: color.hex }}
            >
              {game.isRevealing && game.lastResult === 'wrong' && index !== game.targetColor && (
                <div className="absolute inset-0 bg-black/30 rounded-3xl" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
