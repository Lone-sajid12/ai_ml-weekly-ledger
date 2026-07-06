import { motion, AnimatePresence } from 'framer-motion';
import { Check, Brain, AlertCircle, Flame, Activity } from 'lucide-react';
import { format } from 'date-fns';
import type { Task } from '../types';

interface TaskProtocolProps {
  activeDate: Date;
  activeTasks: Task[];
  toggleTask: (id: string) => void;
  intelligence: { insights: string[], reminders: string[] };
}

export function TaskProtocol({ activeDate, activeTasks, toggleTask, intelligence }: TaskProtocolProps) {
  const completedTasks = activeTasks.filter(t => t.done).length;
  const progressPct = activeTasks.length ? Math.round((completedTasks / activeTasks.length) * 100) : 0;
  
  const hasInsights = intelligence.insights.length > 0;
  const hasReminders = intelligence.reminders.length > 0 || (progressPct < 100 && activeTasks.length > 0);

  return (
    <div className="lg:col-span-2 space-y-6">
      <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold mb-2 flex items-center gap-3">{format(activeDate, "EEEE")}'s Protocol</h2>
            <div className="flex items-center gap-3 font-mono text-sm">
              <span className="text-[#5fb3a3]">{completedTasks} completed</span>
              <span className="text-[#8b93a6]">/ {activeTasks.length} remaining</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-[#e8a33d]">{progressPct}%</div>
        </div>

        <div className="h-2 w-full bg-[#12151b] rounded-full overflow-hidden mb-6">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progressPct}%` }} className="h-full bg-gradient-to-r from-[#e8a33d] to-[#d9a441]" />
        </div>

        <div className="space-y-1">
          <AnimatePresence>
            {activeTasks.map(task => (
              <motion.div
                key={task.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`group flex items-center gap-4 p-3 rounded-xl transition-all duration-200 border border-transparent hover:border-[#2c3444] ${task.done ? 'bg-[#12151b]/50' : 'hover:bg-[#212836]'}`}
              >
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${task.done ? 'bg-[#49b08a] border-[#49b08a]' : 'border-[#8b93a6] group-hover:border-[#e8a33d]'}`}
                >
                  {task.done && <Check size={14} className="text-black" />}
                </button>
                <div className={`w-3 h-3 rounded-full flex-shrink-0 bg-${task.prio === 'red' ? '[#e2574c]' : task.prio === 'yellow' ? '[#d9a441]' : '[#49b08a]'}`} />
                <span className="flex-1 font-mono text-xs w-16 text-[#8b93a6]">{task.time || '--:--'}</span>
                <span className={`flex-1 text-[15px] transition-all ${task.done ? 'text-[#8b93a6] line-through' : 'text-[#eef1f6]'}`}>{task.label}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Real AI Insights */}
        <div className={`border rounded-2xl p-5 shadow-lg relative overflow-hidden transition-colors ${hasInsights ? 'bg-gradient-to-br from-[#212836] to-[#1b212b] border-[#e8a33d]/30' : 'bg-[#1b212b] border-[#2c3444]'}`}>
          <Brain className={`absolute -bottom-4 -right-4 w-24 h-24 ${hasInsights ? 'text-[#e8a33d] opacity-10' : 'text-[#8b93a6] opacity-5'}`} />
          <h3 className={`font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2 ${hasInsights ? 'text-[#e8a33d]' : 'text-[#8b93a6]'}`}><Flame size={14}/> AI Insight</h3>
          {hasInsights ? (
            <ul className="text-sm text-[#eef1f6] leading-relaxed space-y-2 list-disc pl-4">
              {intelligence.insights.map((insight, i) => <li key={i}>{insight}</li>)}
            </ul>
          ) : (
            <p className="text-sm text-[#8b93a6] italic">Log activity to generate insights.</p>
          )}
        </div>

        {/* Real Reminders */}
        <div className={`border rounded-2xl p-5 shadow-lg relative overflow-hidden transition-colors ${hasReminders ? 'bg-[#1b212b] border-[#e2574c]/30' : 'bg-[#1b212b] border-[#2c3444]'}`}>
          <AlertCircle className={`absolute -bottom-4 -right-4 w-24 h-24 ${hasReminders ? 'text-[#e2574c] opacity-10' : 'text-[#8b93a6] opacity-5'}`} />
          <h3 className={`font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2 ${hasReminders ? 'text-[#e2574c]' : 'text-[#8b93a6]'}`}><Activity size={14}/> Smart Reminders</h3>
          {hasReminders ? (
            <ul className="text-sm space-y-2 text-[#8b93a6]">
              {intelligence.reminders.map((reminder, i) => (
                <li key={i} className="flex items-start gap-2"><div className="w-1.5 h-1.5 mt-1.5 rounded-full bg-[#e2574c] flex-shrink-0" /> {reminder}</li>
              ))}
              {progressPct < 100 && <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 mt-1.5 rounded-full bg-[#e8a33d] flex-shrink-0" /> You have {activeTasks.length - completedTasks} open tasks left today.</li>}
            </ul>
          ) : (
             <p className="text-sm text-[#8b93a6] italic">No pending alerts. You're fully caught up!</p>
          )}
        </div>
      </div>
    </div>
  );
}