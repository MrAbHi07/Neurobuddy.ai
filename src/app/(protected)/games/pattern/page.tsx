'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { saveGameResult } from '@/lib/progress';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Layers } from 'lucide-react';
import Link from 'next/link';

type Question = {
  sequence: string[];
  options: string[];
  answer: string;
};

const QUESTIONS: Question[] = [
  {
    sequence: ['▲', '■', '●', '▲', '■'],
    options: ['▲', '■', '●', '♦'],
    answer: '●'
  },
  {
    sequence: ['2', '4', '8', '16'],
    options: ['24', '32', '64', '18'],
    answer: '32'
  },
  {
    sequence: ['A', 'C', 'E', 'G'],
    options: ['H', 'I', 'J', 'K'],
    answer: 'I'
  }
];

export default function PatternGamePage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const currentQ = QUESTIONS[currentIdx];

  const handleOptionClick = (option: string) => {
    if (feedback !== null) return; // Prevent multiple clicks

    const isCorrect = option === currentQ.answer;
    if (isCorrect) setScore(s => s + 1);
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      setFeedback(null);
      if (currentIdx < QUESTIONS.length - 1) {
        setCurrentIdx(idx => idx + 1);
      } else {
        setIsFinished(true);
        saveGameResult({
          gameType: 'Pattern Recognition',
          score: `${score + (isCorrect ? 1 : 0)}/${QUESTIONS.length}`,
          details: `Answered ${score + (isCorrect ? 1 : 0)} out of ${QUESTIONS.length} correctly.`,
        });
      }
    }, 1000);
  };

  const restart = () => {
    setCurrentIdx(0);
    setScore(0);
    setIsFinished(false);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-3xl">
        <div className="mb-8 bg-card p-6 rounded-2xl shadow-sm border text-center">
            <Layers className="w-10 h-10 mx-auto text-purple-500 mb-2" />
            <h1 className="text-3xl font-extrabold text-primary mb-2">Pattern Recognition</h1>
            <p className="text-muted-foreground text-sm">Observe the sequence and predict the next item.</p>
        </div>

        {isFinished ? (
          <Card className="text-center p-12 bg-primary/5 border-primary/20">
            <CardContent>
              <div className="text-6xl mb-4">🧩</div>
              <h2 className="text-4xl font-extrabold mb-4">Assessment Complete!</h2>
              <p className="text-xl mb-8">Your score: <span className="font-bold text-primary">{score} / {QUESTIONS.length}</span></p>
              <div className="flex justify-center gap-4">
                <Button size="lg" onClick={restart}>Try Again</Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/dashboard">Back to Dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-card shadow-sm">
            <CardContent className="pt-6">
                <div className="flex justify-between text-sm font-medium text-muted-foreground mb-8">
                     <span>Question {currentIdx + 1} of {QUESTIONS.length}</span>
                     <span>Current Score: {score}</span>
                </div>

                <div className="flex items-center justify-center gap-4 mb-12 flex-wrap">
                    {currentQ.sequence.map((item, idx) => (
                        <div key={idx} className="w-16 h-16 md:w-20 md:h-20 bg-muted rounded-xl flex items-center justify-center text-3xl font-bold border">
                            {item}
                        </div>
                    ))}
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-xl flex items-center justify-center text-3xl font-bold border-2 border-dashed border-primary text-primary">
                        ?
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {currentQ.options.map((opt, idx) => {
                        let btnClass = "h-16 text-xl rounded-xl transition-all ";
                        if (feedback && opt === currentQ.answer) {
                            btnClass += "bg-green-500 text-white hover:bg-green-600";
                        } else if (feedback === 'incorrect') {
                            btnClass += "opacity-50 pointer-events-none";
                        }
                        
                        return (
                            <Button 
                                key={idx} 
                                variant={feedback ? "outline" : "default"}
                                className={btnClass}
                                onClick={() => handleOptionClick(opt)}
                                disabled={feedback !== null}
                            >
                                {opt}
                            </Button>
                        )
                    })}
                </div>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  );
}
