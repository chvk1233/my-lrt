"use client";

import {
  DIFFICULTY_LABELS,
  getCategoryLabel,
  type LearningRoutine,
} from "@/entities/routine";
import { useRoutines } from "@/widgets/routine-dashboard";
import styles from "./routine-list.module.css";

type RoutineCardProps = {
  routine: LearningRoutine;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onToggleCompleted: (id: string) => void;
};

function RoutineCard({
  routine,
  isSelected,
  onSelect,
  onToggleCompleted,
}: RoutineCardProps) {
  return (
    <article
      className={`${styles.card} ${isSelected ? styles.selected : ""} ${
        routine.completed ? styles.completed : ""
      }`}
      onClick={() => onSelect(routine.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(routine.id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
    >
      <div className={styles.cardHeader}>
        <label
          className={styles.checkboxLabel}
          onClick={(event) => event.stopPropagation()}
        >
          <input
            type="checkbox"
            checked={routine.completed}
            onChange={() => onToggleCompleted(routine.id)}
            aria-label={`${routine.title} 완료`}
          />
          <span className={styles.checkboxText}>완료</span>
        </label>
        <span className={styles.badge}>{getCategoryLabel(routine.category)}</span>
      </div>

      <h3 className={styles.title}>{routine.title}</h3>

      <div className={styles.meta}>
        <span>{DIFFICULTY_LABELS[routine.difficulty]}</span>
        <span>{routine.estimatedMinutes}분</span>
      </div>
    </article>
  );
}

export function RoutineList() {
  const {
    filteredRoutines,
    selectedRoutineId,
    selectRoutine,
    toggleRoutineCompleted,
  } = useRoutines();

  if (filteredRoutines.length === 0) {
    return (
      <div className={styles.empty}>
        <p>선택한 카테고리에 루틴이 없습니다.</p>
      </div>
    );
  }

  return (
    <section className={styles.list} aria-label="학습 루틴 목록">
      {filteredRoutines.map((routine) => (
        <RoutineCard
          key={routine.id}
          routine={routine}
          isSelected={selectedRoutineId === routine.id}
          onSelect={selectRoutine}
          onToggleCompleted={toggleRoutineCompleted}
        />
      ))}
    </section>
  );
}
