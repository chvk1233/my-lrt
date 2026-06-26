import { ROUTINE_CATEGORIES } from "./categories";
import type {
  CategoryFilter,
  CategoryStats,
  LearningRoutine,
  RoutineFormData,
} from "./types";

export const MIN_ESTIMATED_MINUTES = 10;
export const MAX_ESTIMATED_MINUTES = 90;
export const STORAGE_KEY = "lrt-routines";

export function filterByCategory(
  routines: LearningRoutine[],
  category: CategoryFilter,
): LearningRoutine[] {
  if (category === "all") {
    return routines;
  }

  return routines.filter((routine) => routine.category === category);
}

export function calcCompletionRate(routines: LearningRoutine[]): number {
  if (routines.length === 0) {
    return 0;
  }

  const completedCount = routines.filter((routine) => routine.completed).length;
  return Math.round((completedCount / routines.length) * 100);
}

export function calcStatsByCategory(
  routines: LearningRoutine[],
): CategoryStats[] {
  return ROUTINE_CATEGORIES.map((category) => {
    const categoryRoutines = routines.filter(
      (routine) => routine.category === category,
    );
    const completedRoutines = categoryRoutines.filter(
      (routine) => routine.completed,
    );

    return {
      category,
      total: categoryRoutines.length,
      completed: completedRoutines.length,
      completionRate: calcCompletionRate(categoryRoutines),
      totalEstimatedMinutes: categoryRoutines.reduce(
        (sum, routine) => sum + routine.estimatedMinutes,
        0,
      ),
      completedEstimatedMinutes: completedRoutines.reduce(
        (sum, routine) => sum + routine.estimatedMinutes,
        0,
      ),
    };
  }).filter((stats) => stats.total > 0);
}

export function createRoutine(
  data: RoutineFormData,
  completed = false,
): LearningRoutine {
  return {
    id: crypto.randomUUID(),
    title: data.title.trim(),
    category: data.category,
    difficulty: data.difficulty,
    estimatedMinutes: data.estimatedMinutes,
    description: data.description.trim(),
    completed,
  };
}

export function validateRoutineForm(data: RoutineFormData): string | null {
  if (!data.title.trim()) {
    return "제목을 입력해 주세요.";
  }

  if (
    data.estimatedMinutes < MIN_ESTIMATED_MINUTES ||
    data.estimatedMinutes > MAX_ESTIMATED_MINUTES
  ) {
    return `예상 시간은 ${MIN_ESTIMATED_MINUTES}~${MAX_ESTIMATED_MINUTES}분 사이여야 합니다.`;
  }

  return null;
}

export function loadRoutinesFromStorage(
  fallback: LearningRoutine[],
): LearningRoutine[] {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return fallback;
    }

    const parsed = JSON.parse(stored) as LearningRoutine[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return fallback;
    }

    return parsed;
  } catch {
    return fallback;
  }
}

export function saveRoutinesToStorage(routines: LearningRoutine[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(routines));
}
