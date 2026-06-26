"use client";

import { CategoryTabs } from "@/features/routines/category-tabs";
import { RoutineDetail } from "@/features/routines/routine-detail";
import { RoutineForm } from "@/features/routines/routine-form";
import { RoutineList } from "@/features/routines/routine-list";
import { RoutineStats } from "@/features/routines/routine-stats";
import { RoutinesProvider } from "../model/routines-context";
import styles from "./routine-dashboard.module.css";

function RoutineDashboardContent() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Learning Routine Tracker</p>
          <h1 className={styles.title}>개인 학습 루틴 트래커</h1>
          <p className={styles.subtitle}>
            카테고리별 학습 루틴을 관리하고 오늘의 진행률을 확인하세요.
          </p>
        </div>
      </header>

      <RoutineStats />

      <CategoryTabs />

      <div className={styles.content}>
        <div className={styles.listColumn}>
          <RoutineList />
        </div>
        <div className={styles.sideColumn}>
          <RoutineDetail />
          <RoutineForm />
        </div>
      </div>
    </div>
  );
}

export function RoutineDashboard() {
  return (
    <RoutinesProvider>
      <RoutineDashboardContent />
    </RoutinesProvider>
  );
}
