import type { RoutineTemplate } from "../types";

// Generates a unique ID for new tasks
export const generateId = () => Math.random().toString(36).substring(2, 9);

export const WEEKDAY_ROUTINE: RoutineTemplate[] = [
  { id: generateId(), label: "Fajr & Morning Routine", cat: "prayer", prio: "red", time: "06:00" },
  { id: generateId(), label: "MPCA Classes", cat: "college", prio: "red", time: "09:00" },
  { id: generateId(), label: "Zuhr Prayer", cat: "prayer", prio: "red", time: "14:00" },
  { id: generateId(), label: "CampusX Lecture", cat: "campusx", prio: "red", time: "15:00" },
  { id: generateId(), label: "C Programming / Turbo C++ Practice", cat: "coding", prio: "red", time: "17:00" },
  { id: generateId(), label: "Exercise / Walk", cat: "exercise", prio: "yellow", time: "18:30" },
  { id: generateId(), label: "Project Work", cat: "project", prio: "yellow", time: "19:30" },
  { id: generateId(), label: "GitHub Commit", cat: "github", prio: "red", time: "21:00" },
  { id: generateId(), label: "Revision & Notes", cat: "revision", prio: "yellow", time: "21:30" },
  { id: generateId(), label: "Sleep target (7.5 hrs)", cat: "sleep", prio: "green", time: "22:30" },
];

export const WEEKEND_ROUTINE: RoutineTemplate[] = [
  { id: generateId(), label: "Fajr & Morning Routine", cat: "prayer", prio: "red", time: "06:00" },
  { id: generateId(), label: "Deep Work: CampusX Mini-Project", cat: "project", prio: "red", time: "10:00" },
  { id: generateId(), label: "Zuhr Prayer", cat: "prayer", prio: "red", time: "14:00" },
  { id: generateId(), label: "Weekly Review & Planning", cat: "notes", prio: "yellow", time: "16:00" },
  { id: generateId(), label: "Family / Free Time", cat: "family", prio: "green", time: "18:00" },
  { id: generateId(), label: "Sleep target", cat: "sleep", prio: "green", time: "22:30" },
];

export const getRoutineForDay = (date: Date): RoutineTemplate[] => {
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  if (day === 0 || day === 6) return WEEKEND_ROUTINE;
  return WEEKDAY_ROUTINE;
};

export const XP_REWARDS = {
  prayer: 5, campusx: 20, coding: 15, project: 30, revision: 10, exercise: 10,
  college: 5, notes: 5, github: 10, family: 5, sleep: 5
};

export const MOTIVATIONS = [
  "Understand first. Finish second.",
  "Consistency beats intensity.",
  "One lecture every day.",
  "Small progress is still progress.",
  "Ship projects, not excuses."
];