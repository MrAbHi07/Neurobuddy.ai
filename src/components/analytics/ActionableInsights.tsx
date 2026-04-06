import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Target, Lightbulb } from 'lucide-react';

interface InsightData {
    strengths: string[];
    improvements: string[];
    recommendations: string[];
}

export function ActionableInsights({ strengths, improvements, recommendations }: InsightData) {
    return (
        <div className="w-full space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                {/* Strengths Card */}
                <Card className="border-zinc-900 bg-[#0B0C10] shadow-sm">
                    <CardContent className="p-6">
                        <h3 className="text-xl font-bold tracking-tight text-[#4ade80] mb-6">
                            Strengths
                        </h3>
                        <div className="space-y-4">
                            {strengths.length === 0 ? (
                                <p className="text-zinc-500 text-sm">Play more games to identify your strengths.</p>
                            ) : (
                                strengths.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <Award className="w-5 h-5 text-[#4ade80]" />
                                        <span className="text-zinc-200">{item}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Areas to Improve Card */}
                <Card className="border-zinc-900 bg-[#0B0C10] shadow-sm">
                    <CardContent className="p-6">
                        <h3 className="text-xl font-bold tracking-tight text-[#fbbf24] mb-6">
                            Areas to Improve
                        </h3>
                        <div className="space-y-4">
                            {improvements.length === 0 ? (
                                <p className="text-zinc-500 text-sm">Play more games to identify areas for growth.</p>
                            ) : (
                                improvements.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <Target className="w-5 h-5 text-[#fbbf24]" />
                                        <span className="text-zinc-200">{item}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Personalized Recommendations Card */}
            <Card className="border-zinc-900 bg-[#0B0C10] shadow-sm">
                <CardContent className="p-6">
                    <h3 className="text-xl font-bold tracking-tight text-[#38bdf8] mb-6">
                        Personalized Recommendations
                    </h3>
                    <div className="space-y-4">
                        {recommendations.length === 0 ? (
                            <p className="text-zinc-500 text-sm">No specific recommendations yet. Keep playing!</p>
                        ) : (
                            recommendations.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <Lightbulb className="w-5 h-5 text-[#38bdf8]" />
                                    <span className="text-zinc-200">{item}</span>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
