import React from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Zap, Layers, BookOpen, ChevronRight, Terminal } from 'lucide-react';
import Link from 'next/link';

export default function GamesPage() {
  const games = [
    {
      title: "Memory Game",
      description: "Match pairs of cards to test working memory, focus, and visual recall.",
      icon: Brain,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "hover:border-blue-500/50",
      href: "/games/memory"
    },
    {
      title: "Reaction Time",
      description: "Tap or respond as soon as a visual signal appears to measure attention and response speed.",
      icon: Zap,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
      border: "hover:border-yellow-500/50",
      href: "/games/reaction"
    },
    {
      title: "Pattern Recognition",
      description: "Observe sequences and predict the next item to train pattern detection and cognitive flexibility.",
      icon: Layers,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      border: "hover:border-purple-500/50",
      href: "/games/pattern"
    },
    {
      title: "Reading Assessment",
      description: "Read short text and answer questions to assess reading ability and comprehension (assessment-focused, not a game).",
      icon: BookOpen,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "hover:border-emerald-500/50",
      href: "/assessment/reading"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-left mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-primary">
              Cognitive Training Suite
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              Challenge yourself with our curated selection of cognitive tasks designed to measure and improve different aspects of your brain's performance.
            </p>
          </div>

          {/* Game Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {games.map((game, index) => (
              <Card key={index} className={`group border-2 transition-all duration-300 hover:shadow-xl cursor-pointer ${game.border}`}>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className={`p-3 rounded-2xl ${game.bg} transition-transform group-hover:scale-110`}>
                    <game.icon className={`w-8 h-8 ${game.color}`} />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{game.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-6 text-muted-foreground">
                    {game.description}
                  </CardDescription>
                  <Button variant="ghost" className="group/btn w-full justify-between hover:bg-muted/50 rounded-xl" asChild>
                    <Link href={game.href}>
                      <span className="font-semibold">Start Task</span>
                      <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Prompt Section */}
          <Card className="bg-muted/30 border-dashed border-2 overflow-hidden shadow-none">
            <CardHeader className="bg-muted/50 border-b border-dashed flex flex-row items-center gap-3 py-3">
              <Terminal className="w-5 h-5 text-muted-foreground" />
              <CardTitle className="text-base font-semibold">Agent AI Instruction Reference</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-muted-foreground font-mono text-sm leading-relaxed whitespace-pre-wrap">
                {`"Scan the NeuroBuddy AI dashboard and treat it as a cognitive training suite. There are four main tasks:

Memory Game: match card pairs to measure memory and concentration.

Reaction Time: respond quickly to visual signals to measure attention and speed.

Pattern Recognition: identify sequences and predict the next pattern to measure pattern detection and flexible thinking.

Reading Assessment: assess reading and comprehension skills (not a game, but an evaluation task).

When interacting with a user, clearly explain which task they are doing, what skill it trains, and how to play. Give short, motivating feedback after each round based on score, accuracy, and speed, and suggest the next suitable task depending on whether they want to improve memory, attention, pattern skills, or reading"`}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
