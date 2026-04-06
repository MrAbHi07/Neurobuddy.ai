import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

interface InsightsPanelProps {
    insights: string[];
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <Card className="shadow-sm h-full border-zinc-800 bg-[#0B0C10] rounded-2xl flex flex-col">
        <CardHeader className="bg-[#0f1115] border-b border-zinc-800/50 rounded-t-2xl">
            <CardTitle className="flex items-center gap-2 text-white">
               <Lightbulb className="w-5 h-5 text-amber-500 fill-amber-500/20" />
               Personalized Insights
            </CardTitle>
            <CardDescription className="text-zinc-400">AI-generated heuristic behavioral analysis.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 flex-grow">
            <div className="space-y-4">
                {insights.map((insight, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-[#0f1115] border border-zinc-800 shadow-sm hover:shadow-md hover:border-zinc-700 transition-all text-sm leading-relaxed text-zinc-300">
                        {insight}
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
  );
}
