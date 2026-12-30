import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Moon,
  Sun,
} from 'lucide-react';
import { ALL_VOCAB, TEST_BY_DAY, getDayEntry } from '../data/curriculum.js';
import { getTodayKey, getStudyDateForDay, isVocabDue } from '../lib/srs.js';
import { evaluateEssayAnswer } from '../lib/essayValidator.js';
import { buildStudySchedule } from '../lib/studySchedule.js';
import { playDing, playWrongTone } from '../lib/soundEffects.js';
import { StudyTimer } from '../components/StudyTimer.jsx';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { ReviewDayView } from '../components/lesson/ReviewDayView.jsx';
import { LessonSiangPhase } from '../components/lesson/LessonSiangPhase.jsx';
import { LessonMalamPhase } from '../components/lesson/LessonMalamPhase.jsx';
import { LessonKoreksiPhase } from '../components/lesson/LessonKoreksiPhase.jsx';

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

  const [phase, setPhase] = useState('siang');
  const [hideMode, setHideMode] = useState('none');
  const [revealedKeys, setRevealedKeys] = useState({});
  const [revealVocab, setRevealVocab] = useState({});
  const [checkedEssay, setCheckedEssay] = useState({});

  useEffect(() => {
    setPhase('siang');
    setRevealedKeys({});
    setRevealVocab({});
    setCheckedEssay({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dayNum]);

  const dueSrsCount = useMemo(() => {
    const today = getTodayKey();
    return ALL_VOCAB.filter((v) => v.day < dayNum && isVocabDue(data.vocabStats?.[v.id], today)).length;
  }, [data.vocabStats, dayNum]);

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
          <Link to={`/tes/${t.id}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amberwarm-600 hover:bg-amberwarm-700 text-white font-bold text-sm">
            <ClipboardCheck className="w-4 h-4" /> Buka {t.title}
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold">
            Kembali ke Kalender
          </Link>
        </div>
      </div>
    );
  }

  if (entry?.type === 'review') {
    return (
      <ReviewDayView
        review={entry.item}
        data={data}
        onToggleCheck={onToggleCheck}
        onCompleteDay={onCompleteDay}
      />
    );
  }

  const lesson = entry?.item;
  if (!lesson) {
    return (
      <div className="mx-auto max-w-xl text-center py-12">
        <p className="font-bold">Hari tidak ditemukan.</p>
        <Link to="/" className="text-pine-600 underline text-sm mt-2 inline-block">Kembali ke Beranda</Link>
      </div>
    );
  }

  const checks = data.dayChecks?.[lesson.day] || {};
  const draft = data.dayDrafts?.[lesson.day] || {};
  const isCompleted = Boolean(data.completedDays?.[lesson.day]);
  const showReadingDefault = data.settings?.showReading !== false;
  const showRomaji = Boolean(data.settings?.showRomaji);
  const sched = useMemo(() => buildStudySchedule(data.settings?.studySchedule), [data.settings?.studySchedule]);
  const dynamicDate = getStudyDateForDay(data.settings?.startDate, lesson.day);

  const prevPath = lesson.day > 1 ? (TEST_BY_DAY.has(lesson.day - 1) ? `/tes/${TEST_BY_DAY.get(lesson.day - 1).id}` : `/hari/${lesson.day - 1}`) : '/';
  const nextPath = lesson.day < 65 ? (TEST_BY_DAY.has(lesson.day + 1) ? `/tes/${TEST_BY_DAY.get(lesson.day + 1).id}` : `/hari/${lesson.day + 1}`) : '/';

  const getQuestionText = (letter) =>
    letter === 'a'
      ? lesson.grammar.questionA
      : letter === 'b'
      ? lesson.grammar.questionB
      : letter === 'c'
      ? lesson.reading.question
      : lesson.writing.instruction;

  const handleDraftChange = (key, value, clearCheck = true) => {
    onSetDraft(lesson.day, { [key]: value });
    if (clearCheck && checkedEssay[key]) {
      setCheckedEssay((p) => ({ ...p, [key]: null }));
    }
  };

  const checkEssay = (letter) => {
    const res = evaluateEssayAnswer({
      keyLetter: letter.toUpperCase(),
      userInput: draft[letter] || '',
      rawKey: lesson.answers[letter] || '',
      questionText: getQuestionText(letter),
    });
    setCheckedEssay((p) => ({ ...p, [letter]: res }));
    if (res.status === 'correct' && data.settings?.soundEnabled !== false) playDing();
    else if (res.status === 'wrong' && data.settings?.soundEnabled !== false) playWrongTone();
  };

  const checkAllEssays = () => {
    const next = {};
    for (const letter of ['a', 'b', 'c', 'd']) {
      next[letter] = evaluateEssayAnswer({
        keyLetter: letter.toUpperCase(),
        userInput: draft[letter] || '',
        rawKey: lesson.answers[letter] || '',
        questionText: getQuestionText(letter),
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
              <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
            </span>
          )}
        </div>
        <h1 className="mt-2.5 text-xl sm:text-2xl font-extrabold leading-tight">{lesson.title}</h1>
        <p className="mt-1 jp text-sm text-pine-200 font-semibold">{lesson.pattern}</p>

        <div className="mt-5 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/10">
          {[
            { id: 'siang', label: `1. ${sched.s1Period}`, sub: sched.s1Short, icon: Sun },
            { id: 'malam', label: `2. ${sched.s2Period}`, sub: sched.s2Short, icon: Moon },
            { id: 'koreksi', label: '3. Kunci & Tes', sub: '5 Kata SRS', icon: ClipboardCheck },
          ].map(({ id, label, sub, icon: Icon }) => {
            const active = phase === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setPhase(id)}
                className={`px-2 py-2.5 rounded-lg text-center transition-all flex flex-col items-center justify-center gap-0.5 ${
                  active ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold">
                  <Icon className="w-3.5 h-3.5" /> {label}
                </span>
                <span className={`text-[10px] font-semibold ${active ? 'text-slate-500' : 'text-slate-300'}`}>
                  {sub}
                </span>
              </button>
            );
          })}
        </div>
      </section>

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

      {phase === 'siang' && (
        <LessonSiangPhase
          lesson={lesson}
          sched={sched}
          checks={checks}
          draft={draft}
          vocabStats={data.vocabStats}
          dueSrsCount={dueSrsCount}
          hideMode={hideMode}
          revealVocab={revealVocab}
          showReadingDefault={showReadingDefault}
          showRomaji={showRomaji}
          checkedEssay={checkedEssay}
          tts={tts}
          onToggleStep={(key) => onToggleCheck(lesson.day, key)}
          onSetHideMode={(m) => {
            setHideMode(m);
            setRevealVocab({});
          }}
          onToggleRevealVocab={(idx) => setRevealVocab((p) => ({ ...p, [idx]: !p[idx] }))}
          onReviewVocab={onReviewVocab}
          onDraftChange={handleDraftChange}
          onCheckEssay={checkEssay}
          onNextPhase={() => setPhase('malam')}
        />
      )}

      {phase === 'malam' && (
        <LessonMalamPhase
          lesson={lesson}
          sched={sched}
          checks={checks}
          draft={draft}
          settings={data.settings}
          showRomaji={showRomaji}
          checkedEssay={checkedEssay}
          tts={tts}
          onToggleStep={(key) => onToggleCheck(lesson.day, key)}
          onDraftChange={handleDraftChange}
          onCheckEssay={checkEssay}
          onRecordVoice={onRecordVoice}
          onPrevPhase={() => setPhase('siang')}
          onNextPhase={() => setPhase('koreksi')}
        />
      )}

      {phase === 'koreksi' && (
        <LessonKoreksiPhase
          lesson={lesson}
          draft={draft}
          settings={data.settings}
          showRomaji={showRomaji}
          revealedKeys={revealedKeys}
          checkedEssay={checkedEssay}
          tts={tts}
          onCheckAllEssays={checkAllEssays}
          onToggleRevealKey={(k) => setRevealedKeys((p) => ({ ...p, [k]: !p[k] }))}
          onToggleRevealAll={() => {
            const allOpen = ['a', 'b', 'c', 'd'].every((k) => revealedKeys[k]);
            setRevealedKeys(allOpen ? {} : { a: true, b: true, c: true, d: true });
          }}
          onReviewVocab={onReviewVocab}
          onCompleteDay={onCompleteDay}
        />
      )}

      {/* Bottom Day Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <Link to={prevPath} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold">
          <ArrowLeft className="w-4 h-4" /> Hari {lesson.day > 1 ? lesson.day - 1 : 'Awal'}
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCompleteDay(lesson.day)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              isCompleted ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-paper-darkCard border border-pine-600 text-pine-700 dark:text-pine-300'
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
            {TEST_BY_DAY.has(lesson.day + 1) ? `Ke ${TEST_BY_DAY.get(lesson.day + 1).title}` : `Hari ${lesson.day + 1}`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
