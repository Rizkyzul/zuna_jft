import { useCallback, useEffect, useState } from 'react';
import {
  loadStorage,
  saveStorage,
  applyVocabReview,
  toggleDayComplete,
  saveTestAttempt,
  markActivity,
  exportProgressJson,
  importProgressJson,
  resetStorageData,
} from '../lib/storage.js';

export function useAppStore() {
  const [data, setData] = useState(() => loadStorage());
  const [storageWarning, setStorageWarning] = useState(null);

  useEffect(() => {
    const theme = data.settings?.theme || 'system';
    const root = document.documentElement;
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && Boolean(mq?.matches));
      root.classList.toggle('dark', dark);
    };
    apply();
    if (theme === 'system' && mq?.addEventListener) {
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }
    return undefined;
  }, [data.settings?.theme]);

  useEffect(() => {
    const res = saveStorage(data);
    setStorageWarning(res.ok ? null : res.error);
  }, [data]);

  const updateSettings = useCallback((patch) => {
    setData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...(typeof patch === 'function' ? patch(prev.settings) : patch),
      },
    }));
  }, []);

  const toggleDayCheck = useCallback((dayNum, key) => {
    setData((prev) => {
      const cur = prev.dayChecks?.[dayNum] || {};
      const next = { ...cur, [key]: !cur[key] };
      return markActivity({
        ...prev,
        dayChecks: { ...(prev.dayChecks || {}), [dayNum]: next },
      });
    });
  }, []);

  const setDayDraft = useCallback((dayNum, patch) => {
    setData((prev) => ({
      ...prev,
      dayDrafts: {
        ...(prev.dayDrafts || {}),
        [dayNum]: { ...(prev.dayDrafts?.[dayNum] || {}), ...patch },
      },
    }));
  }, []);

  const completeDay = useCallback((dayNum, quickTestScore = null, quickTestTotal = 5) => {
    setData((prev) => toggleDayComplete(prev, dayNum, quickTestScore, quickTestTotal));
  }, []);

  const reviewVocab = useCallback((vocabKey, quality) => {
    setData((prev) => applyVocabReview(prev, vocabKey, quality));
  }, []);

  const recordVoicePractice = useCallback(() => {
    setData((prev) =>
      markActivity({
        ...prev,
        voicePracticeCount: (prev.voicePracticeCount || 0) + 1,
      })
    );
  }, []);

  const recordTestAttempt = useCallback((testId, result) => {
    setData((prev) => saveTestAttempt(prev, testId, result));
  }, []);

  const saveWeakReview = useCallback((testId, qNums) => {
    setData((prev) => ({
      ...prev,
      weakReview: { ...(prev.weakReview || {}), [testId]: qNums },
    }));
  }, []);

  const saveKatakanaBest = useCallback((score, total = 46) => {
    setData((prev) => {
      if (score < (prev.katakanaBest?.score || 0)) return prev;
      return markActivity({
        ...prev,
        katakanaBest: { score, total, date: new Date().toISOString() },
      });
    });
  }, []);

  const saveManualScore = useCallback((testId, sections, maxTotal = 16) => {
    const total = (sections.A || 0) + (sections.B || 0) + (sections.C || 0) + (sections.D || 0);
    const result = {
      date: new Date().toISOString(),
      sections,
      total,
      maxTotal,
      manual: true,
    };
    setData((prev) => saveTestAttempt(prev, testId, result));
  }, []);

  const updateSsw = useCallback((patch) => {
    setData((prev) => ({
      ...prev,
      ssw: {
        ...(prev.ssw || { track: 'agriculture', checks: {}, targetJftDate: '', targetSkillDate: '' }),
        ...(typeof patch === 'function' ? patch(prev.ssw || {}) : patch),
      },
    }));
  }, []);

  const toggleSswCheck = useCallback((itemId) => {
    setData((prev) => {
      const cur = prev.ssw || { track: 'agriculture', checks: {}, targetJftDate: '', targetSkillDate: '', skillBest: {} };
      return markActivity({
        ...prev,
        ssw: {
          ...cur,
          checks: { ...(cur.checks || {}), [itemId]: !cur.checks?.[itemId] },
        },
      });
    });
  }, []);

  const saveSswSkillBest = useCallback((scopeId, score, total) => {
    setData((prev) => {
      const cur = prev.ssw || { track: 'agriculture', checks: {}, targetJftDate: '', targetSkillDate: '', skillBest: {} };
      const prevBest = cur.skillBest?.[scopeId]?.score || 0;
      const nextBest = Math.max(prevBest, score);
      return markActivity({
        ...prev,
        ssw: {
          ...cur,
          skillBest: {
            ...(cur.skillBest || {}),
            [scopeId]: { score: nextBest, total, lastScore: score, date: new Date().toISOString() },
          },
        },
      }, 2);
    });
  }, []);

  const exportJson = useCallback(() => exportProgressJson(data), [data]);

  const importJson = useCallback((text) => {
    const next = importProgressJson(text);
    setData(next);
    return next;
  }, []);

  const resetAll = useCallback(() => {
    setData(resetStorageData());
  }, []);

  return {
    data,
    settings: data.settings,
    storageWarning,
    updateSettings,
    toggleDayCheck,
    setDayDraft,
    completeDay,
    reviewVocab,
    recordVoicePractice,
    recordTestAttempt,
    saveWeakReview,
    saveKatakanaBest,
    saveManualScore,
    updateSsw,
    toggleSswCheck,
    saveSswSkillBest,
    exportJson,
    importJson,
    resetAll,
  };
}
