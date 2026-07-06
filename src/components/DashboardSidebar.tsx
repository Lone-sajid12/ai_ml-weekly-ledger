import { BookOpen,Target, Circle, Plus, Minus } from 'lucide-react';
import type { CampusXState } from '../types';

interface SidebarProps {
  campusX: CampusXState;
  setCampusX: (c: CampusXState) => void;
  completeLecture: () => void;
  undoLecture: () => void;
}

export function DashboardSidebar({ campusX, setCampusX, completeLecture, undoLecture }: SidebarProps) {
  // Real math for progress
  const progressPct = campusX.totalLectures > 0 
    ? Math.round((campusX.currentLecture / campusX.totalLectures) * 100) 
    : 0;

  const isSetup = campusX.totalLectures > 0;

  return (
    <div className="space-y-6">
      {/* 🚀 Real CampusX Tracker */}
      <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#5fb3a3] opacity-[0.03] rounded-bl-full pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-lg font-semibold flex items-center gap-2">
            <BookOpen size={18} className="text-[#5fb3a3]" /> CampusX
          </h3>
          {isSetup && <span className="font-mono text-xs text-[#5fb3a3] bg-[#5fb3a3]/10 px-2 py-1 rounded">{progressPct}% Total</span>}
        </div>

        {!isSetup ? (
          <div className="text-sm text-[#8b93a6] text-center p-4 bg-[#212836] rounded-xl border border-dashed border-[#2c3444]">
            Total lectures not set.<br/>Click the gear icon (top right) to configure your course.
          </div>
        ) : (
          <>
            <div className="mb-4 space-y-3">
              <div>
                <label className="text-[10px] text-[#8b93a6] font-mono uppercase mb-1 block">Current Topic</label>
                <input 
                  value={campusX.currentTopic}
                  onChange={(e) => setCampusX({...campusX, currentTopic: e.target.value})}
                  className="w-full bg-transparent border-b border-[#2c3444] focus:border-[#e8a33d] text-[#eef1f6] pb-1 outline-none font-medium"
                  placeholder="e.g. Python Functions"
                />
              </div>
              <div className="flex gap-4">
                 <div className="flex-1">
                   <label className="text-[10px] text-[#8b93a6] font-mono uppercase mb-1 block">Current Week</label>
                   <input 
                     type="number" value={campusX.currentWeek} min="1"
                     onChange={(e) => setCampusX({...campusX, currentWeek: parseInt(e.target.value) || 1})}
                     className="w-full bg-[#212836] border border-[#2c3444] rounded-lg p-2 text-sm focus:border-[#e8a33d] outline-none text-[#eef1f6]"
                   />
                 </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-[#8b93a6] font-mono mb-1 items-center">
                <span>Lec {campusX.currentLecture} / {campusX.totalLectures}</span>
                <div className="flex gap-1">
                  <button onClick={undoLecture} disabled={campusX.currentLecture === 0} className="p-1 hover:text-[#e2574c] disabled:opacity-30"><Minus size={14}/></button>
                  <button onClick={completeLecture} disabled={campusX.currentLecture >= campusX.totalLectures} className="p-1 text-[#5fb3a3] hover:text-[#49b08a] disabled:opacity-30"><Plus size={14}/></button>
                </div>
              </div>
              <div className="h-1.5 w-full bg-[#12151b] rounded-full overflow-hidden mb-3">
                <div className="h-full bg-[#5fb3a3] transition-all duration-500" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Smart Goals - Now pulls from real state */}
      <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-5 shadow-lg">
        <h3 className="font-serif text-lg font-semibold mb-4 flex items-center gap-2">
          <Target size={18} className="text-[#d9a441]" /> Smart Goals
        </h3>
        {isSetup && campusX.currentTopic ? (
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3 text-[#eef1f6]"><Circle size={16} className="text-[#8b93a6] flex-shrink-0"/> Finish {campusX.currentTopic} module</li>
            <li className="flex gap-3 text-[#eef1f6]"><Circle size={16} className="text-[#8b93a6] flex-shrink-0"/> Complete Week {campusX.currentWeek} assignments</li>
          </ul>
        ) : (
          <div className="text-xs text-[#8b93a6] text-center">Configure CampusX to auto-generate goals.</div>
        )}
      </div>
    </div>
  );
}