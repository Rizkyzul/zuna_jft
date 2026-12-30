import { Clock } from 'lucide-react';
import { buildStudySchedule, DEFAULT_STUDY_SCHEDULE, SCHEDULE_PRESETS } from '../lib/studySchedule.js';

export function StudyScheduleEditor({ schedule, onChange }) {
  const cur = { ...DEFAULT_STUDY_SCHEDULE, ...(schedule || {}) };
  const built = buildStudySchedule(cur);

  const patch = (next) => onChange?.({ ...cur, ...next });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5 text-[#C9352B]" /> Jam Belajar Harian
        </span>
        <select
          id="sched-tz"
          name="sched-tz"
          value={cur.tz || 'WIB'}
          onChange={(e) => patch({ tz: e.target.value })}
          className="px-2 py-1 rounded-lg bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-[11px] font-bold"
          aria-label="Zona waktu belajar"
        >
          {['WIB', 'WITA', 'WIT', 'JST'].map((z) => (
            <option key={z} value={z}>{z}</option>
          ))}
        </select>
      </div>

      {/* Presets */}
      <div className="grid grid-cols-2 gap-1.5">
        {SCHEDULE_PRESETS.map((p) => {
          const active = cur.s1Start === p.s1Start && cur.s2Start === p.s2Start && Number(cur.s1Minutes) === p.s1Minutes;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => patch({ s1Start: p.s1Start, s1Minutes: p.s1Minutes, s2Start: p.s2Start, s2Minutes: p.s2Minutes })}
              className={`px-2.5 py-2 rounded-xl border text-left text-[11px] font-bold transition-colors ${
                active
                  ? 'bg-[#C9352B] text-white border-[#C9352B]'
                  : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#C9352B]'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Custom Time Inputs */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 p-2.5 space-y-1.5">
          <label htmlFor="sched-s1-start" className="block text-[11px] font-bold text-slate-500">
            Sesi 1 ({built.s1Period})
          </label>
          <input
            id="sched-s1-start"
            name="sched-s1-start"
            type="time"
            value={cur.s1Start}
            onChange={(e) => patch({ s1Start: e.target.value })}
            className="w-full px-2 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 font-bold text-xs"
          />
          <select
            id="sched-s1-dur"
            name="sched-s1-dur"
            value={cur.s1Minutes}
            onChange={(e) => patch({ s1Minutes: Number(e.target.value) })}
            className="w-full px-2 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-[11px] font-bold"
            aria-label="Durasi sesi 1"
          >
            <option value={60}>60 menit (1 jam)</option>
            <option value={90}>90 menit (1.5 jam)</option>
            <option value={120}>120 menit (2 jam)</option>
            <option value={150}>150 menit (2.5 jam)</option>
          </select>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 p-2.5 space-y-1.5">
          <label htmlFor="sched-s2-start" className="block text-[11px] font-bold text-slate-500">
            Sesi 2 ({built.s2Period})
          </label>
          <input
            id="sched-s2-start"
            name="sched-s2-start"
            type="time"
            value={cur.s2Start}
            onChange={(e) => patch({ s2Start: e.target.value })}
            className="w-full px-2 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 font-bold text-xs"
          />
          <select
            id="sched-s2-dur"
            name="sched-s2-dur"
            value={cur.s2Minutes}
            onChange={(e) => patch({ s2Minutes: Number(e.target.value) })}
            className="w-full px-2 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-[11px] font-bold"
            aria-label="Durasi sesi 2"
          >
            <option value={60}>60 menit (1 jam)</option>
            <option value={90}>90 menit (1.5 jam)</option>
            <option value={120}>120 menit (2 jam)</option>
            <option value={150}>150 menit (2.5 jam)</option>
          </select>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        Jadwal aktif: <strong>{built.s1Period} {built.s1Full}</strong> &amp;{' '}
        <strong>{built.s2Period} {built.s2Full}</strong>
      </p>
    </div>
  );
}
