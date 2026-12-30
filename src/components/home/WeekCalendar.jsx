import { Link } from 'react-router-dom';
import { CalendarDays, ClipboardCheck } from 'lucide-react';
import { SCHEDULE_WEEKS } from '../../data/bekal.js';
import { LESSON_BY_DAY, REVIEW_BY_DAY, TEST_BY_DAY } from '../../data/curriculum.js';
import { getStudyDateForDay, getWeekRangeLabel } from '../../lib/srs.js';

export function WeekCalendar({ data, startDate, nextDay, onUpdateSettings }) {
  return (
    <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-sumi dark:text-slate-50 flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-pine-600 dark:text-pine-400" />
            Hari Ini Buka yang Mana? (13 Pekan • 65 Hari)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Senin–Kamis materi/ulasan, Jumat tes &amp; simulasi.{' '}
            <strong className="text-pine-700 dark:text-pine-300">Sabtu &amp; Minggu libur aman (streak tidak putus).</strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-300">
            <span>Mulai:</span>
            <input
              id="calendar-start-date"
              name="calendar-start-date"
              type="date"
              value={startDate}
              onChange={(e) => onUpdateSettings?.({ startDate: e.target.value, onboardingDone: true })}
              className="bg-transparent font-extrabold text-pine-700 dark:text-pine-300 outline-none"
              title="Mengubah tanggal mulai tidak menghapus progres"
            />
          </label>
          <Link to="/tes" className="inline-flex items-center gap-1.5 text-xs font-bold text-vermilion-600 dark:text-vermilion-300 hover:underline">
            <ClipboardCheck className="w-4 h-4" />
            Lihat semua 13 tes &amp; simulasi →
          </Link>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto max-w-full thin-scroll">
        <table className="w-full min-w-[540px] border-separate border-spacing-y-1.5 border-spacing-x-1">
          <thead>
            <tr className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="text-left px-2 py-1.5">Pekan &amp; Tingkat</th>
              <th className="px-2 py-1.5 text-center">Sen</th>
              <th className="px-2 py-1.5 text-center">Sel</th>
              <th className="px-2 py-1.5 text-center">Rab</th>
              <th className="px-2 py-1.5 text-center">Kam</th>
              <th className="px-2 py-1.5 text-center text-amberwarm-700 dark:text-amber-300">Jum (Tes)</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE_WEEKS.map((w) => (
              <tr key={w.week}>
                <td className="px-2 py-1 whitespace-nowrap">
                  <span className="text-xs font-extrabold text-sumi dark:text-slate-100">Pekan {String(w.week).padStart(2, '0')}</span>
                  <span className="ml-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {getWeekRangeLabel(startDate, w.week) || w.dateRange}
                  </span>
                  <span
                    className={`ml-2 inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      w.level === 'pemula'
                        ? 'bg-pine-50 text-pine-700 dark:bg-pine-950/60 dark:text-pine-300'
                        : w.level === 'dasar1'
                        ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                        : w.level === 'dasar2'
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}
                  >
                    {w.levelLabel}
                  </span>
                </td>
                {w.days.map((d, idx) => {
                  const isFriday = idx === 4;
                  const done = Boolean(data.completedDays?.[d]);
                  const isNext = d === nextDay;
                  const testObj = TEST_BY_DAY.get(d);
                  const testScore = testObj ? data.testResults?.[testObj.id]?.first : null;
                  const target = testObj ? `/tes/${testObj.id}` : `/hari/${d}`;

                  return (
                    <td key={d} className="text-center">
                      <Link
                        to={target}
                        title={`${getStudyDateForDay(startDate, d)?.fullLabel ? `${getStudyDateForDay(startDate, d).fullLabel} — ` : ''}${LESSON_BY_DAY.get(d)?.title || testObj?.title || REVIEW_BY_DAY.get(d)?.title || `Hari ${d}`}`}
                        className={`relative flex flex-col items-center justify-center h-11 rounded-xl text-xs font-extrabold transition-all border ${
                          done || testScore
                            ? isFriday ? 'bg-amberwarm-600 text-white border-amberwarm-600' : 'bg-pine-600 text-white border-pine-600'
                            : isNext
                            ? 'bg-navy-900 dark:bg-white text-white dark:text-navy-900 border-navy-900 dark:border-white ring-2 ring-pine-400/60'
                            : isFriday
                            ? 'bg-amberwarm-50 dark:bg-amber-950/35 text-amberwarm-700 dark:text-amber-300 border-amberwarm-200 dark:border-amber-900/60 hover:bg-amberwarm-100'
                            : 'bg-pine-50/70 dark:bg-pine-950/30 text-pine-800 dark:text-pine-200 border-pine-100 dark:border-pine-900/50 hover:bg-pine-100'
                        }`}
                      >
                        <span>{String(d).padStart(2, '0')}</span>
                        {testScore && <span className="text-[9px] font-bold leading-none opacity-90">{testScore.total}/{testScore.maxTotal}</span>}
                        {!testScore && isFriday && <span className="text-[8.5px] font-bold leading-none opacity-80">{testObj?.isSimulation ? 'SIM' : 'TES'}</span>}
                      </Link>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
