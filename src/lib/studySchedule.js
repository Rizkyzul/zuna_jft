// Helpers for user-customizable study hours & proportional step intervals

export const DEFAULT_STUDY_SCHEDULE = {
  s1Start: '13:00',
  s1Minutes: 120,
  s2Start: '19:00',
  s2Minutes: 120,
  tz: 'WIB',
};

export const SCHEDULE_PRESETS = [
  { id: 'default', label: 'Siang & Malam (13.00 / 19.00 · 2+2 jam)', s1Start: '13:00', s1Minutes: 120, s2Start: '19:00', s2Minutes: 120 },
  { id: 'worker', label: 'Pagi & Malam (07.00 / 20.00 · 2+2 jam)', s1Start: '07:00', s1Minutes: 120, s2Start: '20:00', s2Minutes: 120 },
  { id: 'afternoon', label: 'Sore & Malam (16.30 / 20.30 · 1.5+1.5 jam)', s1Start: '16:30', s1Minutes: 90, s2Start: '20:30', s2Minutes: 90 },
  { id: 'lite', label: 'Santai Malam (19.00 / 20.15 · 1+1 jam)', s1Start: '19:00', s1Minutes: 60, s2Start: '20:15', s2Minutes: 60 },
];

function parseMinutes(hhmm = '13:00') {
  const [h, m] = String(hhmm).split(':').map((n) => parseInt(n, 10) || 0);
  return ((h % 24) * 60 + (m % 60) + 1440) % 1440;
}

function fmtDot(totalMins) {
  const m = ((Math.round(totalMins) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
}

export function getPeriodLabel(hhmm) {
  const h = Math.floor(parseMinutes(hhmm) / 60);
  if (h < 11) return 'Pagi';
  if (h < 15) return 'Siang';
  if (h < 18) return 'Sore';
  return 'Malam';
}

export function buildStudySchedule(raw = {}) {
  const cfg = { ...DEFAULT_STUDY_SCHEDULE, ...(raw || {}) };
  const s1Start = parseMinutes(cfg.s1Start);
  const s1Dur = Math.max(30, Math.min(240, Number(cfg.s1Minutes) || 120));
  const s2Start = parseMinutes(cfg.s2Start);
  const s2Dur = Math.max(30, Math.min(240, Number(cfg.s2Minutes) || 120));
  const tz = cfg.tz || 'WIB';

  const range = (base, aRatio, bRatio, total) =>
    `${fmtDot(base + aRatio * total)}–${fmtDot(base + bRatio * total)} ${tz}`;
  const shortRange = (base, total) => `${fmtDot(base)}–${fmtDot(base + total)}`;

  return {
    cfg,
    s1Period: getPeriodLabel(cfg.s1Start),
    s2Period: getPeriodLabel(cfg.s2Start),
    s1Short: shortRange(s1Start, s1Dur),
    s2Short: shortRange(s2Start, s2Dur),
    s1Full: `${shortRange(s1Start, s1Dur)} ${tz}`,
    s2Full: `${shortRange(s2Start, s2Dur)} ${tz}`,
    step1: range(s1Start, 0, 20 / 120, s1Dur),
    step2: range(s1Start, 20 / 120, 60 / 120, s1Dur),
    breakSiang: range(s1Start, 60 / 120, 70 / 120, s1Dur),
    step3: range(s1Start, 70 / 120, 115 / 120, s1Dur),
    step4: range(s2Start, 0, 45 / 120, s2Dur),
    breakMalam: range(s2Start, 45 / 120, 55 / 120, s2Dur),
    step5: range(s2Start, 55 / 120, 90 / 120, s2Dur),
    step6: range(s2Start, 90 / 120, 1, s2Dur),
  };
}
