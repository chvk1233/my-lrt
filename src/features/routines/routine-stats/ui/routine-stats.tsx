"use client";

import { getCategoryLabel } from "@/entities/routine";
import { useRoutines } from "@/widgets/routine-dashboard";
import styles from "./routine-stats.module.css";

export function RoutineStats() {
  const { routines, completionRate, categoryStats } = useRoutines();

  const completedCount = routines.filter((routine) => routine.completed).length;
  const totalEstimatedMinutes = routines.reduce(
    (sum, routine) => sum + routine.estimatedMinutes,
    0,
  );
  const completedEstimatedMinutes = routines
    .filter((routine) => routine.completed)
    .reduce((sum, routine) => sum + routine.estimatedMinutes, 0);

  return (
    <section className={styles.panel} aria-label="학습 진행률 통계">
      <h2 className={styles.heading}>오늘의 진행률</h2>

      <div className={styles.summary}>
        <div className={styles.rateCircle}>
          <span className={styles.rateValue}>{completionRate}%</span>
          <span className={styles.rateLabel}>전체 완료</span>
        </div>

        <div className={styles.summaryText}>
          <p>
            <strong>{completedCount}</strong> / {routines.length}개 완료
          </p>
          <p>
            예상 시간 <strong>{completedEstimatedMinutes}</strong> /{" "}
            {totalEstimatedMinutes}분
          </p>
        </div>
      </div>

      <div className={styles.progressBar} aria-hidden="true">
        <div
          className={styles.progressFill}
          style={{ width: `${completionRate}%` }}
        />
      </div>

      {categoryStats.length > 0 && (
        <div className={styles.categoryStats}>
          <h3>카테고리별 진행률</h3>
          <ul>
            {categoryStats.map((stats) => (
              <li key={stats.category} className={styles.categoryItem}>
                <div className={styles.categoryHeader}>
                  <span>{getCategoryLabel(stats.category)}</span>
                  <span>
                    {stats.completed}/{stats.total} ({stats.completionRate}%)
                  </span>
                </div>
                <div className={styles.categoryBar}>
                  <div
                    className={styles.categoryBarFill}
                    style={{ width: `${stats.completionRate}%` }}
                  />
                </div>
                <p className={styles.categoryMinutes}>
                  예상 시간 {stats.completedEstimatedMinutes} /{" "}
                  {stats.totalEstimatedMinutes}분
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
