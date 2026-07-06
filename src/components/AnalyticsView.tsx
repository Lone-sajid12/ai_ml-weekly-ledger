import { useMemo } from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isToday } from 'date-fns';
import { BarChart3, CalendarDays, Target, CheckCircle2, Flame, Brain, Code, Moon, Dumbbell, GitBranch } from 'lucide-react';
import type { DailyLog, CampusXState } from '../types';

interface AnalyticsProps {
  logs: Record<string, DailyLog>;
  globalXp: number;
  campusX: CampusXState;
  setActiveDate: (date: Date) => void;
  goToDashboard: () => void;
}

export function AnalyticsView({ logs, globalXp, campusX, setActiveDate, goToDashboard }: AnalyticsProps) {
  // Calendar Generation
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  // Data Crunching
  const stats = useMemo(() => {
    let totalTasks = 0;
    let completedTasks = 0;
    const habits = { coding: { t: 0, c: 0 }, prayer: { t: 0, c: 0 }, exercise: { t: 0, c: 0 }, github: { t: 0, c: 0 } };

    Object.values(logs).forEach(log => {
      totalTasks += log.tasks.length;
      completedTasks += log.tasks.filter(t => t.done).length;

      log.tasks.forEach(t => {
        if (t.cat === 'coding') { habits.coding.t++; if (t.done) habits.coding.c++; }
        if (t.cat === 'prayer') { habits.prayer.t++; if (t.done) habits.prayer.c++; }
        if (t.cat === 'exercise') { habits.exercise.t++; if (t.done) habits.exercise.c++; }
        if (t.cat === 'github') { habits.github.t++; if (t.done) habits.github.c++; }
      });
    });

    return {
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      habits
    };
  }, [logs]);

  const campusXPct = campusX.totalLectures > 0 ? Math.round((campusX.currentLecture / campusX.totalLectures) * 100) : 0;

  const handleDayClick = (day: Date) => {
    setActiveDate(day);
    goToDashboard();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* 🚀 STATS DASHBOARD */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 shadow-xl flex flex-col justify-center relative overflow-hidden">
           <Flame className="absolute -bottom-4 -right-4 w-24 h-24 text-[#e8a33d] opacity-5" />
           <h3 className="font-mono text-xs uppercase tracking-widest text-[#8b93a6] mb-2 flex items-center gap-2"><Target size={14}/> Total XP Earned</h3>
           <div className="text-4xl font-serif text-[#e8a33d] font-bold">{globalXp}</div>
        </div>

        <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 shadow-xl">
           <h3 className="font-mono text-xs uppercase tracking-widest text-[#8b93a6] mb-4 flex items-center gap-2"><CheckCircle2 size={14}/> Global Completion</h3>
           <div className="flex items-end justify-between mb-2">
             <div className="text-3xl font-serif text-[#49b08a] font-bold">{stats.completionRate}%</div>
           </div>
           <div className="h-2 w-full bg-[#12151b] rounded-full overflow-hidden">
             <div className="h-full bg-[#49b08a]" style={{ width: `${stats.completionRate}%` }} />
           </div>
        </div>

        <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 shadow-xl">
           <h3 className="font-mono text-xs uppercase tracking-widest text-[#8b93a6] mb-4 flex items-center gap-2"><Brain size={14}/> CampusX Progress</h3>
           <div className="flex items-end justify-between mb-2">
             <div className="text-3xl font-serif text-[#5fb3a3] font-bold">{campusXPct}%</div>
           </div>
           <div className="h-2 w-full bg-[#12151b] rounded-full overflow-hidden">
             <div className="h-full bg-[#5fb3a3]" style={{ width: `${campusXPct}%` }} />
           </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 🚀 MONTHLY CALENDAR */}
        <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 shadow-xl">
          <h3 className="font-serif text-xl font-semibold mb-6 flex items-center gap-2 text-[#eef1f6]">
            <CalendarDays className="text-[#5fb3a3]" /> {format(today, 'MMMM yyyy')}
          </h3>
          <div className="grid grid-cols-7 gap-2 text-center mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
              <div key={d} className="font-mono text-[10px] text-[#8b93a6] uppercase">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map(day => {
              const dateKey = format(day, 'yyyy-MM-dd');
              const log = logs[dateKey];
              let pct = 0;
              if (log && log.tasks.length > 0) {
                pct = log.tasks.filter(t => t.done).length / log.tasks.length;
              }
              
              const isCurrentMonth = isSameMonth(day, monthStart);
              const isTodayDate = isToday(day);

              // Color coding based on completion
              let bgClass = "bg-[#212836] border-transparent";
              if (pct > 0.8) bgClass = "bg-[#49b08a]/20 border-[#49b08a]/50 text-[#49b08a]";
              else if (pct > 0.4) bgClass = "bg-[#e8a33d]/20 border-[#e8a33d]/50 text-[#e8a33d]";
              else if (pct > 0) bgClass = "bg-[#e2574c]/20 border-[#e2574c]/50 text-[#e2574c]";

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => handleDayClick(day)}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium border transition-all hover:border-[#8b93a6] 
                    ${isCurrentMonth ? 'opacity-100' : 'opacity-30'}
                    ${isTodayDate ? 'ring-2 ring-[#eef1f6] ring-offset-2 ring-offset-[#1b212b]' : ''}
                    ${bgClass}
                  `}
                >
                  {format(day, 'd')}
                </button>
              );
            })}
          </div>
        </div>

        {/* 🚀 HABIT CONSISTENCY */}
        <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 shadow-xl">
          <h3 className="font-serif text-xl font-semibold mb-6 flex items-center gap-2 text-[#eef1f6]">
            <BarChart3 className="text-[#e8a33d]" /> Habit Consistency
          </h3>
          <div className="space-y-6">
            {[
              { label: "Coding Practice", icon: Code, data: stats.habits.coding, color: "bg-[#5fb3a3]" },
              { label: "Prayer", icon: Moon, data: stats.habits.prayer, color: "bg-[#e8a33d]" },
              { label: "GitHub Commits", icon: GitBranch, data: stats.habits.github, color: "bg-[#e2574c]" },
              { label: "Exercise", icon: Dumbbell, data: stats.habits.exercise, color: "bg-[#49b08a]" }
            ].map((habit, i) => {
              const rate = habit.data.t > 0 ? Math.round((habit.data.c / habit.data.t) * 100) : 0;
              return (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2 text-sm text-[#eef1f6]"><habit.icon size={16} className="text-[#8b93a6]"/> {habit.label}</div>
                    <div className="font-mono text-xs text-[#8b93a6]">{rate}% ({habit.data.c}/{habit.data.t})</div>
                  </div>
                  <div className="h-1.5 w-full bg-[#12151b] rounded-full overflow-hidden">
                    <div className={`h-full ${habit.color}`} style={{ width: `${rate}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}