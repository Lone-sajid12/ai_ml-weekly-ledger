export type Category = "prayer" | "college" | "campusx" | "coding" | "notes" | "revision" | "github" | "project" | "exercise" | "family" | "sleep";
export type Priority = "red" | "yellow" | "green";

export interface Task {
    id: string;

    label: string;

    time?: string;

    done: boolean;

    cat: Category;

    prio: Priority;
}
export interface RoutineTemplate {
    id: string;

    label: string;

    time?: string;

    cat: Category;

    prio: Priority;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  progress: number;
  status: "Planning" | "Active" | "Paused" | "Done";
  githubLink?: string;
  startDate?: string;
}

export interface LedgerNotes {
  learning: string;
  mistakes: string;
  improve: string;
  plan: string;
}

export interface CampusXState {
  courseName: string;
  currentTopic: string;
  currentWeek: number;
  currentLecture: number;
  totalLectures: number;
}

export interface AppSettings {
  targetJobDate: string;
  fajrTime: string;
  zuhrTime: string;
  collegeStart: string;
  collegeEnd: string;

  weekdayRoutine: RoutineTemplate[];
  weekendRoutine: RoutineTemplate[];
}

export interface DailyLog {
  dateKey: string;
  tasks: Task[];
  notes: LedgerNotes;
  xpEarned: number;
}

export interface WeeklyReviewData {
  weekKey: string; // e.g., "2026-W28"
  wins: string;
  mistakes: string;
  lessons: string;
  goals: string;
  completionRate: number;
  xpEarned: number;
}
