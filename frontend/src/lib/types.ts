export type TaskStatus = "not_started" | "in_progress" | "waiting" | "done";
export type TimeCategory = "Study" | "Work" | "Administration" | "Health" | "Travel" | "Meals" | "Rest" | "Entertainment" | "Social" | "Other";

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
  dueDate: string;
  estimatedMinutes: number;
  actualMinutes: number;
  importance: boolean;
  urgency: boolean;
  priority: "low" | "medium" | "high";
  status: TaskStatus;
  notes: string;
}

export interface DailyBlock {
  id: string;
  date: string;
  title: string;
  start: string;
  end: string;
  kind: "focus" | "break" | "buffer";
  taskId?: string;
  completed: boolean;
}

export interface WeeklyOutcome {
  id: string;
  week: string;
  goal: string;
  description: string;
  importance: boolean;
  priority: "low" | "medium" | "high";
  plannedHours: number;
  actualHours: number;
  progress: number;
  status: "planned" | "active" | "done";
}

export interface TimeEntry {
  id: string;
  date: string;
  start: string;
  end: string;
  durationMinutes: number;
  activity: string;
  category: TimeCategory;
  focus: "deep" | "shallow" | "unfocused";
  notes: string;
}

export interface Distraction {
  id: string;
  text: string;
  createdAt: string;
  actionRequired: boolean;
  plannedMinutes: number;
  lostMinutes: number;
  status: "open" | "handled" | "dismissed";
  notes: string;
}

export interface WeeklyReview {
  id: string;
  week: string;
  answers: string[];
  createdAt: string;
}

export interface AppSettings {
  theme: "dark" | "light";
  sidebarCollapsed: boolean;
}

export interface AppState {
  version: number;
  tasks: Task[];
  dailyBlocks: DailyBlock[];
  weeklyOutcomes: WeeklyOutcome[];
  timeEntries: TimeEntry[];
  distractions: Distraction[];
  weeklyReviews: WeeklyReview[];
  settings: AppSettings;
}

const localDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const todayIso = () => localDate(new Date());
export const weekKey = (date = new Date()) => {
  const d = new Date(date);
  const monday = new Date(d);
  const day = d.getDay() || 7;
  monday.setDate(d.getDate() - day + 1);
  return localDate(monday);
};
export const uid = () => crypto.randomUUID();

export function quadrant(task: Pick<Task, "importance" | "urgency">) {
  if (task.importance && task.urgency) return "Q1";
  if (task.importance && !task.urgency) return "Q2";
  if (!task.importance && task.urgency) return "Q3";
  return "Q4";
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const hours = Math.floor(minutes / 60);
  const remainder = Math.round(minutes % 60);
  return remainder ? `${hours}h ${remainder}m` : `${hours}h`;
}

export function makeSeedState(): AppState {
  const today = todayIso();
  const week = weekKey();
  return {
    version: 1,
    tasks: [
      { id: uid(), title: "Shape the week around one clear outcome", description: "Review the active commitments and decide what matters most.", category: "Work", createdAt: new Date().toISOString(), dueDate: today, estimatedMinutes: 45, actualMinutes: 0, importance: true, urgency: true, priority: "high", status: "in_progress", notes: "Protect a quiet first block." },
      { id: uid(), title: "Read and annotate research notes", description: "Turn the open questions into a short decision memo.", category: "Study", createdAt: new Date().toISOString(), dueDate: today, estimatedMinutes: 60, actualMinutes: 0, importance: true, urgency: false, priority: "medium", status: "not_started", notes: "Schedule for deep work." },
      { id: uid(), title: "Triage inbox", description: "Close loops without letting the inbox become the day.", category: "Administration", createdAt: new Date().toISOString(), dueDate: today, estimatedMinutes: 25, actualMinutes: 20, importance: false, urgency: true, priority: "low", status: "done", notes: "Batch at 16:30." },
    ],
    dailyBlocks: [
      { id: uid(), date: today, title: "Deep work · weekly direction", start: "09:00", end: "10:30", kind: "focus", completed: false },
      { id: uid(), date: today, title: "Reset / walk", start: "10:30", end: "10:45", kind: "break", completed: false },
      { id: uid(), date: today, title: "Admin batch", start: "16:30", end: "17:00", kind: "buffer", completed: false },
    ],
    weeklyOutcomes: [
      { id: uid(), week, goal: "Ship the first useful version", description: "Move the core idea from notes into a simple, testable experience.", importance: true, priority: "high", plannedHours: 8, actualHours: 3.5, progress: 44, status: "active" },
      { id: uid(), week, goal: "Protect energy for focused work", description: "Keep mornings intentional and make recovery visible.", importance: true, priority: "medium", plannedHours: 4, actualHours: 2, progress: 50, status: "active" },
    ],
    timeEntries: [
      { id: uid(), date: today, start: "08:30", end: "09:15", durationMinutes: 45, activity: "Weekly planning", category: "Work", focus: "deep", notes: "Mapped the critical path." },
      { id: uid(), date: today, start: "12:30", end: "13:00", durationMinutes: 30, activity: "Lunch and reset", category: "Meals", focus: "unfocused", notes: "" },
    ],
    distractions: [
      { id: uid(), text: "Notification loop", createdAt: new Date().toISOString(), actionRequired: false, plannedMinutes: 0, lostMinutes: 12, status: "handled", notes: "Batch notifications." },
    ],
    weeklyReviews: [],
    settings: { theme: "dark", sidebarCollapsed: false },
  };
}
