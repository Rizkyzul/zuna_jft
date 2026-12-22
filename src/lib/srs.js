// Sistem Spaced Repetition (SRS) mengikuti ritme PDF: ulang besok (+1), +3 hari, +7 hari, +14, +30.
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysKey(days, fromDate = new Date()) {
  const dt = new Date(fromDate);
  dt.setDate(dt.getDate() + days);
  return getTodayKey(dt);
}

export function getDateKeyOffset(daysAgo = 0) {
  return addDaysKey(-daysAgo);
}

export function makeVocabKey(day, jp) {
  return `d${day}:${jp}`;
}

export function updateVocabSrs(prevStat, quality = 'good', nowDate = new Date()) {
  // quality: 'again' (0), 'hard' (same/1), 'good' (+1), 'easy' (+2)
  const prev = prevStat || {
    box: 0,
    correct: 0,
    wrong: 0,
    lastReviewed: null,
    nextDue: getTodayKey(nowDate),
    hardFlag: false,
  };

  let nextBox = prev.box || 0;
  let correct = prev.correct || 0;
  let wrong = prev.wrong || 0;
  let hardFlag = Boolean(prev.hardFlag);

  if (quality === 'again') {
    nextBox = 1; // ulang besok
    wrong += 1;
    hardFlag = true;
  } else if (quality === 'hard') {
    nextBox = Math.max(1, Math.min(2, nextBox));
    correct += 1;
    hardFlag = true;
  } else if (quality === 'good') {
    nextBox = Math.min(5, nextBox + 1);
    correct += 1;
    if (nextBox >= 3) hardFlag = false;
  } else if (quality === 'easy') {
    nextBox = Math.min(5, nextBox + 2);
    correct += 1;
    hardFlag = false;
  }

  const interval = INTERVAL_DAYS[nextBox] ?? 1;
  return {
    box: nextBox,
    correct,
    wrong,
    lastReviewed: nowDate.toISOString(),
    nextDue: addDaysKey(interval, nowDate),
    hardFlag,
  };
}

export function isVocabDue(stat, todayKey = getTodayKey()) {
  if (!stat) return false;
  if (!stat.nextDue) return false;
  return stat.nextDue <= todayKey;
}

export function isVocabMastered(stat) {
  return (stat?.box || 0) >= 3;
}

function parseLocalKey(dateKey) {
  const [y, m, d] = String(dateKey).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/**
 * Hitung apakah di antara prevKey (eksklusif) dan todayKey (inklusif)
 * terdapat hari kerja (Sen–Jum) yang terlewat.
 * Sabtu & Minggu memang libur sesuai jadwal PDF, jadi TIDAK memutus streak!
 */
export function hasMissedWeekday(prevKey, todayKey) {
  const start = parseLocalKey(prevKey);
  const end = parseLocalKey(todayKey);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return true;
  if (end <= start) return false;
  const cursor = new Date(start);
  cursor.setDate(cursor.getDate() + 1);
  while (cursor < end) {
    const dow = cursor.getDay(); // 0=Min, 6=Sab
    if (dow !== 0 && dow !== 6) {
      return true;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return false;
}

export function updateDailyStreak(prevStreakObj, todayKey = getTodayKey()) {
  const prev = prevStreakObj || { current: 0, best: 0, lastDate: null };
  if (prev.lastDate === todayKey) return prev;
  if (!prev.lastDate) {
    return { current: 1, best: Math.max(prev.best || 0, 1), lastDate: todayKey };
  }
  const missed = hasMissedWeekday(prev.lastDate, todayKey);
  const nextCurrent = missed ? 1 : (prev.current || 0) + 1;
  return {
    current: nextCurrent,
    best: Math.max(prev.best || 0, nextCurrent),
    lastDate: todayKey,
  };
}

const MONTH_SHORT_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAY_NAME_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/**
 * Geser tanggal mulai ke hari kerja (Sen–Jum) jika jatuh pada Sabtu/Minggu.
 */
export function getStudyDateForDay(startDateIso, dayNum) {
  if (!startDateIso) return null;
  const base = parseLocalKey(startDateIso);
  if (Number.isNaN(base.getTime())) return null;
  // Jika startDate adalah Sabtu/Minggu, maju ke Senin
  while (base.getDay() === 0 || base.getDay() === 6) {
    base.setDate(base.getDate() + 1);
  }
  let added = 0;
  const target = Math.max(0, Number(dayNum) - 1);
  while (added < target) {
    base.setDate(base.getDate() + 1);
    if (base.getDay() !== 0 && base.getDay() !== 6) {
      added += 1;
    }
  }
  return {
    date: base,
    dayName: DAY_NAME_ID[base.getDay()],
    shortLabel: `${base.getDate()} ${MONTH_SHORT_ID[base.getMonth()]}`,
    fullLabel: `${DAY_NAME_ID[base.getDay()]}, ${base.getDate()} ${MONTH_SHORT_ID[base.getMonth()]} ${base.getFullYear()}`,
  };
}

export function getWeekRangeLabel(startDateIso, weekNum) {
  const firstDay = (weekNum - 1) * 5 + 1;
  const lastDay = weekNum * 5;
  const a = getStudyDateForDay(startDateIso, firstDay);
  const b = getStudyDateForDay(startDateIso, lastDay);
  if (!a || !b) return null;
  return `${a.shortLabel}–${b.shortLabel}`;
}

export function normalizeJpText(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[\s\u3000。、！？!?・.,'"「」『』（）()〜~]/g, '')
    .trim();
}

export function checkSpeechOrTypedAnswer(input, expectedList = []) {
  const normIn = normalizeJpText(input);
  if (!normIn) return false;
  return expectedList.some((exp) => {
    const normExp = normalizeJpText(exp);
    if (!normExp) return false;
    return normIn === normExp || normIn.includes(normExp) || (normExp.length >= 3 && normExp.includes(normIn) && normIn.length >= normExp.length - 1);
  });
}

export function formatTimer(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
