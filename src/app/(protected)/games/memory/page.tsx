'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { saveGameResult } from '@/lib/progress';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { RotateCcw } from 'lucide-react';
import Link from 'next/link';

const EMOJIS = ['🚀', '🛸', '🛰️', '🪐', '🌟', '☄️', '🌌', '🌕'];

export default function MemoryGamePage() {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Initialize game
  const initializeGame = () => {
    const shuffled = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTime(0);
    setIsPlaying(true);
    setIsFinished(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  // Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && !isFinished) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, isFinished]);

  // Handle card click
  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index) || !isPlaying) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  // Check completion
  useEffect(() => {
    if (matched.length === EMOJIS.length * 2 && isPlaying) {
      setIsFinished(true);
      setIsPlaying(false);
      // Save result
      saveGameResult({
        gameType: 'Memory Game',
        score: `Time: ${time}s, Moves: ${moves}`,
        details: `Completed in ${moves} moves and ${time} seconds`,
      });
    }
  }, [matched, time, moves, isPlaying]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-4xl">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-center bg-card p-6 rounded-2xl shadow-sm border">
          <div>
            <h1 className="text-3xl font-extrabold text-primary mb-2">Memory Game</h1>
            <p className="text-muted-foreground text-sm">Match all pairs to test your visual recall.</p>
          </div>
          <div className="flex items-center gap-6 mt-4 md:mt-0 font-mono text-lg">
            <div className="text-center">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground">Time</span>
              <span className="font-bold">{time}s</span>
            </div>
            <div className="text-center">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground">Moves</span>
              <span className="font-bold">{moves}</span>
            </div>
            <Button onClick={initializeGame} variant="outline" size="icon" className="rounded-full">
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {isFinished ? (
          <Card className="text-center p-12 bg-primary/5 border-primary/20">
            <CardContent>
              <div className="text-6xl mb-4">🏆</div>
              <h2 className="text-4xl font-extrabold mb-4">Level Complete!</h2>
              <p className="text-xl mb-8">You matched all cards in {moves} moves and {time} seconds.</p>
              <div className="flex justify-center gap-4">
                <Button size="lg" onClick={initializeGame}>Play Again</Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/dashboard">Back to Dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {cards.map((emoji, idx) => {
              const isFlipped = flipped.includes(idx) || matched.includes(idx);
              const isMatched = matched.includes(idx);
              return (
                <div
                  key={idx}
                  onClick={() => handleCardClick(idx)}
                  className={`aspect-square relative cursor-pointer group rounded-xl md:rounded-2xl transition-all duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
                >
                  {/* Front facing back */}
                  <div className="absolute inset-0 bg-primary/10 hover:bg-primary/20 border-2 border-primary/20 rounded-xl md:rounded-2xl transition-colors [backface-visibility:hidden]">
                  </div>
                  {/* Back facing front (Revealed) */}
                  <div className={`absolute inset-0 flex items-center justify-center text-4xl sm:text-5xl md:text-6xl rounded-xl md:rounded-2xl shadow-lg [transform:rotateY(180deg)] [backface-visibility:hidden] ${isMatched ? 'bg-green-500/20 border-2 border-green-500' : 'bg-card border-2 border-border'}`}>
                    {emoji}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
