import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Cpu, Map, BarChart3, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const tools = [
    {
      title: "Cognitive Games",
      description: "Play memory and attention games.",
      icon: Brain,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      href: "/games",
    },
    {
      title: "AI Tutor",
      description: "Get complex concepts explained simply.",
      icon: Cpu,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      href: "/tutor",
    },
    {
      title: "Learning Path",
      description: "View your personalized curriculum.",
      icon: Map,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      href: "/learning-path",
    },
    {
      title: "Analytics",
      description: "Data-driven insights and progress tracking.",
      icon: BarChart3,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      href: "/analytics",
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <header className="mb-10">
            <h1 className="text-3xl font-bold mb-2">Welcome to your Journey!</h1>
            <p className="text-muted-foreground">Choose a tool to start learning today.</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <Card key={index} className="hover:shadow-lg transition-all cursor-pointer border-none shadow-sm">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${tool.bg}`}>
                    <tool.icon className={`w-6 h-6 ${tool.color}`} />
                  </div>
                  <CardTitle className="text-xl">{tool.title}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full rounded-full group" asChild>
                    <Link href={tool.href}>
                      Open <Plus className="ml-2 w-4 h-4 group-hover:rotate-90 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
            <Card className="bg-muted/30 border-dashed border-2">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Plus className="text-muted-foreground w-8 h-8" />
                </div>
                <p className="text-muted-foreground font-medium">No activity yet. Start a game or tutoring session!</p>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
