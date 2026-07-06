import { useState } from 'react';
import { Settings2, BookOpen, Calendar, Clock, Plus, Trash2 } from 'lucide-react';
import type { AppSettings, CampusXState, RoutineTemplate, Category, Priority } from '../types';

interface SettingsProps {
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  campusX: CampusXState;
  setCampusX: (c: CampusXState) => void;
}

export function SettingsView({ settings, setSettings, campusX, setCampusX }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'routine'>('general');

  const addRoutineTask = (type: 'weekdayRoutine' | 'weekendRoutine') => {
    const newTask: RoutineTemplate = { id: Math.random().toString(36).substring(2, 9), label: "New Task", cat: "coding", prio: "yellow", time: "12:00" };
    setSettings({ ...settings, [type]: [...settings[type], newTask] });
  };

  const updateRoutineTask = (type: 'weekdayRoutine' | 'weekendRoutine', id: string, updates: Partial<RoutineTemplate>) => {
    setSettings({ ...settings, [type]: settings[type].map(t => t.id === id ? { ...t, ...updates } : t) });
  };

  const removeRoutineTask = (type: 'weekdayRoutine' | 'weekendRoutine', id: string) => {
    setSettings({ ...settings, [type]: settings[type].filter(t => t.id !== id) });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex gap-4 border-b border-[#2c3444] pb-4">
        <button onClick={() => setActiveTab('general')} className={`pb-2 px-2 font-mono text-sm uppercase tracking-wider ${activeTab === 'general' ? 'text-[#e8a33d] border-b-2 border-[#e8a33d]' : 'text-[#8b93a6]'}`}>General Settings</button>
        <button onClick={() => setActiveTab('routine')} className={`pb-2 px-2 font-mono text-sm uppercase tracking-wider ${activeTab === 'routine' ? 'text-[#e8a33d] border-b-2 border-[#e8a33d]' : 'text-[#8b93a6]'}`}>Routine Editor</button>
      </div>

      <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-6 shadow-xl">
        
        {activeTab === 'general' ? (
          <>
            <h2 className="font-serif text-2xl font-semibold mb-6 flex items-center gap-2 text-[#e8a33d]"><Settings2 /> System Config</h2>
            <div className="space-y-4 mb-8 pb-8 border-b border-[#2c3444]">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8b93a6] flex items-center gap-2"><Calendar size={14}/> Ultimate Goal</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#8b93a6] mb-1 block">Target Job-Ready Date</label>
                  <input type="date" value={settings.targetJobDate} onChange={e => setSettings({...settings, targetJobDate: e.target.value})} className="w-full bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#e8a33d] outline-none text-[#eef1f6]" />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#5fb3a3] flex items-center gap-2"><BookOpen size={14}/> CampusX Setup</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#8b93a6] mb-1 block">Course Name</label>
                  <input value={campusX.courseName} onChange={e => setCampusX({...campusX, courseName: e.target.value})} className="w-full bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#5fb3a3] outline-none text-[#eef1f6]" />
                </div>
                <div>
                  <label className="text-xs text-[#8b93a6] mb-1 block">Total Lectures</label>
                  <input type="number" min="0" value={campusX.totalLectures} onChange={e => setCampusX({...campusX, totalLectures: parseInt(e.target.value) || 0})} className="w-full bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#5fb3a3] outline-none text-[#eef1f6]" />
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-serif text-2xl font-semibold mb-6 flex items-center gap-2 text-[#e8a33d]"><Clock /> Weekday Routine</h2>
            <p className="text-xs text-[#8b93a6] mb-4">These tasks generate automatically for Monday–Friday. Changes here affect new days.</p>
            <div className="space-y-3 mb-6">
              {settings.weekdayRoutine.map((task) => (
                <div key={task.id} className="flex flex-wrap md:flex-nowrap items-center gap-3 bg-[#212836] p-3 rounded-xl border border-[#2c3444]">
                  <input type="time" value={task.time || ""} onChange={(e) => updateRoutineTask('weekdayRoutine', task.id, { time: e.target.value })} className="bg-[#12151b] text-xs text-[#8b93a6] p-2 rounded outline-none w-24" />
                  <input value={task.label} onChange={(e) => updateRoutineTask('weekdayRoutine', task.id, { label: e.target.value })} className="flex-1 bg-transparent text-sm text-[#eef1f6] outline-none border-b border-transparent focus:border-[#e8a33d] min-w-[150px]" />
                  <select value={task.cat} onChange={(e) => updateRoutineTask('weekdayRoutine', task.id, { cat: e.target.value as Category })} className="bg-[#12151b] text-xs text-[#8b93a6] p-2 rounded outline-none">
                    <option value="prayer">Prayer</option><option value="coding">Coding</option><option value="campusx">CampusX</option>
                    <option value="project">Project</option><option value="revision">Revision</option><option value="exercise">Exercise</option>
                    <option value="college">College</option><option value="family">Family</option><option value="sleep">Sleep</option>
                  </select>
                  <select value={task.prio} onChange={(e) => updateRoutineTask('weekdayRoutine', task.id, { prio: e.target.value as Priority })} className="bg-[#12151b] text-xs text-[#8b93a6] p-2 rounded outline-none">
                    <option value="red">High</option><option value="yellow">Med</option><option value="green">Low</option>
                  </select>
                  <button onClick={() => removeRoutineTask('weekdayRoutine', task.id)} className="p-2 text-[#8b93a6] hover:text-[#e2574c]"><Trash2 size={16} /></button>
                </div>
              ))}
              <button onClick={() => addRoutineTask('weekdayRoutine')} className="flex items-center gap-2 text-sm text-[#5fb3a3] hover:text-[#49b08a] font-medium"><Plus size={16} /> Add Task</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}