import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { LESSONS } from '../../data/curriculum.js';

export function PatternListCard({ completedDays }) {
  const [patternTab, setPatternTab] = useState('pemula');
  const patternRows = useMemo(() => LESSONS.filter((l) => l.level === patternTab), [patternTab]);

  return (
    <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-sumi dark:text-slate-50 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-pine-600 dark:text-pine-400" />
          Daftar Pola Kalimat (Bab 1–18)
        </h2>

        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev gap-1">
          {[
            { id: 'pemula', label: 'Pemula (A1)' },
            { id: 'dasar1', label: 'Dasar 1 (A2)' },
            { id: 'dasar2', label: 'Dasar 2 (A2)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setPatternTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                patternTab === t.id ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {patternRows.map((l) => {
          const done = Boolean(completedDays?.[l.day]);
          return (
            <Link
              key={l.id}
              to={`/hari/${l.day}`}
              className={`rounded-xl border p-3.5 flex items-start gap-3 transition-colors ${
                done ? 'bg-pine-50/70 dark:bg-pine-950/30 border-pine-200 dark:border-pine-800' : 'bg-slate-50/70 dark:bg-paper-darkElev/70 border-slate-200/70 dark:border-slate-800 hover:border-pine-400'
              }`}
            >
              <span className={`shrink-0 px-2 py-1 rounded-lg text-[11px] font-extrabold ${done ? 'bg-pine-600 text-white' : 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 border border-slate-200 dark:border-slate-700'}`}>
                Bab {l.chapterLabel}
              </span>
              <div className="min-w-0 flex-1">
                <div className="jp text-sm font-bold text-sumi dark:text-slate-100 leading-snug">{l.pattern}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                  <span>Hari {l.day}</span><span>•</span><span className="truncate">{l.title}</span>
                </div>
              </div>
              {done && <CheckCircle2 className="w-4 h-4 text-pine-600 shrink-0 mt-0.5" />}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
