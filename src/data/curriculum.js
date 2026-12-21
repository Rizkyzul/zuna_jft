import lessonsData from './lessons.json';
import testsData from './tests.json';
import reviewsData from './reviews.json';
import resourcesData from './resources.json';
import { SCHEDULE_WEEKS } from './bekal.js';

export const LESSONS = lessonsData;
export const TESTS = testsData;
export const REVIEWS = reviewsData;
export const OFFICIAL_RESOURCES = resourcesData;

export const LESSON_BY_DAY = new Map(LESSONS.map((l) => [l.day, l]));
export const TEST_BY_DAY = new Map(TESTS.map((t) => [t.day, t]));
export const TEST_BY_ID = new Map(TESTS.map((t) => [t.id, t]));
export const REVIEW_BY_DAY = new Map(REVIEWS.map((r) => [r.day, r]));

export const ALL_VOCAB = LESSONS.flatMap((lesson) =>
  lesson.vocab.map((v, idx) => ({
    ...v,
    id: `d${lesson.day}:${v.jp}`,
    day: lesson.day,
    week: lesson.week,
    level: lesson.level,
    levelLabel: lesson.levelLabel,
    chapterLabel: lesson.chapterLabel,
    idx,
  }))
);

export function getDayEntry(dayNum) {
  const n = Number(dayNum);
  if (LESSON_BY_DAY.has(n)) return { type: 'lesson', item: LESSON_BY_DAY.get(n) };
  if (TEST_BY_DAY.has(n)) return { type: 'test', item: TEST_BY_DAY.get(n) };
  if (REVIEW_BY_DAY.has(n)) return { type: 'review', item: REVIEW_BY_DAY.get(n) };
  return null;
}

export function getNextIncompleteDay(completedDays = {}) {
  for (let d = 1; d <= 65; d += 1) {
    if (!completedDays[d]) return d;
  }
  return 65;
}

export function getWeekMeta(dayNum) {
  return SCHEDULE_WEEKS.find((w) => w.days.includes(Number(dayNum))) || SCHEDULE_WEEKS[0];
}

export function getLevelStats(completedDays = {}) {
  const groups = {
    pemula: { label: 'Pemula (A1)', weeks: 'Pekan 1–4', done: 0, total: 20 },
    dasar1: { label: 'Dasar 1 (A2)', weeks: 'Pekan 5–8', done: 0, total: 20 },
    dasar2: { label: 'Dasar 2 (A2)', weeks: 'Pekan 9–12', done: 0, total: 20 },
    ulasan: { label: 'Ulasan & Simulasi', weeks: 'Pekan 13', done: 0, total: 5 },
  };
  for (const w of SCHEDULE_WEEKS) {
    for (const d of w.days) {
      if (completedDays[d]) groups[w.level].done += 1;
    }
  }
  return groups;
}
