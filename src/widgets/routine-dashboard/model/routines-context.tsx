"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  MOCK_ROUTINES,
  calcCompletionRate,
  calcStatsByCategory,
  createRoutine,
  filterByCategory,
  loadRoutinesFromStorage,
  saveRoutinesToStorage,
  type CategoryFilter,
  type CategoryStats,
  type LearningRoutine,
  type RoutineFormData,
} from "@/entities/routine";

type FormMode = "create" | "edit" | null;

type RoutinesContextValue = {
  routines: LearningRoutine[];
  selectedCategory: CategoryFilter;
  selectedRoutineId: string | null;
  formMode: FormMode;
  editingRoutineId: string | null;
  filteredRoutines: LearningRoutine[];
  selectedRoutine: LearningRoutine | null;
  completionRate: number;
  categoryStats: CategoryStats[];
  setSelectedCategory: (category: CategoryFilter) => void;
  selectRoutine: (id: string) => void;
  toggleRoutineCompleted: (id: string) => void;
  addRoutine: (data: RoutineFormData) => void;
  updateRoutine: (id: string, data: RoutineFormData) => void;
  deleteRoutine: (id: string) => void;
  startCreateForm: () => void;
  startEditForm: (id: string) => void;
  cancelForm: () => void;
};

const RoutinesContext = createContext<RoutinesContextValue | null>(null);

export function RoutinesProvider({ children }: { children: ReactNode }) {
  const [routines, setRoutines] = useState<LearningRoutine[]>(MOCK_ROUTINES);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [selectedRoutineId, setSelectedRoutineId] = useState<string | null>(
    null,
  );
  const [formMode, setFormMode] = useState<FormMode>(null);
  const [editingRoutineId, setEditingRoutineId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = loadRoutinesFromStorage(MOCK_ROUTINES);
    // localStorage hydration on client mount
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional client-only restore
    setRoutines(stored);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    saveRoutinesToStorage(routines);
  }, [routines, isHydrated]);

  const filteredRoutines = useMemo(
    () => filterByCategory(routines, selectedCategory),
    [routines, selectedCategory],
  );

  const selectedRoutine = useMemo(
    () => routines.find((routine) => routine.id === selectedRoutineId) ?? null,
    [routines, selectedRoutineId],
  );

  const completionRate = useMemo(
    () => calcCompletionRate(routines),
    [routines],
  );

  const categoryStats = useMemo(
    () => calcStatsByCategory(routines),
    [routines],
  );

  const selectRoutine = useCallback((id: string) => {
    setSelectedRoutineId(id);
    setFormMode(null);
    setEditingRoutineId(null);
  }, []);

  const toggleRoutineCompleted = useCallback((id: string) => {
    setRoutines((prev) =>
      prev.map((routine) =>
        routine.id === id
          ? { ...routine, completed: !routine.completed }
          : routine,
      ),
    );
  }, []);

  const addRoutine = useCallback((data: RoutineFormData) => {
    const newRoutine = createRoutine(data);
    setRoutines((prev) => [newRoutine, ...prev]);
    setSelectedRoutineId(newRoutine.id);
    setFormMode(null);
    setEditingRoutineId(null);
  }, []);

  const updateRoutine = useCallback((id: string, data: RoutineFormData) => {
    setRoutines((prev) =>
      prev.map((routine) =>
        routine.id === id
          ? {
              ...routine,
              title: data.title.trim(),
              category: data.category,
              difficulty: data.difficulty,
              estimatedMinutes: data.estimatedMinutes,
              description: data.description.trim(),
            }
          : routine,
      ),
    );
    setSelectedRoutineId(id);
    setFormMode(null);
    setEditingRoutineId(null);
  }, []);

  const deleteRoutine = useCallback((id: string) => {
    setRoutines((prev) => prev.filter((routine) => routine.id !== id));
    setSelectedRoutineId((prev) => (prev === id ? null : prev));
    setEditingRoutineId((prev) => {
      if (prev === id) {
        setFormMode(null);
        return null;
      }
      return prev;
    });
  }, []);

  const startCreateForm = useCallback(() => {
    setFormMode("create");
    setEditingRoutineId(null);
  }, []);

  const startEditForm = useCallback((id: string) => {
    setFormMode("edit");
    setEditingRoutineId(id);
    setSelectedRoutineId(id);
  }, []);

  const cancelForm = useCallback(() => {
    setFormMode(null);
    setEditingRoutineId(null);
  }, []);

  const value = useMemo(
    () => ({
      routines,
      selectedCategory,
      selectedRoutineId,
      formMode,
      editingRoutineId,
      filteredRoutines,
      selectedRoutine,
      completionRate,
      categoryStats,
      setSelectedCategory,
      selectRoutine,
      toggleRoutineCompleted,
      addRoutine,
      updateRoutine,
      deleteRoutine,
      startCreateForm,
      startEditForm,
      cancelForm,
    }),
    [
      routines,
      selectedCategory,
      selectedRoutineId,
      formMode,
      editingRoutineId,
      filteredRoutines,
      selectedRoutine,
      completionRate,
      categoryStats,
      selectRoutine,
      toggleRoutineCompleted,
      addRoutine,
      updateRoutine,
      deleteRoutine,
      startCreateForm,
      startEditForm,
      cancelForm,
    ],
  );

  return (
    <RoutinesContext.Provider value={value}>{children}</RoutinesContext.Provider>
  );
}

export function useRoutines() {
  const context = useContext(RoutinesContext);

  if (!context) {
    throw new Error("useRoutines must be used within RoutinesProvider");
  }

  return context;
}
