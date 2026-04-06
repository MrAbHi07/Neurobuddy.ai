import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Sparkles className="h-4 w-4" />
          <span className="uppercase tracking-widest">AI-POWERED LEARNING FOR EVERY MIND</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
          Unlock Every <br className="hidden md:block" /> Student’s Potential
        </h1>
        
        <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          Gamified cognitive assessments, AI-powered tutoring, and personalized learning — designed for students with Autism, ADHD, and Dyslexia.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
          <Button asChild size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 w-full sm:w-auto cursor-pointer">
            <Link href="/dashboard">
              Start Your Journey
            </Link>
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground font-medium animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-700">
          Free to use · No credit card required · Built for accessibility
        </p>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full max-w-4xl h-96 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary rounded-full blur-[120px]" />
      </div>
    </section>
  );
}
