import type { CategoryFilter, RoutineCategory } from "./types";

export type CategoryMeta = {
  value: CategoryFilter;
  label: string;
};

export const CATEGORY_LABELS: Record<RoutineCategory, string> = {
  react: "React",
  nextjs: "Next.js",
  css: "CSS",
  typescript: "TypeScript",
  review: "복습",
};

export const DIFFICULTY_LABELS: Record<
  import("./types").RoutineDifficulty,
  string
> = {
  easy: "쉬움",
  normal: "보통",
  hard: "어려움",
};

export const CATEGORY_FILTERS: CategoryMeta[] = [
  { value: "all", label: "전체" },
  { value: "react", label: CATEGORY_LABELS.react },
  { value: "nextjs", label: CATEGORY_LABELS.nextjs },
  { value: "css", label: CATEGORY_LABELS.css },
  { value: "typescript", label: CATEGORY_LABELS.typescript },
  { value: "review", label: CATEGORY_LABELS.review },
];

export const ROUTINE_CATEGORIES: RoutineCategory[] = [
  "react",
  "nextjs",
  "css",
  "typescript",
  "review",
];

export function getCategoryLabel(category: RoutineCategory): string {
  return CATEGORY_LABELS[category];
}
