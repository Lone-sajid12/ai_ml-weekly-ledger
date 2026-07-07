import { useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Brain, AlertCircle, Flame, Activity,Pencil,Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import type { Task } from '../types';

interface TaskProtocolProps {
  activeDate: Date;
  activeTasks: Task[];
  toggleTask: (id: string) => void;

  addTask: (newTask: Task) => void;
  deleteTask: (id: string) => void;
  updateTask: (
    id: string,
    updates: Partial<Task>
  ) => void;

  intelligence: {
    insights: string[];
    reminders: string[];
  };
}
const EMPTY_TASK: Task = {
  id: "",
  label: "",
  time: "",
  cat: "coding",
  prio: "yellow",
  done: false,
};

export function TaskProtocol({
  activeDate,
  activeTasks,
  toggleTask,
  addTask,
  deleteTask,
  updateTask,
  intelligence,
}: TaskProtocolProps) {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editData, setEditData] = useState<Task>(EMPTY_TASK);
  const [isAdding, setIsAdding] = useState(false);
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
            {[...activeTasks]
  .sort((a, b) => {
    const priorityOrder = {
      red: 0,
      yellow: 1,
      green: 2,
    };

    return priorityOrder[a.prio] - priorityOrder[b.prio];
  })
  .map(task => (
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
                <div
  className={`w-3 h-3 rounded-full flex-shrink-0 ${
    task.prio === "red"
      ? "bg-red-500"
      : task.prio === "yellow"
      ? "bg-yellow-400"
      : "bg-green-500"
  }`}
/>
                <span className="font-mono text-xs w-16 text-[#8b93a6]">
  {task.time || "--:--"}
</span>

                <span
  className={`flex-1 text-[15px] ${
    task.done
      ? "text-[#8b93a6] line-through"
      : "text-[#eef1f6]"
  }`}
>
  {task.label}
</span>
 <div className="flex items-center gap-2">

    <button
    onClick={() => {
        setEditingTask(task);
        setEditData(task);
    }}
    className="text-blue-400 hover:text-blue-500"
>
    <Pencil size={18}/>
</button>

    <button
        onClick={() => deleteTask(task.id)}
        className="text-red-400 hover:text-red-500"
    >
        <Trash2 size={18} />
    </button>

</div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="mt-5">
 <button
    onClick={() => {
        setIsAdding(true);

        setEditData({
            id: crypto.randomUUID(),
            label: "",
            time: "",
            cat: "coding",
            prio: "yellow",
            done: false,
        });
    }}
    className="px-4 py-2 rounded-xl bg-[#e8a33d] text-black font-medium hover:opacity-90"
  >
    + Add Task
  </button>
</div>
        </div>
      </div>
      {(editingTask || isAdding) && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 w-[420px]">

      <h2 className="text-xl font-semibold mb-5">
    {isAdding ? "Add New Task" : "Edit Task"}
</h2>

      <div className="space-y-4">

        <input
          value={editData.label}
          onChange={(e) =>
            setEditData({
              ...editData,
              label: e.target.value,
            })
          }
          placeholder="Task name"
          className="w-full rounded-lg bg-[#12151b] p-3"
        />

        <input
          type="time"
          value={editData.time}
          onChange={(e) =>
            setEditData({
              ...editData,
              time: e.target.value,
            })
          }
          className="w-full rounded-lg bg-[#12151b] p-3"
        />
        <select
  value={editData.prio}
  onChange={(e) =>
    setEditData({
      ...editData,
      prio: e.target.value as Task["prio"],
    })
  }
  className="w-full rounded-lg bg-[#12151b] p-3"
>
  <option value="red">🔴 High Priority</option>
<option value="yellow">🟡 Medium Priority</option>
<option value="green">🟢 Low Priority</option>
</select>
      </div>

      <div className="flex justify-end gap-3 mt-6">

        <button
  onClick={() => {
    setEditingTask(null);
    setIsAdding(false);

    setEditData({
      id: "",
      label: "",
      time: "",
      cat: "coding",
      prio: "yellow",
      done: false,
    });
  }}
  className="px-4 py-2 rounded-lg bg-gray-600"
>
  Cancel
</button>

        <button
  onClick={() => {
    if (isAdding) {
      addTask(editData);
      setIsAdding(false);
    } else {
      updateTask(editData.id, editData);
      setEditingTask(null);
    }
  }}
  className="px-4 py-2 rounded-lg bg-[#e8a33d] text-black"
>
  {isAdding ? "Add Task" : "Save"}
</button>

      </div>

    </div>
  </div>
)}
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