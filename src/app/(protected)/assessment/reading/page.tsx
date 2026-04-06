'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { saveGameResult } from '@/lib/progress';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { BookOpen } from 'lucide-react';
import Link from 'next/link';

type Question = {
  question: string;
  options: string[];
  answer: number;
};

const ASSESSMENT_TEXT = `The human brain exhibits a remarkable property known as neuroplasticity—the ability to reorganize itself by forming new neural connections throughout life. This mechanism allows the neurons (nerve cells) in the brain to compensate for injury and disease and to adjust their activities in response to new situations or to changes in their environment. Brain reorganization takes place by mechanisms such as "axonal sprouting" in which undamaged axons grow new nerve endings to reconnect neurons whose links were injured or severed. Undamaged axons can also sprout nerve endings and connect with other undamaged nerve cells, forming new neural pathways to accomplish a needed function.`;

const QUESTIONS: Question[] = [
  {
    question: "What is neuroplasticity?",
    options: [
      "A disease affecting nerve cells",
      "The ability of the brain to reorganize itself",
      "The severing of neural connections",
      "The study of plastic materials in medicine"
    ],
    answer: 1
  },
  {
    question: "Which mechanism involves undamaged axons growing new nerve endings?",
    options: [
      "Neural compensation",
      "Axonal sprouting",
      "Environmental adjusting",
      "Cellular division"
    ],
    answer: 1
  },
  {
    question: "According to the text, why does the brain form new neural connections?",
    options: [
      "To compensate for injury and environmental changes",
      "Only to recover from severe diseases",
      "Because of natural aging processes",
      "To decrease the brain's overall mass"
    ],
    answer: 0
  }
];

export default function ReadingAssessmentPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQ = QUESTIONS[currentIdx];

  const handleNext = () => {
    if (selectedOption === currentQ.answer) {
      setScore(s => s + 1);
    }
    
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(idx => idx + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      const finalScore = score + (selectedOption === currentQ.answer ? 1 : 0);
      saveGameResult({
        gameType: 'Reading Assessment',
        score: `${finalScore}/${QUESTIONS.length}`,
        details: `Reading comprehension score: ${finalScore}/${QUESTIONS.length}`,
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-4xl">
        <div className="mb-8 bg-card p-6 rounded-2xl shadow-sm border text-center">
            <BookOpen className="w-10 h-10 mx-auto text-emerald-500 mb-2" />
            <h1 className="text-3xl font-extrabold text-primary mb-2">Reading Assessment</h1>
            <p className="text-muted-foreground text-sm">Read the passage and answer the questions that follow.</p>
        </div>

        {isFinished ? (
          <Card className="text-center p-12 bg-primary/5 border-primary/20">
            <CardContent>
              <div className="text-6xl mb-4">📚</div>
              <h2 className="text-4xl font-extrabold mb-4">Assessment Complete!</h2>
              <p className="text-xl mb-8">Your reading comprehension score: <span className="font-bold text-primary">{score} / {QUESTIONS.length}</span></p>
              <div className="flex justify-center gap-4">
                <Button size="lg" variant="outline" asChild>
                  <Link href="/dashboard">Back to Dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-muted/10 shadow-sm">
                <CardContent className="p-6">
                    <h3 className="font-bold mb-4 border-b pb-2">Passage</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                        {ASSESSMENT_TEXT}
                    </p>
                </CardContent>
            </Card>

            <Card className="shadow-sm flex flex-col">
                <CardContent className="p-6 flex-grow flex flex-col">
                    <div className="text-sm font-medium text-muted-foreground mb-4">
                        Question {currentIdx + 1} of {QUESTIONS.length}
                    </div>
                    
                    <h3 className="text-lg font-bold mb-6">{currentQ.question}</h3>
                    
                    <div className="space-y-3 flex-grow">
                        {currentQ.options.map((opt, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedOption(idx)}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${selectedOption === idx ? 'border-primary bg-primary/10 font-medium' : 'border-border hover:border-primary/40 bg-card hover:bg-muted/30'}`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 flex justify-end">
                        <Button onClick={handleNext} disabled={selectedOption === null} size="lg">
                            {currentIdx === QUESTIONS.length - 1 ? "Finish Assessment" : "Next Question"}
                        </Button>
                    </div>
                </CardContent>
            </Card>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
