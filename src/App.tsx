import { useState } from 'react';
import { startOfWeek, addDays, differenceInDays } from 'date-fns';
import { Settings as SettingsIcon, LayoutDashboard, Target, Trophy, Activity, BarChart2, ClipboardCheck } from 'lucide-react';
import { useLedger } from './hooks/useLedger';
import { DateStrip } from './components/DateStrip';
import { TaskProtocol } from './components/TaskProtocol';
import { DashboardSidebar } from './components/DashboardSidebar';
import { NotesAndProjects } from './components/NotesAndProjects';
import { SettingsView } from './components/SettingsView';
import { AnalyticsView } from './components/AnalyticsView';
import { ReviewView } from './components/ReviewView';
import { MOTIVATIONS } from './utils/routines';

type ViewState = 'dashboard' | 'settings' | 'analytics' | 'review';

export default function App() {
  const {
    mounted, activeDate, setActiveDate, activeDateKey, 
    globalXp, campusX, setCampusX,
    settings, setSettings, notes, updateNotes, toggleTask, addTask, deleteTask, updateTask, completeLecture, undoLecture, projects, addProject, updateProject, deleteProject, activeTasks, logs,
    reviews, saveReview, intelligence
  } = useLedger();

  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  const today = new Date();

const weekStart = startOfWeek(today, { weekStartsOn: 1 });
const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

const targetDate = settings.targetJobDate
  ? new Date(settings.targetJobDate)
  : new Date(today.getFullYear() + 1, 0, 1);

const daysUntilJan = differenceInDays(targetDate, today);

const currentLevel = Math.floor(globalXp / 100) + 1;
const xpProgress = globalXp % 100;

  if (!mounted) return <div className="min-h-screen bg-[#12151b]" />;

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_20%_-10%,_#1a2029_0%,_#12151b_55%)] text-[#eef1f6] font-sans selection:bg-[#e8a33d] selection:text-black pb-8">
      <div className="max-w-[1200px] mx-auto px-4 py-8 flex flex-col min-h-[calc(100vh-4rem)]">
        
        {/* --- HEADER --- */}
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[11px] tracking-widest uppercase text-[#e8a33d] mb-2 flex items-center gap-2">
              <Activity size={14} /> Phase 1 · AI/ML Job-Ready Track
            </div>
            <div className="flex items-center gap-3">
              <h1 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight">Weekly Ledger</h1>
              
              {/* Navigation Bar */}
              <div className="flex gap-2 mt-2 ml-2 bg-[#1b212b] p-1 border border-[#2c3444] rounded-xl shadow-lg">
                <button onClick={() => setCurrentView('dashboard')} className={`p-2 rounded-lg transition-colors ${currentView === 'dashboard' ? 'bg-[#2c3444] text-[#5fb3a3]' : 'text-[#8b93a6] hover:text-[#eef1f6]'}`} title="Dashboard">
                  <LayoutDashboard size={18} />
                </button>
                <button onClick={() => setCurrentView('analytics')} className={`p-2 rounded-lg transition-colors ${currentView === 'analytics' ? 'bg-[#2c3444] text-[#e8a33d]' : 'text-[#8b93a6] hover:text-[#eef1f6]'}`} title="Analytics & Calendar">
                  <BarChart2 size={18} />
                </button>
                <button onClick={() => setCurrentView('review')} className={`p-2 rounded-lg transition-colors ${currentView === 'review' ? 'bg-[#2c3444] text-[#49b08a]' : 'text-[#8b93a6] hover:text-[#eef1f6]'}`} title="Weekly Review">
                  <ClipboardCheck size={18} />
                </button>
                <button onClick={() => setCurrentView('settings')} className={`p-2 rounded-lg transition-colors ${currentView === 'settings' ? 'bg-[#2c3444] text-[#eef1f6]' : 'text-[#8b93a6] hover:text-[#eef1f6]'}`} title="Settings">
                  <SettingsIcon size={18} />
                </button>
              </div>

            </div>
            <p className="text-[#8b93a6] mt-2 italic flex items-center gap-2"><Target size={14}/> {MOTIVATIONS[new Date().getDate() % MOTIVATIONS.length]}</p>
          </div>
          

          <div className="flex items-center gap-4">

  {/* Goal Countdown */}
  <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-4 flex items-center gap-4 w-[250px] h-[100px] shadow-lg">
    <div className="bg-[#e8a33d]/20 text-[#e8a33d] p-3 rounded-xl">
      <Target size={24} />
    </div>

    <div className="flex-1">
      <p className="text-xs uppercase tracking-wider text-[#8b93a6]">
        Goal Countdown
      </p>

      <h2 className="text-2xl font-bold text-[#e8a33d] leading-none mt-1">
        {daysUntilJan}
      </h2>

      <p className="text-xs text-[#8b93a6] mt-1">
        Days Remaining
      </p>
    </div>
  </div>

  {/* XP Card */}
  <div className="bg-[#1b212b] border border-[#2c3444] rounded-2xl p-4 flex items-center gap-4 w-[250px] h-[100px] shadow-lg">
    <div className="bg-[#e8a33d]/20 text-[#e8a33d] p-3 rounded-xl">
      <Trophy size={24} />
    </div>

    <div className="flex-1">
      <div className="text-sm font-medium">
        Level {currentLevel}
      </div>

      <div className="flex items-center gap-2 mt-1 text-xs text-[#8b93a6] font-mono">
        <div className="h-1.5 flex-1 bg-[#12151b] rounded-full overflow-hidden">
          <div
            style={{ width: `${xpProgress}%` }}
            className="h-full bg-[#e8a33d] transition-all duration-500"
          />
        </div>

        <span>{xpProgress}/100</span>
      </div>
    </div>
  </div>

</div>
        </header>

        {/* --- MAIN CONTENT --- */}
        <main className="flex-1">
          {currentView === 'settings' && <SettingsView settings={settings} setSettings={setSettings} campusX={campusX} setCampusX={setCampusX} />}
          {currentView === 'analytics' && <AnalyticsView logs={logs} globalXp={globalXp} campusX={campusX} setActiveDate={setActiveDate} goToDashboard={() => setCurrentView('dashboard')} />}
          {currentView === 'review' && <ReviewView logs={logs} reviews={reviews} saveReview={saveReview} />}

          {currentView === 'dashboard' && (
            <>
              <DateStrip weekDays={weekDays} activeDateKey={activeDateKey} setActiveDate={setActiveDate} />
              <div className="grid lg:grid-cols-3 gap-6">
                <TaskProtocol
    activeDate={activeDate}
    activeTasks={activeTasks}
    toggleTask={toggleTask}
    intelligence={intelligence}
    addTask={addTask}
    deleteTask={deleteTask}
    updateTask={updateTask}
/>
                <DashboardSidebar campusX={campusX} setCampusX={setCampusX} completeLecture={completeLecture} undoLecture={undoLecture} />
              </div>
              <NotesAndProjects projects={projects} addProject={addProject} updateProject={updateProject} deleteProject={deleteProject} notes={notes} setNotes={updateNotes} />
            </>
          )}
        </main>

        {/* --- FOOTER --- */}
        <footer className="mt-16 pt-8 border-t border-[#2c3444] text-center">
          <p className="font-mono text-xs text-[#8b93a6]">
            &copy; {new Date().getFullYear()} AI/ML Ledger. Developed by <span className="text-[#e8a33d] font-semibold tracking-wide">Sajid Jamal</span>.
          </p>
        </footer>

      </div>
    </div>
  );
}