"use client";

import {
  DIFFICULTY_LABELS,
  getCategoryLabel,
} from "@/entities/routine";
import { useRoutines } from "@/widgets/routine-dashboard";
import styles from "./routine-detail.module.css";

export function RoutineDetail() {
  const {
    selectedRoutine,
    toggleRoutineCompleted,
    startEditForm,
    deleteRoutine,
  } = useRoutines();

  if (!selectedRoutine) {
    return (
      <section className={styles.panel}>
        <div className={styles.empty}>
          <h2 className={styles.heading}>루틴 상세</h2>
          <p>목록에서 루틴을 선택하면 상세 정보가 표시됩니다.</p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.panel} aria-label="선택된 루틴 상세">
      <div className={styles.header}>
        <h2 className={styles.heading}>루틴 상세</h2>
        <span
          className={`${styles.status} ${
            selectedRoutine.completed ? styles.statusDone : styles.statusPending
          }`}
        >
          {selectedRoutine.completed ? "완료" : "진행 중"}
        </span>
      </div>

      <h3 className={styles.title}>{selectedRoutine.title}</h3>

      <dl className={styles.details}>
        <div className={styles.row}>
          <dt>카테고리</dt>
          <dd>{getCategoryLabel(selectedRoutine.category)}</dd>
        </div>
        <div className={styles.row}>
          <dt>난이도</dt>
          <dd>{DIFFICULTY_LABELS[selectedRoutine.difficulty]}</dd>
        </div>
        <div className={styles.row}>
          <dt>예상 시간</dt>
          <dd>{selectedRoutine.estimatedMinutes}분</dd>
        </div>
      </dl>

      <div className={styles.description}>
        <h4>설명</h4>
        <p>{selectedRoutine.description}</p>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => toggleRoutineCompleted(selectedRoutine.id)}
        >
          {selectedRoutine.completed ? "미완료로 변경" : "완료 처리"}
        </button>
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={() => startEditForm(selectedRoutine.id)}
        >
          수정
        </button>
        <button
          type="button"
          className={styles.dangerButton}
          onClick={() => deleteRoutine(selectedRoutine.id)}
        >
          삭제
        </button>
      </div>
    </section>
  );
}
