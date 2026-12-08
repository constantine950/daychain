export type Kind = "task" | "routine";

export type Task = {
  id: string;
  title: string;
  duration: number;
  kind?: Kind;
  fixedTime?: string;
};

export type NewTask = {
  title: string;
  duration: number;
  kind: Kind;
  fixedTime?: string;
};

export type DayPlan = {
  startTime: string;
  tasks: Task[];
};

export type Store = {
  onboarded: boolean;
  breakMin: number;
  template: DayPlan;
  overrides: Record<string, DayPlan>;
  completed: Record<string, string[]>;
};

export type ScheduledTask = Task & {
  start: number;
  end: number;
  gap: number;
  conflict: boolean;
};
