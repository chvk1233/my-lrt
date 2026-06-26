"use client";

import { CATEGORY_FILTERS } from "@/entities/routine";
import { useRoutines } from "@/widgets/routine-dashboard";
import styles from "./category-tabs.module.css";

export function CategoryTabs() {
  const { selectedCategory, setSelectedCategory } = useRoutines();

  return (
    <nav className={styles.tabs} aria-label="카테고리 필터">
      {CATEGORY_FILTERS.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={`${styles.tab} ${
            selectedCategory === filter.value ? styles.active : ""
          }`}
          onClick={() => setSelectedCategory(filter.value)}
          aria-pressed={selectedCategory === filter.value}
        >
          {filter.label}
        </button>
      ))}
    </nav>
  );
}
