import { useMemo } from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { ClipboardCheck, Trophy, Target, Brain, AlertTriangle, Save } from 'lucide-react';
import type { DailyLog, WeeklyReviewData } from '../types';

interface ReviewProps {
  logs: Record<string, DailyLog>;
  reviews: Record<string, WeeklyReviewData>;
  saveReview: (weekKey: string, data: WeeklyReviewData) => void;
}

export function ReviewView({ logs, reviews, saveReview }: ReviewProps) {
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const weekKey = format(weekStart, "yyyy-'W'ww");

  // Calculate week stats
  const weekStats = useMemo(() => {
    const days = eachDayOfInterval({ start: weekStart, end: weekEnd });
    let completed = 0, total = 0, xp = 0;
    
    days.forEach(d => {
      const log = logs[format(d, 'yyyy-MM-dd')];
      if (log) {
        total += log.tasks.length;
        completed += log.tasks.filter(t => t.done).length;
        xp += log.tasks.filter(t => t.done).length * 10; // Approx XP calculation for display
      }
    });
    
    return {
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
      xpEarned: xp
    };
  }, [logs, weekStart, weekEnd]);

  const activeReview = reviews[weekKey] || {
    weekKey, wins: "", mistakes: "", lessons: "", goals: "", 
    completionRate: weekStats.completionRate, xpEarned: weekStats.xpEarned
  };

  const handleChange = (field: keyof WeeklyReviewData, value: string) => {
    saveReview(weekKey, { ...activeReview, [field]: value });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-6">
        <div>
          <h2 className="font-serif text-3xl font-semibold flex items-center gap-3 text-[#eef1f6]">
            <ClipboardCheck className="text-[#5fb3a3] w-8 h-8" /> Weekly Review
          </h2>
          <p className="text-[#8b93a6] font-mono text-sm mt-2">
            {format(weekStart, 'MMM d')} — {format(weekEnd, 'MMM d, yyyy')}
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-[#1b212b] border border-[#2c3444] px-4 py-2 rounded-xl text-center">
            <div className="text-[10px] uppercase font-mono text-[#8b93a6]">Completion</div>
            <div className="text-xl font-serif text-[#49b08a]">{weekStats.completionRate}%</div>
          </div>
          <div className="bg-[#1b212b] border border-[#2c3444] px-4 py-2 rounded-xl text-center">
            <div className="text-[10px] uppercase font-mono text-[#8b93a6]">Est. XP Earned</div>
            <div className="text-xl font-serif text-[#e8a33d]">+{weekStats.xpEarned}</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Wins & Goals */}
        <div className="space-y-6">
          <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#49b08a] mb-3 flex items-center gap-2"><Trophy size={14}/> Big Wins</h3>
            <textarea 
              className="w-full min-h-[120px] bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#49b08a] outline-none resize-none text-[#eef1f6]"
              value={activeReview.wins} onChange={e => handleChange('wins', e.target.value)}
              placeholder="What went well this week? (e.g., Finished Python module)"
            />
          </div>
          <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#5fb3a3] mb-3 flex items-center gap-2"><Target size={14}/> Goals for Next Week</h3>
            <textarea 
              className="w-full min-h-[120px] bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#5fb3a3] outline-none resize-none text-[#eef1f6]"
              value={activeReview.goals} onChange={e => handleChange('goals', e.target.value)}
              placeholder="What are your targets for the upcoming week?"
            />
          </div>
        </div>

        {/* Mistakes & Lessons */}
        <div className="space-y-6">
          <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#e2574c] mb-3 flex items-center gap-2"><AlertTriangle size={14}/> Friction & Mistakes</h3>
            <textarea 
              className="w-full min-h-[120px] bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#e2574c] outline-none resize-none text-[#eef1f6]"
              value={activeReview.mistakes} onChange={e => handleChange('mistakes', e.target.value)}
              placeholder="Where did things go wrong? Missed habits?"
            />
          </div>
          <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#e8a33d] mb-3 flex items-center gap-2"><Brain size={14}/> Lessons Learned</h3>
            <textarea 
              className="w-full min-h-[120px] bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#e8a33d] outline-none resize-none text-[#eef1f6]"
              value={activeReview.lessons} onChange={e => handleChange('lessons', e.target.value)}
              placeholder="What adjustments will you make?"
            />
          </div>
        </div>
      </div>
      <div className="flex justify-end text-xs text-[#8b93a6] font-mono items-center gap-2"><Save size={14} /> Auto-saved securely to browser</div>
    </div>
  );
}