'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { saveGameResult } from '@/lib/progress';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Zap } from 'lucide-react';
import Link from 'next/link';

type Status = 'idle' | 'waiting' | 'ready' | 'finished' | 'early';

export default function ReactionGamePage() {
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<number | null>(null);
  const startTime = useRef<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startWaiting = () => {
    setStatus('waiting');
    setResult(null);
    const delay = Math.floor(Math.random() * 3000) + 2000; // 2 to 5 seconds
    timeoutRef.current = setTimeout(() => {
      setStatus('ready');
      startTime.current = Date.now();
    }, delay);
  };

  const handleAreaClick = () => {
    if (status === 'idle' || status === 'finished') {
      startWaiting();
    } else if (status === 'waiting') {
      // Clicked too early
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setStatus('early');
      setTimeout(() => setStatus('idle'), 2000);
    } else if (status === 'ready') {
      // Valid reaction click
      const endTime = Date.now();
      const reactionTime = endTime - startTime.current;
      setResult(reactionTime);
      setStatus('finished');
      
      saveGameResult({
        gameType: 'Reaction Time',
        score: `${reactionTime}ms`,
        details: `Responded in ${reactionTime} milliseconds`,
      });
    }
  };

  const getAreaColor = () => {
    switch (status) {
      case 'idle':
      case 'finished': return 'bg-blue-500 hover:bg-blue-600';
      case 'waiting': return 'bg-red-500';
      case 'early': return 'bg-orange-500';
      case 'ready': return 'bg-green-500';
      default: return 'bg-blue-500';
    }
  };

  const getAreaText = () => {
    switch (status) {
      case 'idle': return 'Click to start';
      case 'waiting': return 'Wait for green...';
      case 'early': return 'Too early! Wait for the reset...';
      case 'ready': return 'CLICK NOW!';
      case 'finished': return `${result} ms`;
      default: return 'Click area';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-3xl flex flex-col">
        <div className="mb-8 bg-card p-6 rounded-2xl shadow-sm border text-center">
            <Zap className="w-10 h-10 mx-auto text-yellow-500 mb-2" />
            <h1 className="text-3xl font-extrabold text-primary mb-2">Reaction Time Game</h1>
            <p className="text-muted-foreground text-sm">When the red box turns green, click as quickly as you can.</p>
        </div>

        <div 
          onClick={handleAreaClick}
          className={`flex-grow rounded-3xl shadow-xl flex items-center justify-center cursor-pointer transition-colors duration-100 min-h-[400px] text-white select-none ${getAreaColor()}`}
        >
            <div className="text-center">
               <h2 className="text-4xl md:text-6xl font-black mb-4">{getAreaText()}</h2>
               {status === 'finished' && (
                 <p className="text-xl md:text-2xl opacity-90">Click to try again.</p>
               )}
            </div>
        </div>
        
        {status === 'finished' && (
            <div className="mt-8 flex justify-center">
                <Button size="lg" variant="outline" asChild>
                    <Link href="/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
