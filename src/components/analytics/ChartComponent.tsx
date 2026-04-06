'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp } from 'lucide-react';

interface ChartComponentProps {
    data: any[];
}

export function ChartComponent({ data }: ChartComponentProps) {
  return (
    <Card className="shadow-sm border-zinc-800 bg-[#0B0C10] h-full rounded-2xl flex flex-col items-stretch">
        <CardHeader className="flex-none pb-2">
            <CardTitle className="text-xl flex items-center gap-2 text-white">
               <TrendingUp className="w-5 h-5 text-[#34d399]" />
               Recent Progress
            </CardTitle>
            <CardDescription className="text-zinc-400">Score trends and reaction improvements across your sessions.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow w-full mt-4 min-h-[350px]">
            {data.length < 2 ? (
                <div className="h-full w-full flex items-center justify-center border-2 border-dashed border-zinc-800 rounded-xl bg-[#0f1115] pb-6 min-h-[300px]">
                    <p className="text-zinc-500 text-center">Play at least 2 games to unlock your performance chart.</p>
                </div>
            ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        {/* Grid */}
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#2a2f3a"
                            vertical={false}
                        />

                        {/* X Axis */}
                        <XAxis
                            dataKey="name"
                            stroke="#6b7280"
                            tick={{ fill: "#6b7280" }}
                            axisLine={false}
                            tickLine={false}
                        />

                        {/* Y Axis - Left for Score */}
                        <YAxis
                            yAxisId="left"
                            stroke="#6b7280"
                            tick={{ fill: "#6b7280" }}
                            axisLine={false}
                            tickLine={false}
                            domain={[0, 100]}
                        />
                        
                        {/* Y Axis - Right for Reaction Time overlay */}
                        <YAxis 
                            yAxisId="right" 
                            orientation="right" 
                            stroke="#6b7280"
                            tick={{ fill: "#6b7280" }}
                            axisLine={false} 
                            tickLine={false} 
                            hide={!data.some(d => d.reactionTimeMs !== null)}
                        />

                        {/* Tooltip */}
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#111827",
                                border: "none",
                                borderRadius: "8px",
                                color: "#fff",
                            }}
                            formatter={(value: number, name: string, props: any) => {
                                if (name === 'reactionTimeMs') return [`${value}ms`, 'Reaction Time'];
                                return [`${value}% Index`, props.payload.type || 'Score'];
                            }}
                        />

                        {/* Main Line (Green) */}
                        <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="score"
                            stroke="#34d399"
                            strokeWidth={3}
                            dot={{ r: 5, fill: "#34d399", strokeWidth: 0 }}
                            activeDot={{ r: 7, stroke: '#fff', strokeWidth: 2 }}
                            animationDuration={1500}
                        />

                        {/* Secondary Line (Blue) */}
                        {data.some(d => d.reactionTimeMs !== null) && (
                            <Line
                                yAxisId="right"
                                type="monotone"
                                dataKey="reactionTimeMs"
                                stroke="#38bdf8"
                                strokeWidth={3}
                                dot={{ r: 5, fill: "#38bdf8", strokeWidth: 0 }}
                                activeDot={{ r: 7, stroke: '#fff', strokeWidth: 2 }}
                                animationDuration={1500}
                                connectNulls
                            />
                        )}
                    </LineChart>
                </ResponsiveContainer>
            )}
        </CardContent>
    </Card>
  );
}
