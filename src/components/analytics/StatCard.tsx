import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string | React.ReactNode;
  icon: LucideIcon;
  colorClass: string;
  bgIcon: LucideIcon;
}

export function StatCard({ title, value, subtitle, icon: Icon, colorClass, bgIcon: BgIcon }: StatCardProps) {
  return (
    <Card className="shadow-sm border border-zinc-800 bg-[#0B0C10] rounded-2xl overflow-hidden relative group h-full hover:border-zinc-700 transition-colors">
        <div className="absolute -right-4 -bottom-4 opacity-[0.03] transition-transform group-hover:scale-110 duration-500">
            <BgIcon className="w-32 h-32 text-white" />
        </div>
        <CardContent className="p-6 h-full flex flex-col justify-between">
            <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 ${colorClass}`}>
                <Icon className="w-4 h-4" /> {title}
            </h3>
            <div className="flex flex-col">
                <span className="text-3xl font-black text-white">{value}</span>
                {subtitle && (
                    <span className="text-sm text-zinc-400 mt-2 font-medium">{subtitle}</span>
                )}
            </div>
        </CardContent>
    </Card>
  );
}
