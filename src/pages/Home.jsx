import { lazy, Suspense, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Flame,
  CheckCircle2,
  Clock,
  Layers,
  ClipboardCheck,
  Sparkles,
  BookOpen,
  CalendarDays,
  Target,
  Award,
  Volume2,
  Moon,
  Sunset,
  Sunrise,
  Move,
} from 'lucide-react';
import {
  ALL_VOCAB,
  LESSONS,
  LESSON_BY_DAY,
  TEST_BY_DAY,
  REVIEW_BY_DAY,
  getLevelStats,
  getNextIncompleteDay,
} from '../data/curriculum.js';
import { SCHEDULE_WEEKS } from '../data/bekal.js';
import { getTodayKey, getStudyDateForDay, getWeekRangeLabel, isVocabDue, isVocabMastered } from '../lib/srs.js';
import { OnboardingBanner } from '../components/OnboardingBanner.jsx';

const FujiScene3D = lazy(() =>
  import('../components/FujiScene3D.jsx').then((m) => ({ default: m.FujiScene3D }))
);

const FUJI_MOODS = [
  { id: 'night', label: 'Malam', icon: Moon },
  { id: 'sunset', label: 'Senja', icon: Sunset },
  { id: 'sunrise', label: 'Pagi', icon: Sunrise },
];

export function Home({ data, onUpdateSettings }) {
  const navigate = useNavigate();
  const [patternTab, setPatternTab] = useState('pemula');
  const [mood, setMood] = useState(() => (data.settings?.theme === 'light' ? 'sunrise' : 'night'));
  const enable3D = data.settings?.enable3D !== false;
  const today = getTodayKey();
  const startDate = data.settings?.startDate || '';
  const showOnboarding = !data.settings?.onboardingDone;

  const completedCount = Object.keys(data.completedDays || {}).length;
  const pctDone = Math.round((completedCount / 65) * 100);
  const nextDay = getNextIncompleteDay(data.completedDays);
  const levelStats = useMemo(() => getLevelStats(data.completedDays), [data.completedDays]);

  const { dueCount, masteredCount } = useMemo(() => {
    let due = 0;
    let mastered = 0;
    for (const v of ALL_VOCAB) {
      const st = data.vocabStats?.[v.id];
      if (isVocabDue(st, today)) due += 1;
      if (isVocabMastered(st)) mastered += 1;
    }
    return { dueCount: due, masteredCount: mastered };
  }, [data.vocabStats, today]);

  const nextLesson = LESSON_BY_DAY.get(nextDay);
  const nextTest = TEST_BY_DAY.get(nextDay);
  const nextReview = REVIEW_BY_DAY.get(nextDay);

  const nextLabel = nextLesson
    ? `${nextLesson.levelLabel} Bab ${nextLesson.chapterLabel} — ${nextLesson.title}`
    : nextTest
    ? `${nextTest.title} (${nextTest.totalQuestions} soal • ${nextTest.durationMin} menit)`
    : nextReview
    ? `Ulasan Pekan 13 — ${nextReview.title}`
    : 'Selesai seluruh 65 hari!';

  const patternRows = useMemo(
    () => LESSONS.filter((l) => l.level === patternTab),
    [patternTab]
  );

  const sim1Best = data.testResults?.['simulasi-1']?.best ?? null;
  const sim2Best = data.testResults?.['simulasi-2']?.best ?? null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {showOnboarding && (
        <OnboardingBanner
          settings={data.settings}
          completedCount={completedCount}
          nextDay={nextDay}
          onSave={(patch) => onUpdateSettings?.(patch)}
        />
      )}

      {/* 3D Mount Fuji Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden text-white shadow-2xl border border-white/15 bg-[#0b1228]">
        <div className="absolute inset-0 z-0">
          {enable3D ? (
            <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-[#070b1a] via-[#1b2449] to-[#d9695a]" />}>
              <FujiScene3D mood={mood} />
            </Suspense>
          ) : (
            <div
              className={`w-full h-full ${
                mood === 'sunrise'
                  ? 'bg-gradient-to-b from-[#4a88c7] via-[#8ec2eb] to-[#ffd5de]'
                  : mood === 'sunset'
                  ? 'bg-gradient-to-b from-[#1f1130] via-[#7d2a49] to-[#f29559]'
                  : 'bg-gradient-to-b from-[#070b1a] via-[#131d3d] to-[#2a2d5a]'
              }`}
            />
          )}
        </div>
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(8,12,26,0.86) 0%, rgba(8,12,26,0.52) 55%, rgba(8,12,26,0.28) 100%)',
          }}
        />

        {/* Top bar */}
        <div className="relative z-20 px-5 sm:px-7 pt-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-fuji bg-black/35 border border-white/20 text-[10.5px] font-bold">
            <Move className="w-3 h-3 text-amber-300" />
            {enable3D ? 'Geser Fuji 3D' : 'Mode Hemat 2D'}
          </span>
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => onUpdateSettings?.({ enable3D: !enable3D })}
              className={`px-2.5 py-1 rounded-full glass-fuji border text-[10.5px] font-bold ${
                enable3D
                  ? 'bg-black/35 border-white/25 text-amber-200'
                  : 'bg-white/20 border-white/30 text-white'
              }`}
              title="Matikan 3D untuk hemat baterai"
            >
              3D: {enable3D ? 'ON' : 'OFF'}
            </button>
            <div className="inline-flex p-0.5 rounded-full glass-fuji bg-black/35 border border-white/20 gap-0.5">
              {FUJI_MOODS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMood(id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold transition-all ${
                    mood === id ? 'bg-white text-slate-900' : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-20 p-5 sm:p-7 grid gap-6 lg:grid-cols-[1.4fr_1fr] items-center pointer-events-none">
          <div className="space-y-4 pointer-events-auto">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="hanko-seal px-2 py-0.5 rounded text-[10px] font-bold">実戦</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-fuji bg-black/30 border border-white/20 text-rose-100">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                13 Pekan • 65 Hari • A1 → JFT-Basic A2
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-fuji bg-black/30 border border-white/20 text-amber-200">
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                {data.streak?.current || 0} hari streak
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight drop-shadow">
                Lanjutkan dari HiraKata hingga{' '}
                <span className="text-amber-300">Siap JFT-Basic A2</span>
              </h1>
              <p className="mt-2 text-sm text-white/85 leading-relaxed max-w-xl drop-shadow">
                Rencana mandiri terstruktur berbasis kurikulum IRODORI: Pemula (A1), Dasar 1 (A2),
                Dasar 2 (A2), ditambah Pekan 13 ulasan &amp; 2 simulasi penuh 48 soal.
              </p>
            </div>

            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Target Berikutnya • Hari {nextDay}
                </div>
                <div className="text-sm font-bold text-white truncate mt-0.5">{nextLabel}</div>
              </div>
              <button
                type="button"
                onClick={() => navigate(nextTest ? `/tes/${nextTest.id}` : `/hari/${nextDay}`)}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C9352B] hover:bg-[#dc3f34] text-white font-bold text-sm transition-colors shadow-lg"
              >
                <span>{nextTest ? `Mulai ${nextTest.title}` : `Buka Hari ${nextDay}`}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Summary Metrics */}
          <div className="grid grid-cols-2 gap-3 pointer-events-auto">
            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-pine-300" />
                Progres 65 Hari
              </div>
              <div className="mt-2 text-2xl font-extrabold tabular-nums">
                {completedCount}
                <span className="text-sm font-semibold text-slate-400"> / 65</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-pine-400 rounded-full transition-all"
                  style={{ width: `${pctDone}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-300" />
                Kosakata SRS
              </div>
              <div className="mt-2 text-2xl font-extrabold tabular-nums">
                {masteredCount}
                <span className="text-sm font-semibold text-slate-400"> / {ALL_VOCAB.length}</span>
              </div>
              <Link
                to="/kosakata?filter=due"
                className="mt-1.5 inline-block text-[11px] font-bold text-amber-300 hover:underline"
              >
                {dueCount > 0 ? `${dueCount} kata jatuh tempo →` : 'Ulang kosakata →'}
              </Link>
            </div>

            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-sky-300" />
                Katakana 4 Hari
              </div>
              <div className="mt-2 text-2xl font-extrabold tabular-nums">
                {data.katakanaBest?.score || 0}
                <span className="text-sm font-semibold text-slate-400"> / 46</span>
              </div>
              <Link
                to="/bekal?tab=katakana"
                className="mt-1.5 inline-block text-[11px] font-bold text-sky-300 hover:underline"
              >
                Target ≥42/46 →
              </Link>
            </div>

            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-rose-300" />
                Simulasi Akhir
              </div>
              <div className="mt-2 text-lg font-extrabold tabular-nums leading-tight">
                {sim1Best !== null ? `${sim1Best}/48` : '—'} • {sim2Best !== null ? `${sim2Best}/48` : '—'}
              </div>
              <Link
                to="/evaluasi"
                className="mt-2 inline-block text-[11px] font-bold text-vermilion-300 hover:underline"
              >
                Lihat Evaluasi 13 Jumat →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ritme Belajar + Jembatan HiraKata */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-5">
          <div className="flex items-center gap-2 text-pine-700 dark:text-pine-300 font-extrabold text-sm">
            <Clock className="w-4 h-4" />
            <span>Satu Pelajaran, Tiga Langkah</span>
          </div>
          <ol className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex gap-2.5">
              <span className="shrink-0 w-6 h-6 rounded-full bg-pine-100 dark:bg-pine-900/60 text-pine-700 dark:text-pine-300 font-extrabold text-xs inline-flex items-center justify-center">
                1
              </span>
              <span>
                <strong className="text-sumi dark:text-slate-100">Siang (13.00–15.00 WIB):</strong>{' '}
                Ulang dari ingatan, hafalkan 10 kosakata + contoh pola, lalu jawab Soal A &amp; B.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 w-6 h-6 rounded-full bg-pine-100 dark:bg-pine-900/60 text-pine-700 dark:text-pine-300 font-extrabold text-xs inline-flex items-center justify-center">
                2
              </span>
              <span>
                <strong className="text-sumi dark:text-slate-100">Malam (19.00–21.00 WIB):</strong>{' '}
                Simak audio IRODORI, baca &amp; tandai bukti (Soal C), tulis serta rekam suara (Soal D).
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 w-6 h-6 rounded-full bg-amberwarm-100 dark:bg-amber-900/50 text-amberwarm-700 dark:text-amber-300 font-extrabold text-xs inline-flex items-center justify-center">
                3
              </span>
              <span>
                <strong className="text-sumi dark:text-slate-100">Koreksi &amp; Tes Singkat:</strong>{' '}
                Cek kunci A–D, kerjakan tes 5 kata (target 4/5). Jumat khusus tes &amp; koreksi, akhir pekan libur.
              </span>
            </li>
          </ol>
        </div>

        <div className="rounded-2xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 shadow-soft p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amberwarm-700 dark:text-amber-300 font-extrabold text-sm">
              <Target className="w-4 h-4" />
              <span>Jembatan dari zuna HiraKata → JFT</span>
            </div>
            <p className="mt-2 text-sm text-amber-950/80 dark:text-amber-100/80 leading-relaxed">
              Sudah hafal Hiragana &amp; Katakana? Di <strong>Pekan 1</strong> kamu langsung memakai
              Katakana dalam kata kerja &amp; kehidupan sehari-hari (アイス, パン, コンビニ, パソコン),
              membedakan <strong>シ・ツ / ソ・ン</strong>, lalu naik bertahap ke pola A1 dan A2.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/bekal?tab=katakana"
              className="px-3.5 py-2 rounded-xl bg-amberwarm-600 hover:bg-amberwarm-700 text-white text-xs font-bold transition-colors"
            >
              Drill Katakana 4 Hari
            </Link>
            <Link
              to="/bekal?tab=angka"
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 text-amberwarm-700 dark:text-amber-300 text-xs font-bold hover:bg-amberwarm-100/70 transition-colors"
            >
              Angka &amp; Jam
            </Link>
            <Link
              to="/bekal?tab=partikel"
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 text-amberwarm-700 dark:text-amber-300 text-xs font-bold hover:bg-amberwarm-100/70 transition-colors"
            >
              Partikel
            </Link>
            <Link
              to="/bekal?tab=katakerja"
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 text-amberwarm-700 dark:text-amber-300 text-xs font-bold hover:bg-amberwarm-100/70 transition-colors"
            >
              Bentuk て/た/ない
            </Link>
            <Link
              to="/ssw"
              className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold transition-colors"
            >
              Jalur SSW: Pertanian &amp; Makanan →
            </Link>
            <a
              href="https://zuna-hirakata.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold transition-colors"
            >
              Ulang Kana di zuna HiraKata ↗
            </a>
            <a
              href="https://zuna-jlpt.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-[#C9352B] hover:bg-[#dc3f34] text-white text-xs font-bold transition-colors"
            >
              Lanjut N5–N1 di zuna JLPT ↗
            </a>
          </div>
        </div>
      </section>

      {/* Progress per Level */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(levelStats).map(([key, st]) => {
          const pct = Math.round((st.done / st.total) * 100);
          return (
            <div
              key={key}
              className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft dark:shadow-soft-dark"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {st.weeks}
              </div>
              <div className="mt-1 text-sm font-extrabold text-sumi dark:text-slate-100">
                {st.label}
              </div>
              <div className="mt-2 flex items-end justify-between">
                <span className="text-lg font-extrabold tabular-nums text-pine-700 dark:text-pine-300">
                  {st.done}/{st.total}
                </span>
                <span className="text-[11px] font-bold text-slate-500">{pct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-pine-500 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Kalender 13 Pekan (65 Hari) */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft dark:shadow-soft-dark p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-sumi dark:text-slate-50 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-pine-600 dark:text-pine-400" />
              Hari Ini Buka yang Mana? (13 Pekan • 65 Hari)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Senin–Kamis materi/ulasan, Jumat tes &amp; simulasi.{' '}
              <strong className="text-pine-700 dark:text-pine-300">
                Sabtu &amp; Minggu libur aman (streak tidak putus).
              </strong>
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
            <Link
              to="/tes"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-vermilion-600 dark:text-vermilion-300 hover:underline"
            >
              <ClipboardCheck className="w-4 h-4" />
              Lihat semua 13 tes &amp; simulasi →
            </Link>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto thin-scroll">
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
                    <span className="text-xs font-extrabold text-sumi dark:text-slate-100">
                      Pekan {String(w.week).padStart(2, '0')}
                    </span>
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
                          title={`${
                            getStudyDateForDay(startDate, d)?.fullLabel
                              ? `${getStudyDateForDay(startDate, d).fullLabel} — `
                              : ''
                          }${
                            LESSON_BY_DAY.get(d)?.title ||
                            testObj?.title ||
                            REVIEW_BY_DAY.get(d)?.title ||
                            `Hari ${d}`
                          }`}
                          className={`relative flex flex-col items-center justify-center h-11 rounded-xl text-xs font-extrabold transition-all border ${
                            done || testScore
                              ? isFriday
                                ? 'bg-amberwarm-600 text-white border-amberwarm-600'
                                : 'bg-pine-600 text-white border-pine-600'
                              : isNext
                              ? 'bg-navy-900 dark:bg-white text-white dark:text-navy-900 border-navy-900 dark:border-white ring-2 ring-pine-400/60'
                              : isFriday
                              ? 'bg-amberwarm-50 dark:bg-amber-950/35 text-amberwarm-700 dark:text-amber-300 border-amberwarm-200 dark:border-amber-900/60 hover:bg-amberwarm-100'
                              : 'bg-pine-50/70 dark:bg-pine-950/30 text-pine-800 dark:text-pine-200 border-pine-100 dark:border-pine-900/50 hover:bg-pine-100'
                          }`}
                        >
                          <span>{String(d).padStart(2, '0')}</span>
                          {testScore && (
                            <span className="text-[9px] font-bold leading-none opacity-90">
                              {testScore.total}/{testScore.maxTotal}
                            </span>
                          )}
                          {!testScore && isFriday && (
                            <span className="text-[8.5px] font-bold leading-none opacity-80">
                              {testObj?.isSimulation ? 'SIM' : 'TES'}
                            </span>
                          )}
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

      {/* Daftar Pola Kalimat (A1 & A2) */}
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
                  patternTab === t.id
                    ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-sumi dark:hover:text-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {patternRows.map((l) => {
            const done = Boolean(data.completedDays?.[l.day]);
            return (
              <Link
                key={l.id}
                to={`/hari/${l.day}`}
                className={`rounded-xl border p-3.5 flex items-start gap-3 transition-colors ${
                  done
                    ? 'bg-pine-50/70 dark:bg-pine-950/30 border-pine-200 dark:border-pine-800'
                    : 'bg-slate-50/70 dark:bg-paper-darkElev/70 border-slate-200/70 dark:border-slate-800 hover:border-pine-400'
                }`}
              >
                <span
                  className={`shrink-0 px-2 py-1 rounded-lg text-[11px] font-extrabold ${
                    done
                      ? 'bg-pine-600 text-white'
                      : 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Bab {l.chapterLabel}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="jp text-sm font-bold text-sumi dark:text-slate-100 leading-snug">
                    {l.pattern}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                    <span>Hari {l.day}</span>
                    <span>•</span>
                    <span className="truncate">{l.title}</span>
                  </div>
                </div>
                {done && <CheckCircle2 className="w-4 h-4 text-pine-600 shrink-0 mt-0.5" />}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
