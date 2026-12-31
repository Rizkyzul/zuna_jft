import { lazy, Suspense, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Flame, CheckCircle2, Clock, Layers, Sparkles, Target, Award, Volume2, Moon, Sunset, Sunrise, Move, ExternalLink } from 'lucide-react';
import { ALL_VOCAB, LESSON_BY_DAY, TEST_BY_DAY, REVIEW_BY_DAY, getLevelStats, getNextIncompleteDay } from '../data/curriculum.js';
import { getTodayKey, isVocabDue, isVocabMastered } from '../lib/srs.js';
import { buildStudySchedule } from '../lib/studySchedule.js';
import { OnboardingBanner } from '../components/OnboardingBanner.jsx';
import { StudyScheduleEditor } from '../components/StudyScheduleEditor.jsx';
import { WeekCalendar } from '../components/home/WeekCalendar.jsx';
import { PatternListCard } from '../components/home/PatternListCard.jsx';

const FujiScene3D = lazy(() => import('../components/FujiScene3D.jsx').then((m) => ({ default: m.FujiScene3D })));
const FUJI_MOODS = [
  { id: 'night', label: 'Malam', icon: Moon },
  { id: 'sunset', label: 'Senja', icon: Sunset },
  { id: 'sunrise', label: 'Pagi', icon: Sunrise },
];

export function Home({ data, onUpdateSettings }) {
  const navigate = useNavigate();
  const [mood, setMood] = useState(() => (data.settings?.theme === 'light' ? 'sunrise' : 'night'));
  const [editSched, setEditSched] = useState(false);
  const enable3D = data.settings?.enable3D !== false;
  const sched = useMemo(() => buildStudySchedule(data.settings?.studySchedule), [data.settings?.studySchedule]);
  const today = getTodayKey();
  const startDate = data.settings?.startDate || '';
  const showOnboarding = !data.settings?.onboardingDone;

  const completedCount = Object.keys(data.completedDays || {}).length;
  const pctDone = Math.round((completedCount / 65) * 100);
  const nextDay = getNextIncompleteDay(data.completedDays);
  const levelStats = useMemo(() => getLevelStats(data.completedDays), [data.completedDays]);

  const { dueCount, masteredCount } = useMemo(() => {
    let due = 0, mastered = 0;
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
  const nextLabel = nextLesson ? `${nextLesson.levelLabel} Bab ${nextLesson.chapterLabel} — ${nextLesson.title}` : nextTest ? `${nextTest.title} (${nextTest.totalQuestions} soal • ${nextTest.durationMin} menit)` : nextReview ? `Ulasan Pekan 13 — ${nextReview.title}` : 'Selesai seluruh 65 hari!';
  const sim1Best = data.testResults?.['simulasi-1']?.best ?? null;
  const sim2Best = data.testResults?.['simulasi-2']?.best ?? null;

  return (
    <div className="mx-auto max-w-6xl space-y-6 animate-fade-up">
      {showOnboarding && <OnboardingBanner settings={data.settings} completedCount={completedCount} nextDay={nextDay} onSave={(patch) => onUpdateSettings?.(patch)} />}

      <section className="relative rounded-3xl overflow-hidden text-white shadow-2xl border border-white/15 bg-[#0b1228]">
        <div className="absolute inset-0 z-0">
          {enable3D ? (
            <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-[#070b1a] via-[#1b2449] to-[#d9695a]" />}><FujiScene3D mood={mood} /></Suspense>
          ) : (
            <div className={`w-full h-full ${mood === 'sunrise' ? 'bg-gradient-to-b from-[#4a88c7] via-[#8ec2eb] to-[#ffd5de]' : mood === 'sunset' ? 'bg-gradient-to-b from-[#1f1130] via-[#7d2a49] to-[#f29559]' : 'bg-gradient-to-b from-[#070b1a] via-[#131d3d] to-[#2a2d5a]'}`} />
          )}
        </div>
        <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: 'linear-gradient(100deg, rgba(8,12,26,0.86) 0%, rgba(8,12,26,0.52) 55%, rgba(8,12,26,0.28) 100%)' }} />

        <div className="relative z-20 px-5 sm:px-7 pt-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-fuji bg-black/35 border border-white/20 text-[10.5px] font-bold">
            <Move className="w-3 h-3 text-amber-300" /> {enable3D ? 'Geser Fuji 3D' : 'Mode Hemat 2D'}
          </span>
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button type="button" onClick={() => onUpdateSettings?.({ enable3D: !enable3D })} className={`px-2.5 py-1 rounded-full glass-fuji border text-[10.5px] font-bold ${enable3D ? 'bg-black/35 border-white/25 text-amber-200' : 'bg-white/20 border-white/30 text-white'}`}>3D: {enable3D ? 'ON' : 'OFF'}</button>
            <div className="inline-flex p-0.5 rounded-full glass-fuji bg-black/35 border border-white/20 gap-0.5">
              {FUJI_MOODS.map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" onClick={() => setMood(id)} className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold ${mood === id ? 'bg-white text-slate-900' : 'text-white/85 hover:text-white'}`}>
                  <Icon className="w-3 h-3" />{label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-20 p-4 sm:p-7 grid gap-6 lg:grid-cols-[1.4fr_1fr] items-center pointer-events-none">
          <div className="space-y-4 pointer-events-auto min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="hanko-seal px-2 py-0.5 rounded text-[10px] font-bold animate-float-cheer">実戦</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-fuji bg-black/30 border border-white/20 text-rose-100"><Sparkles className="w-3.5 h-3.5 text-amber-300" /> 13 Pekan • 65 Hari • A1 → JFT-Basic A2</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-fuji bg-black/30 border border-white/20 text-amber-200"><Flame className="w-3.5 h-3.5 text-rose-400" /> {data.streak?.current || 0} hari streak</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight drop-shadow">Lanjutkan dari HiraKata hingga <span className="text-amber-300">Siap JFT-Basic A2</span></h1>
              <p className="mt-2 text-sm text-white/85 leading-relaxed max-w-xl drop-shadow">Rencana mandiri berbasis IRODORI: Pemula (A1), Dasar 1 &amp; 2 (A2), ulasan Pekan 13 &amp; 2 simulasi penuh 48 soal.</p>
            </div>
            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">Target Berikutnya • Hari {nextDay}</div>
                <div className="text-sm font-bold text-white mt-0.5 leading-snug">{nextLabel}</div>
              </div>
              <button type="button" onClick={() => navigate(nextTest ? `/tes/${nextTest.id}` : `/hari/${nextDay}`)} className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C9352B] hover:bg-[#dc3f34] text-white font-bold text-sm shadow-lg">
                <span>{nextTest ? `Mulai ${nextTest.title}` : `Buka Hari ${nextDay}`}</span><ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pointer-events-auto min-w-0">
            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-pine-300" /> Progres 65 Hari</div>
              <div className="mt-2 text-2xl font-extrabold tabular-nums">{completedCount}<span className="text-sm font-semibold text-slate-400"> / 65</span></div>
              <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-pine-400 rounded-full" style={{ width: `${pctDone}%` }} /></div>
            </div>
            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5"><Layers className="w-4 h-4 text-amber-300" /> Kosakata SRS</div>
              <div className="mt-2 text-2xl font-extrabold tabular-nums">{masteredCount}<span className="text-sm font-semibold text-slate-400"> / {ALL_VOCAB.length}</span></div>
              <Link to="/kosakata?filter=due" className="mt-1.5 inline-block text-[11px] font-bold text-amber-300 hover:underline">{dueCount > 0 ? `${dueCount} kata jatuh tempo →` : 'Ulang kosakata →'}</Link>
            </div>
            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5"><Volume2 className="w-4 h-4 text-sky-300" /> Katakana 4 Hari</div>
              <div className="mt-2 text-2xl font-extrabold tabular-nums">{data.katakanaBest?.score || 0}<span className="text-sm font-semibold text-slate-400"> / 46</span></div>
              <Link to="/bekal?tab=katakana" className="mt-1.5 inline-block text-[11px] font-bold text-sky-300 hover:underline">Target ≥42/46 →</Link>
            </div>
            <div className="rounded-xl glass-fuji bg-black/35 border border-white/20 p-4">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5"><Award className="w-4 h-4 text-rose-300" /> Simulasi Akhir</div>
              <div className="mt-2 text-lg font-extrabold tabular-nums leading-tight">{sim1Best !== null ? `${sim1Best}/48` : '—'} • {sim2Best !== null ? `${sim2Best}/48` : '—'}</div>
              <Link to="/evaluasi" className="mt-2 inline-block text-[11px] font-bold text-rose-300 hover:underline">Lihat Evaluasi 13 Jumat →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-pine-700 dark:text-pine-300 font-extrabold text-sm"><Clock className="w-4 h-4" /><span>Satu Pelajaran, Tiga Langkah</span></div>
            <button
              type="button"
              onClick={() => setEditSched((v) => !v)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-paper-darkElev text-[11px] font-bold text-[#C9352B] hover:underline"
            >
              {editSched ? 'Tutup Jam' : 'Atur Jam'}
            </button>
          </div>
          {editSched && (
            <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 p-3">
              <StudyScheduleEditor
                schedule={data.settings?.studySchedule}
                onChange={(studySchedule) => onUpdateSettings?.({ studySchedule })}
              />
            </div>
          )}
          <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex gap-2.5"><span className="shrink-0 w-6 h-6 rounded-full bg-pine-100 dark:bg-pine-900/60 text-pine-700 dark:text-pine-300 font-extrabold text-xs inline-flex items-center justify-center">1</span><span><strong>{sched.s1Period} ({sched.s1Full}):</strong> 10 kosakata + contoh pola, lalu jawab Soal A &amp; B.</span></li>
            <li className="flex gap-2.5"><span className="shrink-0 w-6 h-6 rounded-full bg-pine-100 dark:bg-pine-900/60 text-pine-700 dark:text-pine-300 font-extrabold text-xs inline-flex items-center justify-center">2</span><span><strong>{sched.s2Period} ({sched.s2Full}):</strong> Simak audio IRODORI, baca &amp; tulis (Soal C &amp; D).</span></li>
            <li className="flex gap-2.5"><span className="shrink-0 w-6 h-6 rounded-full bg-amberwarm-100 dark:bg-amber-900/50 text-amberwarm-700 dark:text-amber-300 font-extrabold text-xs inline-flex items-center justify-center">3</span><span><strong>Koreksi:</strong> Cek kunci A–D &amp; tes 5 kata. Jumat khusus tes.</span></li>
          </ol>
        </div>

        <div className="rounded-2xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 shadow-soft p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amberwarm-700 dark:text-amber-300 font-extrabold text-sm"><Target className="w-4 h-4" /><span>Pintasan Bekal &amp; 16 Bidang SSW</span></div>
            <p className="mt-2 text-sm text-amber-950/80 dark:text-amber-100/80 leading-relaxed">Bekal kilat hingga persiapan seluruh <strong>16 bidang resmi SSW 1</strong> (Pertanian, Makanan, Kaigo, Konstruksi, Otomotif, Hotel, Transportasi, dll).</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/bekal?tab=katakana" className="px-3.5 py-2 rounded-xl bg-amberwarm-600 text-white text-xs font-bold">Katakana</Link>
            <Link to="/bekal?tab=kanji" className="px-3.5 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 text-amberwarm-700 dark:text-amber-300 text-xs font-bold">80 Kanji JFT</Link>
            <Link to="/bekal?tab=frasa" className="px-3.5 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 text-amberwarm-700 dark:text-amber-300 text-xs font-bold">Frasa Harian</Link>
            <Link to="/ssw" className="px-3.5 py-2 rounded-xl bg-pine-600 text-white text-xs font-bold">16 Bidang SSW →</Link>
            <Link to="/ssw?tab=skilltest" className="px-3.5 py-2 rounded-xl bg-pine-700 text-white text-xs font-bold">CBT SSW &amp; Wawancara →</Link>
            <a href="https://zuna-hirakata.vercel.app/" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl bg-vermilion-500 text-white text-xs font-bold inline-flex items-center gap-1">HiraKata <ExternalLink className="w-3 h-3" aria-hidden="true" /></a>
            <a href="https://zuna-jlpt.vercel.app/" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl bg-[#C9352B] text-white text-xs font-bold inline-flex items-center gap-1">JLPT N5–N1 <ExternalLink className="w-3 h-3" aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(levelStats).map(([key, st]) => {
          const pct = Math.round((st.done / st.total) * 100);
          return (
            <div key={key} className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{st.weeks}</div>
              <div className="mt-1 text-sm font-extrabold text-sumi dark:text-slate-100">{st.label}</div>
              <div className="mt-2 flex items-end justify-between"><span className="text-lg font-extrabold tabular-nums text-pine-700 dark:text-pine-300">{st.done}/{st.total}</span><span className="text-[11px] font-bold text-slate-500">{pct}%</span></div>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div className="h-full bg-pine-500 rounded-full" style={{ width: `${pct}%` }} /></div>
            </div>
          );
        })}
      </section>

      <WeekCalendar data={data} startDate={startDate} nextDay={nextDay} onUpdateSettings={onUpdateSettings} />
      <PatternListCard completedDays={data.completedDays} />
    </div>
  );
}
