import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Eye,
  EyeOff,
  Headphones,
  Volume2,
  BookOpen,
  PenTool,
  Sun,
  Moon,
  ClipboardCheck,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import {
  ALL_VOCAB,
  TEST_BY_DAY,
  getDayEntry,
} from '../data/curriculum.js';
import { makeVocabKey, getTodayKey, getStudyDateForDay, isVocabDue } from '../lib/srs.js';
import { kanaToRomaji } from '../lib/romaji.js';
import { StudyTimer } from '../components/StudyTimer.jsx';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { SpeakAndCheck } from '../components/SpeakAndCheck.jsx';
import { QuickTestWidget } from '../components/QuickTestWidget.jsx';
import { EssayFeedback } from '../components/EssayFeedback.jsx';
import { evaluateEssayAnswer } from '../lib/essayValidator.js';
import { playDing, playWrongTone } from '../lib/soundEffects.js';

export function LessonDay({
  data,
  tts,
  onUpdateSettings,
  onToggleCheck,
  onSetDraft,
  onCompleteDay,
  onReviewVocab,
  onRecordVoice,
}) {
  const { day } = useParams();
  const navigate = useNavigate();
  const dayNum = Math.min(65, Math.max(1, Number(day) || 1));
  const entry = getDayEntry(dayNum);

  const [phase, setPhase] = useState('siang'); // 'siang' | 'malam' | 'koreksi'
  const [hideMode, setHideMode] = useState('none'); // 'none' | 'meaning' | 'jp' | 'reading'
  const [revealedKeys, setRevealedKeys] = useState({}); // { a, b, c, d }
  const [revealVocab, setRevealVocab] = useState({});
  const [checkedEssay, setCheckedEssay] = useState({}); // { a: result, b: result, c: result, d: result }

  useEffect(() => {
    setPhase('siang');
    setRevealedKeys({});
    setRevealVocab({});
    setCheckedEssay({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dayNum]);

  // If Friday test day, redirect cleanly to test view
  if (entry?.type === 'test') {
    const t = entry.item;
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-6 text-center space-y-4 shadow-soft">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amberwarm-100 text-amberwarm-700 text-xs font-extrabold">
          Pekan {t.week} • Hari Jumat (Hari {t.day})
        </span>
        <h1 className="text-2xl font-extrabold text-sumi dark:text-slate-50">
          {t.title} ({t.totalQuestions} Soal • {t.durationMin} Menit)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Hari Jumat khusus untuk tes, koreksi per bagian (A/B/C/D), dan mengulang 3 soal terlemah.
        </p>
        <div className="flex flex-wrap justify-center gap-2.5 pt-2">
          <Link
            to={`/tes/${t.id}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amberwarm-600 hover:bg-amberwarm-700 text-white font-bold text-sm"
          >
            <ClipboardCheck className="w-4 h-4" />
            Buka {t.title}
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold"
          >
            Kembali ke Kalender
          </Link>
        </div>
      </div>
    );
  }

  // Week 13 Review Day (Days 61–64)
  if (entry?.type === 'review') {
    const r = entry.item;
    const isDone = Boolean(data.completedDays?.[r.day]);
    const checks = data.dayChecks?.[r.day] || {};
    const nextTarget = r.day < 65 ? (TEST_BY_DAY.has(r.day + 1) ? `/tes/${TEST_BY_DAY.get(r.day + 1).id}` : `/hari/${r.day + 1}`) : '/';

    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-amber-200">
            <span>Hari {r.day} / {r.dayName}, {r.dateLabel}</span>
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
                  Sesi Siang • 13.00–15.00 WIB
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {r.sessionSiang}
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
                  Sesi Malam • 19.00–21.00 WIB
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {r.sessionMalam}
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

  // Standard Lesson Day (48 lessons)
  const lesson = entry?.item;
  if (!lesson) {
    return (
      <div className="mx-auto max-w-xl text-center py-12">
        <p className="font-bold">Hari tidak ditemukan.</p>
        <Link to="/" className="text-pine-600 underline text-sm mt-2 inline-block">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const checks = data.dayChecks?.[lesson.day] || {};
  const draft = data.dayDrafts?.[lesson.day] || {};
  const isCompleted = Boolean(data.completedDays?.[lesson.day]);
  const showReadingDefault = data.settings?.showReading !== false;
  const showRomaji = Boolean(data.settings?.showRomaji);
  const dynamicDate = getStudyDateForDay(data.settings?.startDate, lesson.day);
  const dueSrsCount = useMemo(() => {
    const today = getTodayKey();
    return ALL_VOCAB.filter((v) => v.day < lesson.day && isVocabDue(data.vocabStats?.[v.id], today)).length;
  }, [data.vocabStats, lesson.day]);

  const prevPath = lesson.day > 1 ? (TEST_BY_DAY.has(lesson.day - 1) ? `/tes/${TEST_BY_DAY.get(lesson.day - 1).id}` : `/hari/${lesson.day - 1}`) : '/';
  const nextPath = lesson.day < 65 ? (TEST_BY_DAY.has(lesson.day + 1) ? `/tes/${TEST_BY_DAY.get(lesson.day + 1).id}` : `/hari/${lesson.day + 1}`) : '/';

  const handleToggleStep = (key) => onToggleCheck(lesson.day, key);

  const checkEssay = (letter) => {
    const qText =
      letter === 'a'
        ? lesson.grammar.questionA
        : letter === 'b'
        ? lesson.grammar.questionB
        : letter === 'c'
        ? lesson.reading.question
        : lesson.writing.instruction;
    const res = evaluateEssayAnswer({
      keyLetter: letter.toUpperCase(),
      userInput: draft[letter] || '',
      rawKey: lesson.answers[letter] || '',
      questionText: qText,
    });
    setCheckedEssay((p) => ({ ...p, [letter]: res }));
    if (res.status === 'correct' && data.settings?.soundEnabled !== false) playDing();
    else if (res.status === 'wrong' && data.settings?.soundEnabled !== false) playWrongTone();
  };

  const checkAllEssays = () => {
    const next = {};
    for (const letter of ['a', 'b', 'c', 'd']) {
      const qText =
        letter === 'a'
          ? lesson.grammar.questionA
          : letter === 'b'
          ? lesson.grammar.questionB
          : letter === 'c'
          ? lesson.reading.question
          : lesson.writing.instruction;
      next[letter] = evaluateEssayAnswer({
        keyLetter: letter.toUpperCase(),
        userInput: draft[letter] || '',
        rawKey: lesson.answers[letter] || '',
        questionText: qText,
      });
    }
    setCheckedEssay(next);
    setRevealedKeys({ a: true, b: true, c: true, d: true });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Header Pelajaran */}
      <section className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark border border-navy-800">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-pine-500/30 border border-pine-300/30 text-pine-200">
              {lesson.levelLabel} ({lesson.cefr}) • Bab {lesson.chapterLabel}
            </span>
            <span className="text-slate-300">
              Hari {lesson.day} • {dynamicDate ? dynamicDate.fullLabel : `${lesson.dayName}, ${lesson.dateLabel}`}
            </span>
          </div>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Selesai
            </span>
          )}
        </div>

        <h1 className="mt-2.5 text-xl sm:text-2xl font-extrabold leading-tight">
          {lesson.title}
        </h1>
        <p className="mt-1 jp text-sm text-pine-200 font-semibold">{lesson.pattern}</p>

        {/* 3 Phase Tabs */}
        <div className="mt-5 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/10">
          {[
            { id: 'siang', label: '1. Siang', sub: '13.00–15.00', icon: Sun },
            { id: 'malam', label: '2. Malam', sub: '19.00–21.00', icon: Moon },
            { id: 'koreksi', label: '3. Kunci & Tes', sub: '5 Kata SRS', icon: ClipboardCheck },
          ].map(({ id, label, sub, icon: Icon }) => {
            const active = phase === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setPhase(id)}
                className={`px-2 py-2.5 rounded-lg text-center transition-all flex flex-col items-center justify-center gap-0.5 ${
                  active
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold">
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </span>
                <span className={`text-[10px] font-semibold ${active ? 'text-slate-500' : 'text-slate-300'}`}>
                  {sub}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Built-in Study Block Timer & Speech Speed Control */}
      <div className="space-y-2.5">
        <StudyTimer />
        <SpeechSpeedBar
          rate={data.settings?.speechRate || 0.9}
          onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })}
          onTestSpeak={tts.speak}
          showRomaji={showRomaji}
          onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
        />
      </div>

      {/* ==================== FASE 1: SIANG ==================== */}
      {phase === 'siang' && (
        <div className="space-y-4">
          {/* Step 1: Ulang dari ingatan */}
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={() => handleToggleStep('step1')}
                className="flex items-start gap-2.5 text-left"
              >
                {checks.step1 ? (
                  <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                    Langkah 1 • 13.00–13.20 WIB
                  </span>
                  <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                    Ulang dari Ingatan
                  </h2>
                </div>
              </button>
              {dueSrsCount > 0 && (
                <Link
                  to="/kosakata?filter=due"
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amberwarm-100 text-amberwarm-700 text-[11px] font-bold hover:underline"
                >
                  <Sparkles className="w-3 h-3" />
                  {dueSrsCount} jatuh tempo
                </Link>
              )}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-7">
              {lesson.step1Review}
            </p>
          </section>

          {/* Step 2: 10 Kosakata & Ungkapan */}
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <button
                type="button"
                onClick={() => handleToggleStep('step2')}
                className="flex items-start gap-2.5 text-left"
              >
                {checks.step2 ? (
                  <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                    Langkah 2 • 13.20–14.00 WIB
                  </span>
                  <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                    Hafalkan 10 Kata &amp; Ungkapan
                  </h2>
                </div>
              </button>

              {/* Toggle mode hafalan aktif */}
              <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
                {[
                  { id: 'none', label: 'Semua' },
                  { id: 'meaning', label: 'Tutup Arti' },
                  { id: 'jp', label: 'Tutup JP' },
                  { id: 'reading', label: 'Tutup Kana' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setHideMode(m.id);
                      setRevealVocab({});
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                      hideMode === m.id
                        ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {lesson.vocab.map((v, idx) => {
                const vKey = makeVocabKey(lesson.day, v.jp);
                const st = data.vocabStats?.[vKey];
                const isHard = Boolean(st?.hardFlag);
                const isOpen = Boolean(revealVocab[idx]);
                const hideMeaning = hideMode === 'meaning' && !isOpen;
                const hideJp = hideMode === 'jp' && !isOpen;
                const hideReading = (hideMode === 'reading' || !showReadingDefault) && !isOpen;

                return (
                  <div
                    key={`${lesson.day}-${idx}`}
                    onClick={() => {
                      if (hideMode !== 'none') {
                        setRevealVocab((p) => ({ ...p, [idx]: !p[idx] }));
                      }
                    }}
                    className={`rounded-xl border p-3 flex items-center justify-between gap-2 transition-colors ${
                      hideMode !== 'none' ? 'cursor-pointer' : ''
                    } ${
                      isHard
                        ? 'bg-amberwarm-50/70 dark:bg-amber-950/25 border-amberwarm-200 dark:border-amber-800/70'
                        : 'bg-slate-50/70 dark:bg-paper-darkElev/80 border-slate-200/80 dark:border-slate-700/80'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="jp text-base font-bold text-sumi dark:text-slate-50">
                          {hideJp ? '•••••' : v.jp}
                        </span>
                        {v.hasKanji && !hideJp && (
                          <span className="jp text-xs font-medium text-pine-700 dark:text-pine-300">
                            {hideReading ? '•••' : v.reading}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                        {hideMeaning ? 'Ketuk untuk lihat arti' : v.meaning}
                      </div>
                      {showRomaji && !hideJp && !hideMeaning && (
                        <div className="text-[11px] font-semibold text-amberwarm-700 dark:text-amber-300 mt-0.5 italic">
                          {kanaToRomaji(v.reading || v.jp)}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          tts.speak(v.reading || v.jp);
                        }}
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-pine-700 dark:text-pine-300 hover:bg-pine-50"
                        aria-label={`Putar pelafalan ${v.jp}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onReviewVocab(vKey, isHard ? 'good' : 'hard');
                        }}
                        className={`px-2 h-8 rounded-lg text-[10.5px] font-bold border transition-colors ${
                          isHard
                            ? 'bg-amberwarm-600 text-white border-amberwarm-600'
                            : 'bg-white dark:bg-paper-darkCard text-slate-500 border-slate-200 dark:border-slate-700 hover:text-amberwarm-700'
                        }`}
                        title="Tandai sulit agar diulang besok"
                      >
                        {isHard ? 'Sulit ★' : 'Sulit'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-between items-center gap-2 text-xs pt-1">
              <span className="text-slate-500 dark:text-slate-400">
                14.00–14.10 WIB: Istirahat sejenak sebelum masuk pola kalimat.
              </span>
              <Link
                to={`/kosakata?day=${lesson.day}`}
                className="font-bold text-pine-700 dark:text-pine-300 hover:underline"
              >
                Latih 10 kata ini di Flashcard / Suara →
              </Link>
            </div>
          </section>

          {/* Step 3: Pola Kalimat + Soal A & B */}
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
            <button
              type="button"
              onClick={() => handleToggleStep('step3')}
              className="flex items-start gap-2.5 text-left"
            >
              {checks.step3 ? (
                <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                  Langkah 3 • 14.10–14.55 WIB
                </span>
                <h2 className="text-base font-extrabold text-sumi dark:text-slate-100 jp">
                  {lesson.grammar.heading}
                </h2>
              </div>
            </button>

            <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {lesson.grammar.exampleJp && (
                <div className="rounded-xl bg-pine-50 dark:bg-pine-950/40 border border-pine-200 dark:border-pine-800 p-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="jp text-lg font-bold text-pine-900 dark:text-pine-100">
                      {lesson.grammar.exampleJp}
                    </div>
                    <div className="text-xs sm:text-sm text-pine-800/80 dark:text-pine-200/80 mt-1">
                      {lesson.grammar.exampleId}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => tts.speak(lesson.grammar.exampleJp)}
                    className="shrink-0 h-9 w-9 rounded-xl bg-white dark:bg-paper-darkCard border border-pine-200 dark:border-pine-700 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center"
                    aria-label="Dengar contoh kalimat"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {lesson.grammar.bodyLines
                .filter((ln) => ln !== lesson.grammar.exampleJp && ln !== lesson.grammar.exampleId)
                .map((ln, i) => (
                  <p key={i} className="jp">
                    {ln}
                  </p>
                ))}
            </div>

            {/* Pintasan Step Bekal Terkait */}
            <div className="rounded-xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-amberwarm-700 dark:text-amber-300">
                Butuh step dasar pendamping? Buka latihan terpandu:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {lesson.day <= 9 && (
                  <Link
                    to="/bekal?tab=katakana"
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100"
                  >
                    Step Katakana →
                  </Link>
                )}
                <Link
                  to="/bekal?tab=partikel"
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100"
                >
                  Step &amp; Kuis Partikel →
                </Link>
                {(lesson.day >= 7 || lesson.pattern?.includes('jumlah') || lesson.pattern?.includes('から')) && (
                  <Link
                    to="/bekal?tab=angka"
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100"
                  >
                    Step Angka &amp; Jam →
                  </Link>
                )}
                {lesson.day >= 12 && (
                  <Link
                    to="/bekal?tab=katakerja"
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100"
                  >
                    Step Kata Kerja て/た/ない →
                  </Link>
                )}
                {lesson.day >= 23 && (
                  <Link
                    to="/bekal?tab=katasifat"
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100"
                  >
                    Step Kata Sifat い/な →
                  </Link>
                )}
              </div>
            </div>

            {/* Soal A & B */}
            <div className="grid gap-3 sm:grid-cols-2 pt-2">
              {[
                { key: 'a', label: 'Soal A', text: lesson.grammar.questionA },
                { key: 'b', label: 'Soal B', text: lesson.grammar.questionB },
              ].map((q) => (
                <div
                  key={q.key}
                  className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-3.5 space-y-2"
                >
                  <div className="text-xs font-extrabold text-pine-700 dark:text-pine-300">
                    {q.label}
                  </div>
                  <p className="jp text-sm font-medium text-sumi dark:text-slate-100">{q.text}</p>
                  <textarea
                    id={`day-${lesson.day}-draft-${q.key}`}
                    name={`day-${lesson.day}-draft-${q.key}`}
                    rows={2}
                    value={draft[q.key] || ''}
                    onChange={(e) => {
                      onSetDraft(lesson.day, { [q.key]: e.target.value });
                      if (checkedEssay[q.key]) setCheckedEssay((p) => ({ ...p, [q.key]: null }));
                    }}
                    placeholder="Tulis jawabanmu (Jepang atau romaji)…"
                    className="jp w-full rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => checkEssay(q.key)}
                      className="px-3 py-1.5 rounded-lg bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
                    >
                      Periksa Jawaban {q.label.slice(-1)}
                    </button>
                  </div>
                  <EssayFeedback
                    result={checkedEssay[q.key]}
                    showRomaji={showRomaji}
                    onSpeak={tts.speak}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setPhase('malam')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white font-bold text-sm"
              >
                Lanjut Sesi Malam <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ==================== FASE 2: MALAM ==================== */}
      {phase === 'malam' && (
        <div className="space-y-4">
          {/* Step 4: Menyimak IRODORI */}
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
            <button
              type="button"
              onClick={() => handleToggleStep('step4')}
              className="flex items-start gap-2.5 text-left"
            >
              {checks.step4 ? (
                <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                  Langkah 4 • 19.00–19.45 WIB
                </span>
                <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                  Dengarkan &amp; Jawab (IRODORI)
                </h2>
              </div>
            </button>

            {/* Panduan Ramah Pemula Cara Pakai IRODORI */}
            <div className="rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800 p-4 space-y-2.5 text-xs sm:text-sm">
              <div className="font-extrabold text-sky-900 dark:text-sky-200">
                Bingung membuka situs IRODORI? Ikuti 4 langkah mudah ini:
              </div>
              <ol className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
                <li>
                  <strong>Apa itu IRODORI?</strong> Buku &amp; audio belajar bahasa Jepang resmi <em>gratis</em> dari The Japan Foundation.
                </li>
                <li>
                  Klik <strong>&ldquo;Versi Indonesia&rdquo;</strong> jika butuh terjemahan bahasa Indonesia → pilih tingkat{' '}
                  <strong>{lesson.levelLabel}</strong> → cari <strong>Bab {lesson.chapterLabel}</strong>.
                </li>
                <li>
                  Klik <strong>&ldquo;Soal Bab&rdquo;</strong> untuk melihat gambar/naskah soal (bila terbuka di halaman 1/sampul, gulir ke nomor halaman yang tertulis di tombol).
                </li>
                <li>
                  Klik <strong>&ldquo;Audio Bab&rdquo;</strong> lalu cari tombol <strong>MP3</strong> sesuai kode merah di bawah. Di pemutar audio browser, kamu bisa tekan ikon ⋮ / kecepatan untuk memperlambat audio (mis. 0.75×).
                </li>
              </ol>
              <div className="text-[11px] font-semibold text-sky-800/80 dark:text-sky-300/80 pt-1">
                Arti kode buku: <strong>X</strong> = Pemula (A1) • <strong>Y</strong> = Dasar 1 (A2) • <strong>Z</strong> = Dasar 2 (A2).
                Contoh <code>{lesson.level === 'pemula' ? 'X' : lesson.level === 'dasar1' ? 'Y' : 'Z'} {lesson.listening.blocks[0]?.audioCodes?.split(' ')[0] || '01-01'}</code> = Bab {lesson.listening.blocks[0]?.chapter || 1}, trek rekaman tersebut.
              </div>
            </div>

            <div className="space-y-3">
              {lesson.listening.blocks.map((b, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-sumi dark:text-slate-100">
                      <Headphones className="w-4 h-4 text-vermilion-500" />
                      {lesson.levelLabel} • Bab {b.chapter}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-vermilion-50 dark:bg-vermilion-950/60 border border-vermilion-200 dark:border-vermilion-800 text-xs font-extrabold text-vermilion-700 dark:text-vermilion-300">
                      Audio: {b.audioCodes}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {b.instruction}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {b.pdfUrl && (
                      <a
                        href={b.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-900 dark:bg-slate-100 text-white dark:text-navy-900 text-xs font-bold hover:opacity-90"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Soal Bab {b.pdfPageLabel ? `(${b.pdfPageLabel})` : ''}
                      </a>
                    )}
                    {b.audioUrl && (
                      <a
                        href={b.audioUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                        Audio Bab {b.chapter}
                      </a>
                    )}
                    {b.idPortalUrl && (
                      <a
                        href={b.idPortalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Versi Indonesia
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {lesson.listening.reserveForFriday?.length > 0 && (
                <div className="rounded-xl bg-amberwarm-50 dark:bg-amber-950/30 border border-amberwarm-200 dark:border-amber-900/60 px-3.5 py-2.5 flex items-start gap-2 text-xs text-amberwarm-700 dark:text-amber-300 font-semibold">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Sisakan kode ini untuk Tes Jumat (jangan didengar dulu):{' '}
                    <strong>{lesson.listening.reserveForFriday.join(', ')}</strong>
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Step 5: Baca & Tandai Bukti (Soal C) */}
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-3">
            <button
              type="button"
              onClick={() => handleToggleStep('step5')}
              className="flex items-start gap-2.5 text-left"
            >
              {checks.step5 ? (
                <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                  Langkah 5 • 19.55–20.30 WIB
                </span>
                <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                  Baca &amp; Tandai Buktinya (Soal C)
                </h2>
              </div>
            </button>

            <p className="text-sm font-bold text-sumi dark:text-slate-100">
              C. {lesson.reading.question}
            </p>

            <div className="rounded-xl bg-pine-50/70 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-2">
              {lesson.reading.passageLines.map((ln, idx) => (
                <div key={idx} className="flex items-start justify-between gap-2">
                  <p className="jp text-base sm:text-lg font-semibold text-sumi dark:text-slate-50 leading-relaxed">
                    {ln}
                  </p>
                  <button
                    type="button"
                    onClick={() => tts.speak(ln)}
                    className="shrink-0 h-8 w-8 rounded-lg bg-white dark:bg-paper-darkCard border border-pine-200 dark:border-pine-700 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center"
                    aria-label="Dengar bacaan"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <textarea
                id={`day-${lesson.day}-draft-c`}
                name={`day-${lesson.day}-draft-c`}
                rows={2}
                value={draft.c || ''}
                onChange={(e) => {
                  onSetDraft(lesson.day, { c: e.target.value });
                  if (checkedEssay.c) setCheckedEssay((p) => ({ ...p, c: null }));
                }}
                placeholder="Jawabanmu dalam bahasa Indonesia…"
                className="w-full rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm"
              />
              <textarea
                id={`day-${lesson.day}-draft-evidence`}
                name={`day-${lesson.day}-draft-evidence`}
                rows={2}
                value={draft.evidence || ''}
                onChange={(e) => onSetDraft(lesson.day, { evidence: e.target.value })}
                placeholder="Salin kata bukti dari teks Jepang…"
                className="jp w-full rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => checkEssay('c')}
                className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
              >
                Periksa Jawaban C
              </button>
            </div>
            <EssayFeedback
              result={checkedEssay.c}
              showRomaji={showRomaji}
              onSpeak={tts.speak}
            />
          </section>

          {/* Step 6: Tulis & Rekam Suara (Soal D) */}
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
            <button
              type="button"
              onClick={() => handleToggleStep('step6')}
              className="flex items-start gap-2.5 text-left"
            >
              {checks.step6 ? (
                <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                  Langkah 6 • 20.30–21.00 WIB
                </span>
                <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                  Tulis &amp; Rekam Suaramu (Soal D)
                </h2>
              </div>
            </button>

            <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-3.5 text-sm text-slate-700 dark:text-slate-300 flex gap-2.5">
              <PenTool className="w-4 h-4 text-pine-600 shrink-0 mt-0.5" />
              <span>{lesson.writing.task}</span>
            </div>

            <div className="rounded-xl bg-navy-900 text-white p-4 space-y-3">
              <div className="text-xs font-bold text-pine-300">
                D. {lesson.writing.instruction}
              </div>
              <div className="jp text-xl sm:text-2xl font-bold tracking-wide">
                {lesson.writing.sentenceJp}
              </div>
              {showRomaji && (
                <div className="text-xs font-semibold text-amber-200 italic">
                  {kanaToRomaji(lesson.writing.sentenceJp)}
                </div>
              )}
              <SpeakAndCheck
                targetJp={lesson.writing.sentenceJp}
                targetReading={lesson.writing.sentenceJp}
                speechRate={data.settings?.speechRate || 0.9}
                soundEnabled={data.settings?.soundEnabled !== false}
                onSpeak={tts.speak}
                onSuccess={onRecordVoice}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                id={`day-${lesson.day}-draft-d`}
                name={`day-${lesson.day}-draft-d`}
                type="text"
                value={draft.d || ''}
                onChange={(e) => {
                  onSetDraft(lesson.day, { d: e.target.value });
                  if (checkedEssay.d) setCheckedEssay((p) => ({ ...p, d: null }));
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') checkEssay('d');
                }}
                placeholder="Arti kalimat D menurutmu…"
                className="flex-1 min-w-[200px] rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => checkEssay('d')}
                className="px-4 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
              >
                Periksa Jawaban D
              </button>
            </div>
            <EssayFeedback
              result={checkedEssay.d}
              showRomaji={showRomaji}
              onSpeak={tts.speak}
            />

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setPhase('siang')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4" /> Sesi Siang
              </button>
              <button
                type="button"
                onClick={() => setPhase('koreksi')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white font-bold text-sm"
              >
                Periksa A–D &amp; Tes Singkat <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ==================== FASE 3: KOREKSI & TES SINGKAT ==================== */}
      {phase === 'koreksi' && (
        <div className="space-y-4">
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                Kunci Jawaban Soal A–D
              </h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={checkAllEssays}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Nilai Semua A–D
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const allOpen = ['a', 'b', 'c', 'd'].every((k) => revealedKeys[k]);
                    setRevealedKeys(allOpen ? {} : { a: true, b: true, c: true, d: true });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-paper-darkElev text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  {['a', 'b', 'c', 'd'].every((k) => revealedKeys[k]) ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Tutup Semua
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Buka Semua Kunci
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { key: 'a', label: 'A', ans: lesson.answers.a },
                { key: 'b', label: 'B', ans: lesson.answers.b },
                { key: 'c', label: 'C', ans: lesson.answers.c },
                { key: 'd', label: 'D', ans: lesson.answers.d },
              ].map((item) => {
                const open = Boolean(revealedKeys[item.key]);
                return (
                  <div
                    key={item.key}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-paper-darkElev p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-pine-700 dark:text-pine-300">
                        Kunci Soal {item.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setRevealedKeys((p) => ({ ...p, [item.key]: !p[item.key] }))}
                        className="text-xs font-bold text-slate-500 hover:text-pine-700"
                      >
                        {open ? 'Tutup' : 'Lihat'}
                      </button>
                    </div>
                    {draft[item.key] && (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Jawabanmu: <span className="jp font-semibold text-sumi dark:text-slate-200">{draft[item.key]}</span>
                      </div>
                    )}
                    {checkedEssay[item.key] ? (
                      <EssayFeedback
                        result={checkedEssay[item.key]}
                        showRomaji={showRomaji}
                        onSpeak={tts.speak}
                      />
                    ) : open ? (
                      <EssayFeedback
                        result={evaluateEssayAnswer({
                          keyLetter: item.label,
                          userInput: draft[item.key] || '',
                          rawKey: item.ans,
                          questionText:
                            item.key === 'a'
                              ? lesson.grammar.questionA
                              : item.key === 'b'
                              ? lesson.grammar.questionB
                              : item.key === 'c'
                              ? lesson.reading.question
                              : lesson.writing.instruction,
                        })}
                        showRomaji={showRomaji}
                        onSpeak={tts.speak}
                      />
                    ) : (
                      <div className="text-xs italic text-slate-400">
                        Ketuk &ldquo;Lihat&rdquo; atau &ldquo;Nilai Semua A–D&rdquo; untuk melihat hasil &amp; alasannya.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Links Kunci IRODORI & Latihan Pola Tambahan */}
            {(lesson.answers.irodoriKeys.length > 0 || lesson.answers.worksheets.length > 0) && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Kunci IRODORI &amp; Latihan Tata Bahasa Tambahan:
                </div>
                <div className="flex flex-wrap gap-2">
                  {lesson.answers.irodoriKeys.map((lk, i) => (
                    <a
                      key={i}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pine-50 dark:bg-pine-950/50 border border-pine-200 dark:border-pine-800 text-xs font-bold text-pine-700 dark:text-pine-300"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      {lk.label} {lk.page ? `• ${lk.page}` : ''}
                    </a>
                  ))}
                  {lesson.answers.worksheets.map((lk, i) => (
                    <a
                      key={`ws-${i}`}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {lk.label} {lk.page ? `• ${lk.page}` : ''}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Tes Singkat 5 Kata */}
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5">
            <QuickTestWidget
              day={lesson.day}
              items={lesson.quickTest}
              allVocab={ALL_VOCAB}
              soundEnabled={data.settings?.soundEnabled !== false}
              onSpeak={tts.speak}
              onReviewVocab={onReviewVocab}
              onComplete={(score, total) => {
                onCompleteDay(lesson.day, score, total);
              }}
            />
          </section>
        </div>
      )}

      {/* Bottom Day Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <Link
          to={prevPath}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Hari {lesson.day > 1 ? lesson.day - 1 : 'Awal'}
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCompleteDay(lesson.day)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-paper-darkCard border border-pine-600 text-pine-700 dark:text-pine-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Hari Selesai ✓' : 'Tandai Selesai'}
          </button>
          <button
            type="button"
            onClick={() => navigate(nextPath)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
          >
            {TEST_BY_DAY.has(lesson.day + 1)
              ? `Ke ${TEST_BY_DAY.get(lesson.day + 1).title}`
              : `Hari ${lesson.day + 1}`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
