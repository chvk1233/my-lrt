export type RoutineCategory =
  | "react"
  | "nextjs"
  | "css"
  | "typescript"
  | "review";

export type RoutineDifficulty = "easy" | "normal" | "hard";

export type LearningRoutine = {
  id: string;
  title: string;
  category: RoutineCategory;
  difficulty: RoutineDifficulty;
  estimatedMinutes: number;
  description: string;
  completed: boolean;
};

export type CategoryFilter = "all" | RoutineCategory;

export type RoutineFormData = {
  title: string;
  category: RoutineCategory;
  difficulty: RoutineDifficulty;
  estimatedMinutes: number;
  description: string;
};

export type CategoryStats = {
  category: RoutineCategory;
  total: number;
  completed: number;
  completionRate: number;
  totalEstimatedMinutes: number;
  completedEstimatedMinutes: number;
};
