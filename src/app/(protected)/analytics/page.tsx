'use client';

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { getGameHistory, GameResult } from '@/lib/progress';
import { Brain, Activity, BookOpen, Shapes, ArrowUpRight } from 'lucide-react';
import { StatCard } from '@/components/analytics/StatCard';
import { ChartComponent } from '@/components/analytics/ChartComponent';
import { ActionableInsights } from '@/components/analytics/ActionableInsights';
import { InsightsPanel } from '@/components/analytics/InsightsPanel';

export default function AnalyticsPage() {
  const [history, setHistory] = useState<GameResult[]>([]);
  const [mounted, setMounted] = useState(false);

  // 4. REAL-TIME UPDATES
  useEffect(() => {
    const loadHistory = () => {
        setHistory(getGameHistory());
    };
    
    loadHistory();
    setMounted(true);

    window.addEventListener('neurobuddy_progress_updated', loadHistory);
    return () => window.removeEventListener('neurobuddy_progress_updated', loadHistory);
  }, []);

  if (!mounted) return null;

  // --- DERIVE ANALYTICS ---

  // A. Attention Level
  // Calculate based on Reaction time + Pattern Recognition (focus proxy)
  const rtGames = history.filter(h => h.gameType === 'Reaction Time');
  const patternGames = history.filter(h => h.gameType === 'Pattern Recognition');
  
  let attentionLevel = 'Pending Data';
  let avgReaction = 0;
  let avgAccuracy = 0;
  
  if (rtGames.length > 0) {
      const times = rtGames.map(g => parseInt(g.score as string, 10)).filter(t => !isNaN(t));
      if (times.length > 0) avgReaction = times.reduce((a, b) => a + b, 0) / times.length;
  }
  if (patternGames.length > 0) {
      const accuracies = patternGames.map(h => {
         const parts = (h.score as string).split('/');
         return parts.length === 2 ? (parseInt(parts[0], 10) / parseInt(parts[1], 10)) * 100 : 0;
      });
      avgAccuracy = accuracies.reduce((a, b) => a + b, 0) / accuracies.length;
  }

  if (rtGames.length > 0) {
      if (avgReaction > 0 && avgReaction <= 350 && (patternGames.length === 0 || avgAccuracy >= 70)) {
          attentionLevel = 'High';
      } else if (avgReaction > 450 || (patternGames.length > 0 && avgAccuracy < 40)) {
          attentionLevel = 'Low';
      } else {
          attentionLevel = 'Moderate';
      }
  }

  // B. Learning Style
  const counts = { 'Memory Game': 0, 'Reaction Time': 0, 'Pattern Recognition': 0, 'Reading Assessment': 0 };
  history.forEach(h => {
      if (counts[h.gameType as keyof typeof counts] !== undefined) {
          counts[h.gameType as keyof typeof counts]++;
      }
  });
  
  let learningStyle = 'Balanced';
  let topStyleType = 'Play more diverse games to uncover your primary style.';
  
  if (history.length > 0) {
      const maxGame = Object.keys(counts).reduce((a, b) => counts[a as keyof typeof counts] > counts[b as keyof typeof counts] ? a : b);
      if (counts[maxGame as keyof typeof counts] > 0) {
          if (maxGame === 'Memory Game') { learningStyle = 'Visual'; topStyleType = 'Memory games favor visual spatial processing.'; }
          else if (maxGame === 'Pattern Recognition') { learningStyle = 'Logical'; topStyleType = 'Pattern tasks rely on predictive sequential logic.'; }
          else if (maxGame === 'Reading Assessment') { learningStyle = 'Verbal'; topStyleType = 'Reading tasks exercise phonetic and semantic pathways.'; }
          else if (maxGame === 'Reaction Time') { learningStyle = 'Kinesthetic'; topStyleType = 'Speed tasks build deep motor-neuron connectivity.'; }
      }
  }

  // C. Reading Difficulty Level
  const readGames = history.filter(h => h.gameType === 'Reading Assessment');
  let readingDifficulty = 'Pending Data';
  let avgReadingScore = 0;
  if (readGames.length > 0) {
      const lastScoreParts = (readGames[readGames.length - 1].score as string).split('/');
      if (lastScoreParts.length === 2) {
          const score = parseInt(lastScoreParts[0], 10);
          const max = parseInt(lastScoreParts[1], 10);
          const pct = Math.round((score / max) * 100);
          avgReadingScore = pct;
          if (pct >= 80) readingDifficulty = 'Easy';
          else if (pct >= 50) readingDifficulty = 'Moderate';
          else readingDifficulty = 'Difficult';
      }
  }

  // --- CHART DATA GENERATOR ---
  const chartData = history.slice(-10).map((h, index) => {
      let normalizedObj = { name: `S${index + 1}`, score: 0, raw: h.score, type: h.gameType, reactionTimeMs: null };
      
      if (h.gameType === 'Reaction Time') {
          const ms = parseInt(h.score as string, 10);
          if (!isNaN(ms)) {
              let pct = 100 - ((ms - 200) / 600) * 100; // 200ms = 100 score, 800ms = 0 score
              normalizedObj.score = Math.min(100, Math.max(0, Math.round(pct)));
              // @ts-ignore - dynamic key handling for chart
              normalizedObj.reactionTimeMs = ms;
          }
      } else if (h.gameType === 'Pattern Recognition' || h.gameType === 'Reading Assessment') {
          const parts = (h.score as string).split('/');
          if (parts.length === 2) {
              const score = parseInt(parts[0], 10);
              const max = parseInt(parts[1], 10);
              normalizedObj.score = Math.round((score / max) * 100);
          }
      } else if (h.gameType === 'Memory Game') {
          const match = (h.score as string).match(/Time: (\d+)s/);
          if (match && match[1]) {
              const seconds = parseInt(match[1], 10);
              let pct = 100 - ((seconds - 20) / 100) * 100; // 20s = 100 score, 120s = 0 score
              normalizedObj.score = Math.min(100, Math.max(0, Math.round(pct)));
          } else {
              // fallback if score is just a number
              const numVal = parseInt(h.score as string);
              if(!isNaN(numVal) && numVal <= 100) normalizedObj.score = numVal;
          }
      }
      return normalizedObj;
  });

  // --- INSIGHTS & RECOMMENDATIONS LOGIC ---
  const strengths: string[] = [];
  const improvements: string[] = [];
  const recommendations: string[] = [];

  // Generate basic insights for the Insights panel
  const basicInsights = [];

  // AI-like recommendation logic
  if (rtGames.length > 0) {
      if (avgReaction > 400) {
          improvements.push('Reaction time is delayed (> 400ms)');
          recommendations.push('Try the Reaction Time Assessment to sharpen motor responses.');
          basicInsights.push('⚠️ Your reaction time is delayed (> 400ms). Try more Reaction Time exercises specifically to sharpen your attention.');
      } else if (avgReaction < 330) {
          strengths.push('Excellent rapid response time.');
          basicInsights.push('✅ Your attention is improving steadily! You react swiftly to rapid environmental changes.');
      }
  }

  if (readGames.length > 0) {
      if (avgReadingScore < 50) {
          improvements.push('Reading comprehension metrics are low.');
          recommendations.push('Practice the Reading Assessment module to improve textual extraction.');
          basicInsights.push('⚠️ Your reading comprehension needs improvement (< 50%). Dedicating time to deep Reading Assessment exercises will build textual logic.');
      } else if (avgReadingScore >= 80) {
          strengths.push('Strong reading comprehension and semantic processing.');
          basicInsights.push('✅ Your verbal and structural comprehension is working perfectly.');
      }
  }

  if (patternGames.length > 0) {
      if (avgAccuracy < 50) {
          improvements.push('Pattern recognition and sequential logic errors detected.');
          recommendations.push('Run more Pattern Recognition sessions focused on accuracy over speed.');
      } else if (avgAccuracy >= 80) {
          strengths.push('High predictive logic and pattern finding abilities.');
      }
  }
  
  if (counts['Pattern Recognition'] < 2 && history.length >= 4) {
      basicInsights.push('💡 Tip: Try more Pattern Recognition exercises to prevent your fluid reasoning skills from stagnating.');
      recommendations.push('Incorporate Pattern Recognition into your daily training.');
  }

  if (chartData.length >= 3) {
      const recent = chartData[chartData.length - 1].score;
      const older = chartData[chartData.length - 3].score;
      if (recent > older + 10) {
          basicInsights.push('🚀 Strong performance leap detected in your recent sessions! Keep the momentum going.');
          strengths.push('Consistent session over session score growth.');
      } else if (recent < older - 10) {
          improvements.push('Recent performance dip detected.');
          recommendations.push('Take a short break before attempting high-focus tasks.');
      }
  }
  
  if (basicInsights.length === 0) basicInsights.push("Play more games to unlock deep personalized learning insights!");

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0C10] text-[#E0E2E6] overflow-x-hidden selection:bg-rose-500/30">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16 max-w-6xl">
        <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-white mb-3 flex items-center gap-3">
                <Activity className="w-10 h-10 text-rose-500" />
                Learning Analytics
            </h1>
            <p className="text-zinc-400 text-xl">Real-time performance metrics and deep cognitive insights.</p>
        </div>

        {/* OVERVIEW CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 flex-grow">
            <StatCard 
                title="Attention Level"
                value={attentionLevel}
                subtitle={rtGames.length > 0 ? <span className="bg-rose-500/10 text-rose-400 px-2 flex items-center w-max py-0.5 rounded-sm lg:text-sm text-xs"><ArrowUpRight className="w-3 h-3 mr-1"/> Avg: {Math.round(avgReaction)}ms</span> : undefined}
                icon={Activity}
                colorClass="text-rose-500"
                bgIcon={Activity}
            />
            <StatCard 
                title="Learning Style"
                value={learningStyle}
                subtitle={history.length > 0 && topStyleType ? <span className="text-zinc-400 leading-snug block mt-1 lg:text-sm text-xs">{topStyleType}</span> : undefined}
                icon={Shapes}
                colorClass="text-[#8b5cf6]"
                bgIcon={Shapes}
            />
            <StatCard 
                title="Reading Difficulty"
                value={readingDifficulty}
                subtitle={<span className="text-zinc-400 lg:text-sm text-xs">Based on semantic accuracy</span>}
                icon={BookOpen}
                colorClass="text-[#10b981]"
                bgIcon={BookOpen}
            />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2 space-y-6 flex flex-col">
                <ChartComponent data={chartData} />
            </div>
            <div className="lg:col-span-1 space-y-6 flex flex-col">
                <InsightsPanel insights={basicInsights} />
            </div>
        </div>

        {/* Real-time Insights and AI Recommendations */}
        <div className="mt-8 mb-16">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Brain className="w-6 h-6 text-[#38bdf8]" />
                Cognitive Matrix Analysis
            </h2>
            <ActionableInsights 
                strengths={strengths} 
                improvements={improvements} 
                recommendations={recommendations} 
            />
        </div>
      </main>
      <Footer />
    </div>
  );
}
