import React, { useState } from 'react';
import { FolderGit2, BookOpen, Plus, Trash2 } from 'lucide-react';
import type { Project, LedgerNotes } from '../types';

interface BottomProps {
  projects: Project[];
  addProject: (name: string) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  notes: LedgerNotes;
  setNotes: (notes: Partial<LedgerNotes>) => void;
}

export function NotesAndProjects({ projects, addProject, updateProject, deleteProject, notes, setNotes }: BottomProps) {
  const [newProjectName, setNewProjectName] = useState("");

  const handleAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newProjectName.trim()) {
      addProject(newProjectName.trim());
      setNewProjectName("");
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 mt-6">
      {/* 🚀 PROJECT MANAGER (CRUD) */}
      <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg lg:col-span-1 flex flex-col max-h-[450px]">
        <h3 className="font-serif text-lg font-semibold mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2"><FolderGit2 size={18} className="text-[#e8a33d]" /> Projects</div>
        </h3>
        
        <div className="mb-4 relative">
          <Plus size={14} className="absolute left-3 top-3 text-[#8b93a6]" />
          <input 
            value={newProjectName} 
            onChange={e => setNewProjectName(e.target.value)} 
            onKeyDown={handleAdd}
            placeholder="Type and press Enter..." 
            className="w-full bg-[#212836] border border-[#2c3444] rounded-xl py-2 pl-8 pr-3 text-sm focus:border-[#e8a33d] outline-none text-[#eef1f6]"
          />
        </div>

        <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">
          {projects.length === 0 ? (
            <div className="text-center p-6 border border-dashed border-[#2c3444] rounded-xl text-[#8b93a6] text-sm">No active projects. Add one above.</div>
          ) : (
            projects.map(p => (
              <div key={p.id} className="bg-[#212836] p-3 rounded-xl border border-[#2c3444] group">
                <div className="flex justify-between items-center mb-2">
                  <input 
                    value={p.name} 
                    onChange={e => updateProject(p.id, { name: e.target.value })}
                    className="text-sm font-medium bg-transparent outline-none w-[60%] border-b border-transparent focus:border-[#e8a33d]"
                  />
                  <div className="flex items-center gap-2">
                    <select 
                      value={p.status} 
                      onChange={e => updateProject(p.id, { status: e.target.value as Project["status"] })}
                      className="bg-[#12151b] font-mono text-[10px] uppercase text-[#8b93a6] p-1 rounded outline-none"
                    >
                      <option value="Planning">Plan</option>
                      <option value="Active">Active</option>
                      <option value="Done">Done</option>
                    </select>
                    <button onClick={() => deleteProject(p.id)} className="opacity-0 group-hover:opacity-100 text-[#8b93a6] hover:text-[#e2574c] transition-opacity"><Trash2 size={14}/></button>
                  </div>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <input 
                    type="range" min="0" max="100" step="5" value={p.progress}
                    onChange={e => updateProject(p.id, { progress: parseInt(e.target.value) })}
                    className="flex-1 accent-[#e8a33d] h-1.5 bg-[#12151b] rounded-full appearance-none cursor-pointer"
                  />
                  <span>{p.progress}%</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg lg:col-span-2 flex flex-col gap-4">
        <h3 className="font-serif text-lg font-semibold flex items-center gap-2"><BookOpen size={18} className="text-[#8b93a6]" /> Developer Notes</h3>
        <div className="grid sm:grid-cols-2 gap-4 flex-1">
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-[#8b93a6] ml-1">Today's Learning</label>
            <textarea className="w-full h-full min-h-[120px] bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#e8a33d] outline-none resize-none" value={notes.learning} onChange={e => setNotes({...notes, learning: e.target.value})} placeholder="What clicked today?" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-[#e2574c] ml-1">Mistakes & Fixes</label>
            <textarea className="w-full h-full min-h-[120px] bg-[#212836] border border-[#2c3444] rounded-xl p-3 text-sm focus:border-[#e2574c] outline-none resize-none" value={notes.mistakes} onChange={e => setNotes({...notes, mistakes: e.target.value})} placeholder="Log bugs and solutions here..." />
          </div>
        </div>
      </div>
    </div>
  );
}