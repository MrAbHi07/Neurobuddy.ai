'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getGameHistory, GameResult, GameType } from '@/lib/progress';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Compass, Medal, Target, Brain, Zap, Layers, BookOpen, ChevronRight, Activity } from 'lucide-react';
import Link from 'next/link';

const TASK_META = {
  'Memory Game': { icon: Brain, href: '/games/memory', description: 'Match pairs of cards to test visual recall.', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  'Reaction Time': { icon: Zap, href: '/games/reaction', description: 'Tap as soon as colors shift to boost attention.', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  'Pattern Recognition': { icon: Layers, href: '/games/pattern', description: 'Predict sequential items for fluid flexibility.', color: 'text-purple-500', bg: 'bg-purple-500/10' },
  'Reading Assessment': { icon: BookOpen, href: '/assessment/reading', description: 'Evaluate comprehension and retention structures.', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
};

export default function LearningPathPage() {
  const [history, setHistory] = useState<GameResult[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setHistory(getGameHistory());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Level Logic
  const totalGames = history.length;
  let level = 'Beginner';
  let nextThreshold = 3;
  let prevThreshold = 0;

  if (totalGames >= 9) {
    level = 'Advanced';
    nextThreshold = 20;
    prevThreshold = 9;
  } else if (totalGames >= 3) {
    level = 'Intermediate';
    nextThreshold = 9;
    prevThreshold = 3;
  }

  const progressPct = Math.min(100, Math.max(0, ((totalGames - prevThreshold) / (nextThreshold - prevThreshold)) * 100));

  // Analytics
  const counts = {
    'Memory Game': 0,
    'Reaction Time': 0,
    'Pattern Recognition': 0,
    'Reading Assessment': 0,
  };
  
  let averageReactionTime = 0;
  let reactionCount = 0;

  history.forEach(h => {
    if (counts[h.gameType as keyof typeof counts] !== undefined) {
      counts[h.gameType as keyof typeof counts]++;
    }
    
    // Attempting to extract reaction time integer if available
    if (h.gameType === 'Reaction Time' && typeof h.score === 'string' && h.score.includes('ms')) {
        const ms = parseInt(h.score.replace('ms', ''));
        if (!isNaN(ms)) {
            averageReactionTime += ms;
            reactionCount++;
        }
    }
  });

  if (reactionCount > 0) {
      averageReactionTime = Math.round(averageReactionTime / reactionCount);
  }

  // Recommendation Logic: Pick the two least played games across all history to ensure balanced training
  const sortedTasks = Object.keys(counts).sort((a, b) => counts[a as keyof typeof counts] - counts[b as keyof typeof counts]);
  const recommended1 = sortedTasks[0] as GameType;
  const recommended2 = sortedTasks[1] as GameType;

  // Dynamic Next Steps based on actual stats
  const nextStepsTexts = [
    `Focus on your weakest area: You haven't trained '${recommended1}' much recently. Play 2 sessions today to balance your cognitive map!`,
    `Great job accumulating ${totalGames} total sessions. Your next milestone is ${nextThreshold} sessions to unlock the next level tier.`
  ];
  
  if (counts['Reaction Time'] > 0 && averageReactionTime > 400) {
      nextStepsTexts.push(`Your average reaction time is ${averageReactionTime}ms. Try doing Reaction Time warmup drills to bring it down closer to 300ms!`);
  } else if (counts['Reaction Time'] > 0) {
      nextStepsTexts.push(`Fantastic reflexes! Your average reaction time of ${averageReactionTime}ms is excellent.`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-6xl">
        <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-primary mb-3 flex items-center gap-3">
                <Compass className="w-10 h-10 text-indigo-500" />
                Learning Path
            </h1>
            <p className="text-muted-foreground text-xl">Your personalized learning journey based on cognitive performance.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Level & Progress */}
            <div className="lg:col-span-1 space-y-6">
                <Card className="border-2 shadow-sm relative overflow-hidden bg-primary/5">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <Medal className="w-40 h-40" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardDescription className="uppercase tracking-wider font-semibold text-xs text-primary">Current Rank</CardDescription>
                        <CardTitle className="text-4xl font-black text-primary mt-1">{level}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-8">Keep training consistently to unlock deeper cognitive insights and harder parameters.</p>
                        
                        <div className="mb-3 flex justify-between text-sm font-semibold">
                            <span className="text-muted-foreground">Progress towards Level Up</span>
                            <span className="text-primary">{totalGames} / {nextThreshold} XP</span>
                        </div>
                        <div className="h-4 w-full bg-muted rounded-full overflow-hidden border border-border/50">
                            <div className="h-full bg-primary transition-all duration-1000 ease-out rounded-full" style={{ width: `${progressPct}%` }} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader className="bg-muted/30 border-b">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Activity className="w-5 h-5 text-emerald-500" />
                            Statistical Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-6">
                        <div className="flex justify-between items-center pb-3 border-b border-border/50">
                            <span className="text-muted-foreground text-sm font-medium">Total Sessions</span>
                            <span className="font-bold text-lg">{totalGames}</span>
                        </div>
                        <div className="flex justify-between items-center pb-3 border-b border-border/50">
                            <span className="text-muted-foreground text-sm font-medium">Preferred Game</span>
                            <span className="font-semibold text-sm bg-primary/10 text-primary px-3 py-1 rounded-lg">
                                {totalGames > 0 ? sortedTasks[3] : 'N/A'}
                            </span>
                        </div>
                        <div className="flex justify-between items-center pt-1">
                            <span className="text-muted-foreground text-sm font-medium">Avg Reaction Time</span>
                            <span className="font-bold text-sm text-yellow-600 dark:text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-lg">
                                {reactionCount > 0 ? `${averageReactionTime}ms` : '--'}
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Right Column: Next Steps & Recommended */}
            <div className="lg:col-span-2 space-y-10">
                <section>
                    <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
                        <Target className="w-7 h-7 text-rose-500" />
                        AI-Generated Next Steps
                    </h2>
                    <div className="grid gap-3">
                        {nextStepsTexts.map((text, idx) => (
                            <div key={idx} className="p-5 rounded-2xl bg-card border-2 border-muted hover:border-primary/20 transition-colors flex items-start gap-4 shadow-sm">
                                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                                    {idx + 1}
                                </div>
                                <p className="text-foreground leading-relaxed font-medium">{text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <Compass className="w-7 h-7 text-indigo-500" />
                        Recommended Tasks
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {[recommended1, recommended2].map((taskName, idx) => {
                            if (!taskName) return null;
                            const meta = TASK_META[taskName];
                            const difficulty = level === 'Advanced' ? 'Hard' : level === 'Intermediate' ? 'Medium' : 'Easy';
                            
                            return (
                                <Card key={idx} className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-2 border-muted flex flex-col h-full bg-card">
                                    <CardHeader className="pb-4 flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 rounded-xl ${meta.bg}`}>
                                                <meta.icon className={`w-6 h-6 ${meta.color}`} />
                                            </div>
                                            <span className="text-[11px] uppercase font-bold tracking-widest px-3 py-1.5 bg-muted rounded-md text-muted-foreground border">
                                                {difficulty}
                                            </span>
                                        </div>
                                        <CardTitle className="text-xl mb-1">{taskName}</CardTitle>
                                        <CardDescription className="text-base text-muted-foreground leading-relaxed">{meta.description}</CardDescription>
                                    </CardHeader>
                                    <div className="p-5 pt-0 mt-auto">
                                        <Button className="w-full group/btn rounded-xl py-6 bg-primary/5 hover:bg-primary/10 text-primary border-primary/20 border-2" variant="ghost" asChild>
                                            <Link href={meta.href}>
                                                <span className="font-bold text-base">Start Core Task</span>
                                                <ChevronRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                            </Link>
                                        </Button>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </section>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
