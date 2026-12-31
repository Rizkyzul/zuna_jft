import { getTodayKey, updateDailyStreak, updateVocabSrs } from './srs.js';

const STORAGE_KEY = 'zuna-jft:v1';

function getDefaultData() {
  return {
    version: 1,
    settings: {
      theme: 'system', // 'light' | 'dark' | 'system'
      speechRate: 0.85,
      speechLang: 'ja-JP',
      showReading: true,
      showRomaji: false,
      soundEnabled: true,
      startDate: '', // YYYY-MM-DD — mengubah tanggal ini TIDAK menghapus progres!
      onboardingDone: false,
      studySchedule: {
        s1Start: '13:00',
        s1Minutes: 120,
        s2Start: '19:00',
        s2Minutes: 120,
        tz: 'WIB',
      },
    },
    completedDays: {}, // { [dayNum]: { completedAt, quickTestScore, quickTestTotal } }
    dayChecks: {}, // { [dayNum]: { step1: bool, step2: bool, step3: bool, step4: bool, step5: bool, step6: bool, review1: bool, review2: bool } }
    dayDrafts: {}, // { [dayNum]: { a: '', b: '', c: '', evidence: '', d: '' } }
    vocabStats: {}, // { ["d1:おはよう"]: { box, correct, wrong, lastReviewed, nextDue, hardFlag } }
    testResults: {}, // { ["tes-1"]: { first: { date, sections: {A,B,C,D}, total, maxTotal, answers, flagged, durationSec }, best: number, attempts: [] } }
    weakReview: {}, // { ["tes-1"]: [qNum, ...] }
    katakanaBest: { score: 0, total: 46, date: null },
    ssw: {
      track: 'agriculture', // salah satu dari 16 id di ALL_16_SSW_SECTORS
      checks: {}, // { [itemId]: bool }
      targetJftDate: '',
      targetSkillDate: '',
      skillBest: {}, // { [scopeId]: { score, total, date } }
    },
    streak: { current: 0, best: 0, lastDate: null },
    voicePracticeCount: 0,
    activityLog: {}, // { ["2026-12-22"]: count }
  };
}

export function loadStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    const parsed = JSON.parse(raw);
    const base = getDefaultData();
    return {
      ...base,
      ...parsed,
      settings: {
        ...base.settings,
        ...(parsed.settings || {}),
        studySchedule: { ...base.settings.studySchedule, ...(parsed.settings?.studySchedule || {}) },
      },
      streak: { ...base.streak, ...(parsed.streak || {}) },
      katakanaBest: { ...base.katakanaBest, ...(parsed.katakanaBest || {}) },
      ssw: {
        ...base.ssw,
        ...(parsed.ssw || {}),
        checks: { ...(parsed.ssw?.checks || {}) },
        skillBest: { ...(parsed.ssw?.skillBest || {}) },
      },
    };
  } catch {
    return getDefaultData();
  }
}

export function saveStorage(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { ok: true };
  } catch {
    return { ok: false, error: 'Gagal menyimpan progres ke penyimpanan browser.' };
  }
}

export function markActivity(prev, count = 1) {
  const today = getTodayKey();
  return {
    ...prev,
    streak: updateDailyStreak(prev.streak, today),
    activityLog: {
      ...(prev.activityLog || {}),
      [today]: ((prev.activityLog || {})[today] || 0) + count,
    },
  };
}

export function applyVocabReview(prev, vocabKey, quality) {
  const nextStat = updateVocabSrs(prev.vocabStats?.[vocabKey], quality);
  return markActivity({
    ...prev,
    vocabStats: {
      ...(prev.vocabStats || {}),
      [vocabKey]: nextStat,
    },
  });
}

export function toggleDayComplete(prev, dayNum, quickTestScore = null, quickTestTotal = 5) {
  const nextCompleted = { ...(prev.completedDays || {}) };
  if (nextCompleted[dayNum] && quickTestScore === null) {
    delete nextCompleted[dayNum];
    return { ...prev, completedDays: nextCompleted };
  }
  const existing = nextCompleted[dayNum] || {};
  nextCompleted[dayNum] = {
    completedAt: new Date().toISOString(),
    quickTestScore: quickTestScore !== null ? quickTestScore : existing.quickTestScore ?? null,
    quickTestTotal,
  };
  return markActivity({ ...prev, completedDays: nextCompleted }, 2);
}

export function saveTestAttempt(prev, testId, result) {
  const existing = prev.testResults?.[testId];
  const isFirst = !existing?.first;
  const attempts = [...(existing?.attempts || []), result].slice(-10);
  const nextBest = Math.max(existing?.best || 0, result.total);
  const nextTestResults = {
    ...(prev.testResults || {}),
    [testId]: {
      first: isFirst ? result : existing.first,
      latest: result,
      best: nextBest,
      attempts,
    },
  };
  return markActivity({ ...prev, testResults: nextTestResults }, 5);
}

export function exportProgressJson(data) {
  return JSON.stringify(data, null, 2);
}

export function importProgressJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Format JSON tidak valid.');
  }
  const base = getDefaultData();
  return {
    ...base,
    ...parsed,
    settings: { ...base.settings, ...(parsed.settings || {}) },
    streak: { ...base.streak, ...(parsed.streak || {}) },
  };
}

export function resetStorageData() {
  const fresh = getDefaultData();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    // ignore
  }
  return fresh;
}
