"use client";

import { FormEvent, useState } from "react";
import {
  MAX_ESTIMATED_MINUTES,
  MIN_ESTIMATED_MINUTES,
  ROUTINE_CATEGORIES,
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  validateRoutineForm,
  type RoutineCategory,
  type RoutineDifficulty,
  type RoutineFormData,
} from "@/entities/routine";
import { useRoutines } from "@/widgets/routine-dashboard";
import styles from "./routine-form.module.css";

const DEFAULT_FORM: RoutineFormData = {
  title: "",
  category: "react",
  difficulty: "normal",
  estimatedMinutes: 30,
  description: "",
};

type RoutineFormFieldsProps = {
  mode: "create" | "edit";
  initialData: RoutineFormData;
  onSubmit: (data: RoutineFormData) => void;
  onCancel: () => void;
};

function RoutineFormFields({
  mode,
  initialData,
  onSubmit,
  onCancel,
}: RoutineFormFieldsProps) {
  const [formData, setFormData] = useState<RoutineFormData>(initialData);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateRoutineForm(formData);
    if (validationError) {
      setError(validationError);
      return;
    }

    onSubmit(formData);
  };

  return (
    <section className={styles.panel} aria-label="루틴 입력 폼">
      <div className={styles.header}>
        <h2 className={styles.heading}>
          {mode === "edit" ? "루틴 수정" : "새 루틴 추가"}
        </h2>
        <button type="button" className={styles.cancelLink} onClick={onCancel}>
          취소
        </button>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label className={styles.field}>
          <span>제목</span>
          <input
            type="text"
            value={formData.title}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, title: event.target.value }))
            }
            placeholder="예: React Hooks 복습"
          />
        </label>

        <label className={styles.field}>
          <span>카테고리</span>
          <select
            value={formData.category}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                category: event.target.value as RoutineCategory,
              }))
            }
          >
            {ROUTINE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {CATEGORY_LABELS[category]}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span>난이도</span>
          <select
            value={formData.difficulty}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                difficulty: event.target.value as RoutineDifficulty,
              }))
            }
          >
            {(Object.keys(DIFFICULTY_LABELS) as RoutineDifficulty[]).map(
              (difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {DIFFICULTY_LABELS[difficulty]}
                </option>
              ),
            )}
          </select>
        </label>

        <label className={styles.field}>
          <span>예상 시간 (분)</span>
          <input
            type="number"
            min={MIN_ESTIMATED_MINUTES}
            max={MAX_ESTIMATED_MINUTES}
            value={formData.estimatedMinutes}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                estimatedMinutes: Number(event.target.value),
              }))
            }
          />
        </label>

        <label className={styles.field}>
          <span>설명</span>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
            placeholder="학습 내용을 간단히 적어 주세요."
          />
        </label>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={styles.submitButton}>
          {mode === "edit" ? "수정 저장" : "루틴 추가"}
        </button>
      </form>
    </section>
  );
}

export function RoutineForm() {
  const {
    formMode,
    editingRoutineId,
    routines,
    addRoutine,
    updateRoutine,
    cancelForm,
    startCreateForm,
  } = useRoutines();

  if (!formMode) {
    return (
      <section className={styles.panel}>
        <div className={styles.idle}>
          <h2 className={styles.heading}>루틴 관리</h2>
          <p>새 학습 루틴을 추가하거나 선택한 루틴을 수정할 수 있습니다.</p>
          <button
            type="button"
            className={styles.submitButton}
            onClick={startCreateForm}
          >
            새 루틴 추가
          </button>
        </div>
      </section>
    );
  }

  const editingRoutine = routines.find(
    (routine) => routine.id === editingRoutineId,
  );

  if (formMode === "edit" && !editingRoutine) {
    return null;
  }

  const formKey =
    formMode === "edit" ? `edit-${editingRoutineId}` : "create";

  const initialData =
    formMode === "edit" && editingRoutine
      ? {
          title: editingRoutine.title,
          category: editingRoutine.category,
          difficulty: editingRoutine.difficulty,
          estimatedMinutes: editingRoutine.estimatedMinutes,
          description: editingRoutine.description,
        }
      : DEFAULT_FORM;

  return (
    <RoutineFormFields
      key={formKey}
      mode={formMode}
      initialData={initialData}
      onSubmit={(data) => {
        if (formMode === "edit" && editingRoutineId) {
          updateRoutine(editingRoutineId, data);
          return;
        }

        addRoutine(data);
      }}
      onCancel={cancelForm}
    />
  );
}
