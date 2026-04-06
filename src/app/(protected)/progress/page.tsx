'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getGameHistory, GameResult } from '@/lib/progress';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { BarChart3, Clock, Trophy, MoveRight } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

export default function ProgressPage() {
  const [history, setHistory] = useState<GameResult[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setHistory(getGameHistory().reverse());
    setMounted(true);
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
                <h1 className="text-4xl font-extrabold text-primary mb-2 flex items-center gap-3">
                    <BarChart3 className="w-8 h-8 text-orange-500" />
                    Your Progress
                </h1>
                <p className="text-muted-foreground text-lg">Track your cognitive training journey and statistics over time.</p>
            </div>
            
            <div className="flex bg-card p-4 rounded-xl shadow-sm border gap-6">
                <div>
                    <span className="block text-xs uppercase text-muted-foreground font-semibold">Total Sessions</span>
                    <span className="text-2xl font-bold">{history.length}</span>
                </div>
                {/* Could add more stats here */}
            </div>
        </div>

        {history.length === 0 ? (
          <Card className="bg-muted/20 border-dashed border-2 py-20">
            <CardContent className="flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <Trophy className="text-muted-foreground w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No activity yet</h3>
              <p className="text-muted-foreground max-w-sm mb-8">You haven't completed any cognitive tasks yet. Start a game to see your progress here!</p>
              <Button size="lg" asChild>
                  <Link href="/games">Browse Games</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {history.map((record) => (
               <Card key={record.id} className="hover:shadow-md transition-shadow">
                 <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6">
                        <div className="mb-4 md:mb-0">
                            <div className="flex items-center gap-3 mb-1">
                                <h3 className="font-bold text-xl">{record.gameType}</h3>
                                <span className="flex items-center text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {formatDistanceToNow(new Date(record.date), { addSuffix: true })}
                                </span>
                            </div>
                            <p className="text-muted-foreground text-sm">{record.details}</p>
                        </div>
                        
                        <div className="flex items-center gap-6">
                            <div className="text-right">
                                <span className="block text-xs text-muted-foreground uppercase font-semibold">Score</span>
                                <span className="font-bold text-2xl text-primary">{record.score}</span>
                            </div>
                        </div>
                    </div>
                 </CardContent>
               </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
