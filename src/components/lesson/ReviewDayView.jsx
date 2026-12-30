import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
} from 'lucide-react';
import { TEST_BY_DAY } from '../../data/curriculum.js';
import { buildStudySchedule } from '../../lib/studySchedule.js';
import { StudyTimer } from '../StudyTimer.jsx';

export function ReviewDayView({ review: r, data, onToggleCheck, onCompleteDay }) {
  const isDone = Boolean(data.completedDays?.[r.day]);
  const checks = data.dayChecks?.[r.day] || {};
  const sched = buildStudySchedule(data.settings?.studySchedule);
  const nextTarget =
    r.day < 65
      ? TEST_BY_DAY.has(r.day + 1)
        ? `/tes/${TEST_BY_DAY.get(r.day + 1).id}`
        : `/hari/${r.day + 1}`
      : '/';

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-amber-200">
          <span>
            Hari {r.day} / {r.dayName}, {r.dateLabel}
          </span>
          <span>Pekan 13 • Ulasan Akhir</span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold">{r.title}</h1>
        <p className="mt-1.5 text-sm text-slate-300">{r.goal}</p>
      </div>

      <StudyTimer />

      <div className="space-y-4">
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-soft">
          <button
            type="button"
            onClick={() => onToggleCheck(r.day, 'review1')}
            className="w-full flex items-start gap-3 text-left"
          >
            {checks.review1 ? (
              <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
            ) : (
              <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                Sesi {sched.s1Period} • {sched.s1Full}
              </div>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {String(r.sessionSiang || '').replace(/14\.00–14\.10/g, sched.breakSiang)}
              </p>
            </div>
          </button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-soft">
          <button
            type="button"
            onClick={() => onToggleCheck(r.day, 'review2')}
            className="w-full flex items-start gap-3 text-left"
          >
            {checks.review2 ? (
              <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
            ) : (
              <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                Sesi {sched.s2Period} • {sched.s2Full}
              </div>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {String(r.sessionMalam || '').replace(/19\.45–19\.55/g, sched.breakMalam)}
              </p>
            </div>
          </button>

          {r.links?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 pl-8">
              {r.links.map((url, idx) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pine-50 dark:bg-pine-950/50 border border-pine-200 dark:border-pine-800 text-xs font-bold text-pine-700 dark:text-pine-300 hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Sumber Resmi {idx + 1}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Pintasan cepat per hari ulasan */}
        <div className="rounded-2xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-4 flex flex-wrap gap-2">
          {r.day === 61 && (
            <>
              <Link to="/bekal?tab=katakana" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Drill Katakana</Link>
              <Link to="/bekal?tab=angka" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Angka &amp; Jam</Link>
              <Link to="/kosakata?filter=hard" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Uji Kata Sulit</Link>
            </>
          )}
          {r.day === 62 && (
            <>
              <Link to="/bekal?tab=katakerja" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Tabel Bentuk て/た/ない</Link>
              <Link to="/tes/tes-3" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Tes 3</Link>
              <Link to="/tes/tes-7" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Tes 7</Link>
              <Link to="/tes/tes-11" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Tes 11</Link>
            </>
          )}
          {r.day === 63 && (
            <>
              <Link to="/hari/34" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Dasar 1 Bab 14</Link>
              <Link to="/hari/38" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Dasar 1 Bab 17</Link>
            </>
          )}
          {r.day === 64 && (
            <>
              <Link to="/tes/simulasi-1" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Bacaan Simulasi 1</Link>
              <Link to="/evaluasi" className="px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard text-xs font-bold border border-amberwarm-200">Catatan Skor</Link>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <Link
          to={r.day > 1 ? `/hari/${r.day - 1}` : '/'}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Sebelumnya
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCompleteDay(r.day)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold ${
              isDone ? 'bg-emerald-600 text-white' : 'bg-pine-600 hover:bg-pine-700 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isDone ? 'Sudah Selesai' : 'Tandai Selesai'}
          </button>
          <Link
            to={nextTarget}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-900 dark:bg-slate-100 text-white dark:text-navy-900 text-xs font-bold"
          >
            Hari {r.day + 1} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
