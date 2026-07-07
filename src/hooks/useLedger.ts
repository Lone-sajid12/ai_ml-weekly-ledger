import { useState, useEffect, useMemo } from "react";
import { format, subDays } from "date-fns";
import type {
  DailyLog,
  Task,
  Project,
  CampusXState,
  AppSettings,
  WeeklyReviewData
} from "../types";
import {XP_REWARDS } from "../utils/routines";

export function useLedger() {
  const [mounted, setMounted] = useState(false);
  const [activeDate, setActiveDate] = useState<Date>(new Date());
  const activeDateKey = format(activeDate, "yyyy-MM-dd");

  const [globalXp, setGlobalXp] = useState(0);
  const [projects, setProjects] = useState<Project[]>([]);
  
  const [campusX, setCampusX] = useState<CampusXState>({
    courseName: "AI/ML Job-Ready Track", currentTopic: "Python Fundamentals",
    currentWeek: 1, currentLecture: 0, totalLectures: 0,
  });

 const DEFAULT_SETTINGS: AppSettings = {
  targetJobDate: "2026-12-31",
  fajrTime: "05:00",
  zuhrTime: "13:15",
  collegeStart: "09:00",
  collegeEnd: "14:00",
  weekdayRoutine: [],
  weekendRoutine: [],
};
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const [logs, setLogs] = useState<Record<string, DailyLog>>({});
  const [reviews, setReviews] = useState<Record<string, WeeklyReviewData>>({});

  useEffect(() => {
    const saved = localStorage.getItem("ai-ledger-v6");
    if (saved) {
      const data = JSON.parse(saved);
      setGlobalXp(data.globalXp || 0);
      setProjects(data.projects || []);
      setCampusX(data.campusX ?? {
    courseName: "Not Selected",
    currentTopic: "Not Selected",
    currentLecture: 0,
    totalLectures: 0
});
     
    setSettings(data.settings ?? DEFAULT_SETTINGS);
      setLogs(data.logs || {});
      setReviews(data.reviews || {});
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem("ai-ledger-v6", JSON.stringify({ globalXp, projects, campusX, settings, logs, reviews }));
  }, [globalXp, projects, campusX, settings, logs, reviews, mounted]);

  const activeLog: DailyLog = logs[activeDateKey] || {
  dateKey: activeDateKey,
  tasks: [],
  notes: {
    learning: "",
    mistakes: "",
    improve: "",
    plan: "",
  },
  xpEarned: 0,
};

  const toggleTask = (taskId: string) => {
  const updatedTasks = activeLog.tasks.map(task => {
    if (task.id === taskId) {
      const reward = XP_REWARDS[task.cat] || 5;

      if (!task.done) {
        setGlobalXp(prev => prev + reward);
      } else {
        setGlobalXp(prev => Math.max(0, prev - reward));
      }

      return {
        ...task,
        done: !task.done,
      };
    }

    return task;
  });

  setLogs(prev => ({
    ...prev,
    [activeDateKey]: {
      ...activeLog,
      tasks: updatedTasks,
    },
  }));
};

const updateNotes = (newNotes: Partial<DailyLog["notes"]>) => {
  setLogs(prev => ({
    ...prev,
    [activeDateKey]: {
      ...activeLog,
      notes: {
        ...activeLog.notes,
        ...newNotes,
      },
    },
  }));
};

const addTask = (newTask: Task) => {
  setLogs(prev => ({
    ...prev,
    [activeDateKey]: {
      ...activeLog,
      tasks: [...activeLog.tasks, newTask],
    },
  }));
};

const deleteTask = (taskId: string) => {
  setLogs(prev => ({
    ...prev,
    [activeDateKey]: {
      ...activeLog,
      tasks: activeLog.tasks.filter(task => task.id !== taskId),
    },
  }));
};

const updateTask = (
  taskId: string,
  updates: Partial<Task>
) => {
  setLogs(prev => ({
    ...prev,
    [activeDateKey]: {
      ...activeLog,
      tasks: activeLog.tasks.map(task =>
        task.id === taskId
          ? { ...task, ...updates }
          : task
      ),
    },
  }));
};
  // --- CRUD Operations ---
  const addProject = (name: string) => setProjects(prev => [...prev, { id: Math.random().toString(36).substring(2, 9), name, progress: 0, status: "Planning" }]);
  const updateProject = (id: string, updates: Partial<Project>) => setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  const deleteProject = (id: string) => setProjects(prev => prev.filter(p => p.id !== id));
  const completeLecture = () => { if (campusX.currentLecture < campusX.totalLectures) { setCampusX(prev => ({ ...prev, currentLecture: prev.currentLecture + 1 })); setGlobalXp(prev => prev + 20); } };
  const undoLecture = () => { if (campusX.currentLecture > 0) { setCampusX(prev => ({ ...prev, currentLecture: prev.currentLecture - 1 })); setGlobalXp(prev => Math.max(0, prev - 20)); } };
  const saveReview = (weekKey: string, data: WeeklyReviewData) => setReviews(prev => ({ ...prev, [weekKey]: data }));

  // --- 🧠 AI INTELLIGENCE ENGINE ---
  const intelligence = useMemo(() => {
    const insights: string[] = [];
    const reminders: string[] = [];
    const yesterdayLog = logs[format(subDays(new Date(), 1), 'yyyy-MM-dd')];

    if (yesterdayLog) {
      if (yesterdayLog.tasks.some(t => t.cat === 'github' && !t.done)) reminders.push("GitHub commit missing from yesterday.");
      if (yesterdayLog.tasks.some(t => t.cat === 'coding' && !t.done)) reminders.push("Coding practice missed yesterday. Keep your streak alive!");
      if (yesterdayLog.tasks.filter(t => t.done).length < (yesterdayLog.tasks.length / 2)) reminders.push("You completed less than 50% of your routine yesterday.");
    } else {
      reminders.push("No data logged for yesterday. Remember to check in daily!");
    }

    const past7DaysLogs = Array.from({length: 7}).map((_, i) => logs[format(subDays(new Date(), i), 'yyyy-MM-dd')]).filter(Boolean);
    if (past7DaysLogs.length >= 3) {
      let totalCompleted = 0;
      past7DaysLogs.forEach(l => totalCompleted += l.tasks.filter(t => t.done).length);
      insights.push(`Consistent effort! You've completed ${totalCompleted} tasks over the last 7 days.`);
    } else {
      insights.push("Build your data! Log more days to generate deeper AI performance insights.");
    }

    if (campusX.totalLectures > 0) {
      const pct = Math.round((campusX.currentLecture / campusX.totalLectures) * 100);
      insights.push(`You are ${pct}% through your ${campusX.courseName} module. Great progress!`);
    }

    return { insights, reminders };
  }, [logs, campusX]);

  return {
    mounted, activeDate, setActiveDate, activeDateKey,
    globalXp, campusX, setCampusX, settings, setSettings,
    activeTasks: activeLog.tasks, notes: activeLog.notes, toggleTask, updateNotes,
    projects, addProject, updateProject, deleteProject,
    completeLecture, undoLecture,
    logs, reviews, saveReview, intelligence,addTask,deleteTask,updateTask
  };
}