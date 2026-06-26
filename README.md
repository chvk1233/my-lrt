# 개인 학습 루틴 트래커 (LRT)

Learning Routine Tracker는 하루 학습 루틴을 카테고리별로 확인하고, 완료 상태와 진행률을 관리하는 React/Next.js 클라이언트 앱입니다.

## 기술 스택

- Next.js (App Router)
- TypeScript
- React Context
- CSS Modules
- localStorage (데이터 영속화)

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 프로젝트 구조

```
app/                              # Next.js 라우트
src/
  entities/routine/                 # 도메인 타입, mock data, 순수 유틸
  features/routines/
    category-tabs/                  # 카테고리 필터
    routine-list/                   # 루틴 목록
    routine-detail/                 # 상세 정보 / 완료 / 수정 / 삭제
    routine-form/                   # 추가·수정 폼
    routine-stats/                  # 전체·카테고리별 진행률
  widgets/routine-dashboard/        # 상태 Provider + 화면 조립
```

## 주요 기능

- 학습 루틴 목록 표시
- 카테고리 필터 (전체, React, Next.js, CSS, TypeScript, 복습)
- 완료 체크박스 / 완료 버튼으로 상태 변경
- 전체 진행률 및 카테고리별 진행률 표시
- 루틴 클릭 시 상세 정보 표시
- 새 루틴 추가 (제목, 카테고리, 난이도, 예상 시간, 설명)
- 루틴 수정 / 삭제
- localStorage에 데이터 저장 (새로고침 후에도 유지)

## 상태 설계

- `routines`: 전체 학습 루틴 목록
- `selectedCategory`: 현재 선택 카테고리
- `selectedRoutineId`: 현재 선택 루틴 ID
- `filteredRoutines`, `selectedRoutine`, `completionRate`: 계산값 (`useMemo`)
- 폼 입력값: `routine-form` 내부 local state

## 테스트 체크리스트

| 항목 | 확인 방법 |
|------|-----------|
| 카테고리 클릭 시 목록 변경 | 탭 클릭 후 목록 개수/내용 확인 |
| 완료 버튼 클릭 시 진행률 변경 | 체크박스 또는 상세의 완료 처리 클릭 |
| 루틴 클릭 시 상세 정보 변경 | 목록 카드 클릭 후 우측 상세 패널 확인 |
| 새 루틴 추가 시 목록 반영 | 폼 작성 후 추가, 목록 상단에 표시 확인 |
| 빈 제목 입력 차단 | 제목 없이 제출 시 에러 메시지 확인 |

## mock data 조건

- 루틴 10개
- 카테고리 5종 (react, nextjs, css, typescript, review)
- 완료/미완료 혼합
- 예상 시간 10~90분

## 빌드

```bash
npm run build
npm start
```

## 구현 기능 목록

| 구분 | 기능 | 구현 위치 | 비고 |
|------|------|-----------|------|
| 필수 | 학습 루틴 목록 표시 | `features/routines/routine-list` | `filteredRoutines` 렌더 |
| 필수 | 카테고리 필터 | `features/routines/category-tabs` | 전체 + 5개 카테고리 탭, 활성 탭 강조 |
| 필수 | 완료 상태 변경 | `routine-list`(체크박스), `routine-detail`(완료 버튼) | 토글 시 진행률 즉시 반영 |
| 필수 | 전체 진행률 계산/표시 | `features/routines/routine-stats` | `calcCompletionRate`로 계산 |
| 필수 | 루틴 상세 정보 표시 | `features/routines/routine-detail` | 선택 루틴 클릭 시 갱신 |
| 필수 | 새 루틴 추가 폼 | `features/routines/routine-form` | 전체 필드 입력 + 검증 |
| 확장 | 루틴 수정 | `routine-detail`(수정 버튼) → `routine-form` | 폼 모드 전환 |
| 확장 | 루틴 삭제 | `features/routines/routine-detail` | 삭제 시 선택 해제 |
| 확장 | 카테고리별 진행률/예상시간 통계 | `features/routines/routine-stats` | `calcStatsByCategory`로 계산 |
| 확장 | localStorage 영속화 | `widgets/routine-dashboard` | 새로고침 후에도 데이터 유지 |
| 검증 | 빈 제목 입력 차단 | `entities/routine/lib` (`validateRoutineForm`) | 에러 메시지 표시 |
| 검증 | 예상 시간 범위 검증 (10~90분) | `entities/routine/lib` (`validateRoutineForm`) | 범위 밖 입력 차단 |

## 상태 설계표

| 상태 | 타입 | 소유 위치 | 종류 | 설명 |
|------|------|-----------|------|------|
| `routines` | `LearningRoutine[]` | `RoutinesProvider` | state | 전체 학습 루틴 목록 (mock data 초기값 + localStorage 동기화) |
| `selectedCategory` | `CategoryFilter` | `RoutinesProvider` | state | 현재 선택된 카테고리 (`all` 포함) |
| `selectedRoutineId` | `string \| null` | `RoutinesProvider` | state | 현재 선택된 루틴 ID |
| `formMode` | `"create" \| "edit" \| null` | `RoutinesProvider` | state | 폼 표시 모드 |
| `editingRoutineId` | `string \| null` | `RoutinesProvider` | state | 수정 중인 루틴 ID |
| `filteredRoutines` | `LearningRoutine[]` | `RoutinesProvider` | 계산값 (`useMemo`) | `routines` + `selectedCategory`로 필터링 |
| `selectedRoutine` | `LearningRoutine \| null` | `RoutinesProvider` | 계산값 (`useMemo`) | `selectedRoutineId`로 조회 |
| `completionRate` | `number` | `RoutinesProvider` | 계산값 (`useMemo`) | 전체 완료율(%) |
| `categoryStats` | `CategoryStats[]` | `RoutinesProvider` | 계산값 (`useMemo`) | 카테고리별 진행률·예상시간 통계 |
| 폼 입력값 (`formData`) | `RoutineFormData` | `routine-form` 내부 | local state | 폼 컴포넌트 내부에서만 관리 |
