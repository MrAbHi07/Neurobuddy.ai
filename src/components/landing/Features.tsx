import React from 'react';
import { FeatureCard } from './FeatureCard';
import { Brain, Cpu, BarChart3, Map } from 'lucide-react';

export function Features() {
  const features = [
    {
      title: "Cognitive Games",
      description: "Fun, interactive games that assess memory, attention, and pattern recognition.",
      icon: Brain,
    },
    {
      title: "AI Tutor",
      description: "Patient AI companion that explains concepts in simple, step-by-step language.",
      icon: Cpu,
    },
    {
      title: "Progress Tracking",
      description: "Visual analytics showing strengths, areas for improvement, and learning trends.",
      icon: BarChart3,
    },
    {
      title: "Personalized Paths",
      description: "Adaptive learning recommendations based on individual cognitive profiles.",
      icon: Map,
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}