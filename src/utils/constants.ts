import type { Category, Task } from '../types';

export const XP_REWARDS: Record<Category, number> = {
  prayer: 5, campusx: 20, coding: 25, project: 40, revision: 15, exercise: 10,
  college: 10, notes: 5, github: 15, family: 5, sleep: 5
};

export const MOTIVATIONS = [
  "Consistency beats intensity.",
  "One lecture. One project. One commit.",
  "Understand first. Finish second.",
  "Debug your mindset, compile your future.",
];

export const getDefaultTasks = (): Task[] => [
  { id: '1', label: "Fajr & Morning Routine", cat: "prayer", prio: "red", done: false, time: "06:00" },
  { id: '2', label: "College Classes (MPCA)", cat: "college", prio: "red", done: false, time: "09:00" },
  { id: '3', label: "Zuhr Prayer", cat: "prayer", prio: "red", done: false, time: "14:00" },
  { id: '4', label: "CampusX Lecture", cat: "campusx", prio: "red", done: false, time: "15:00" },
  { id: '5', label: "Coding Practice", cat: "coding", prio: "red", done: false, time: "17:00" },
  { id: '6', label: "Exercise / Walk", cat: "exercise", prio: "yellow", done: false, time: "18:30" },
  { id: '7', label: "Project Development", cat: "project", prio: "yellow", done: false, time: "19:30" },
  { id: '8', label: "GitHub Commit", cat: "github", prio: "red", done: false, time: "21:00" },
  { id: '9', label: "Revision & Notes", cat: "revision", prio: "yellow", done: false, time: "21:30" },
  { id: '10', label: "Sleep target (7.5 hrs)", cat: "sleep", prio: "green", done: false, time: "22:30" },
];