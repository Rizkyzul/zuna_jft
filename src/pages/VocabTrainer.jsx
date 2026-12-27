import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Volume2,
  RotateCw,
  Layers,
  CheckCircle2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { ALL_VOCAB } from '../data/curriculum.js';
import { getTodayKey, isVocabDue, isVocabMastered, checkSpeechOrTypedAnswer } from '../lib/srs.js';
import { SpeakAndCheck } from '../components/SpeakAndCheck.jsx';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { JapaneseKeyboardHelp } from '../components/JapaneseKeyboardHelp.jsx';
import { JftCustomVocabQuiz } from '../components/JftCustomVocabQuiz.jsx';
import { kanaToRomaji } from '../lib/romaji.js';
import { playDing, playWrongTone } from '../lib/soundEffects.js';

export function VocabTrainer({ data, tts, onUpdateSettings, onReviewVocab, onRecordVoice }) {
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';
  const initialDay = searchParams.get('day') || '';

  const [filter, setFilter] = useState(initialFilter); // all | due | hard | mastered | pemula | dasar1 | dasar2
  const [dayFilter, setDayFilter] = useState(initialDay);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState(initialDay ? 'flashcard' : 'list'); // list | flashcard | quiz
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [typedAns, setTypedAns] = useState('');
  const [quizFeedback, setQuizFeedback] = useState(null);

  const today = getTodayKey();
  const showRomaji = Boolean(data.settings?.showRomaji);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_VOCAB.filter((v) => {
      if (dayFilter && String(v.day) !== String(dayFilter)) return false;
      const st = data.vocabStats?.[v.id];
      if (filter === 'due' && !isVocabDue(st, today)) return false;
      if (filter === 'hard' && !st?.hardFlag) return false;
      if (filter === 'mastered' && !isVocabMastered(st)) return false;
      if (['pemula', 'dasar1', 'dasar2'].includes(filter) && v.level !== filter) return false;
      if (q) {
        return (
          v.jp.toLowerCase().includes(q) ||
          v.reading.toLowerCase().includes(q) ||
          v.meaning.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [data.vocabStats, filter, dayFilter, query, today]);

  const safeIdx = filtered.length > 0 ? cardIdx % filtered.length : 0;
  const activeCard = filtered[safeIdx];

  const handleRate = (quality) => {
    if (!activeCard) return;
    onReviewVocab(activeCard.id, quality);
    setFlipped(false);
    setTypedAns('');
    setQuizFeedback(null);
    setCardIdx((i) => i + 1);
  };

  const handleCheckTyped = () => {
    if (!activeCard) return;
    const ok = checkSpeechOrTypedAnswer(typedAns, [activeCard.jp, activeCard.reading]);
    setQuizFeedback(ok ? 'ok' : 'wrong');
    if (data.settings?.soundEnabled !== false) {
      if (ok) playDing();
      else playWrongTone();
    }
    onReviewVocab(activeCard.id, ok ? 'good' : 'again');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi dark:text-slate-50 flex items-center gap-2">
              <Layers className="w-5 h-5 text-pine-600" />
              Bank 480 Kosakata &amp; SRS
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Interval ulang otomatis mengikuti rencana: +1 hari, +3 hari, +7 hari, +14, dan +30 hari.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev gap-1">
            {[
              { id: 'list', label: 'Daftar' },
              { id: 'flashcard', label: 'Flashcard' },
              { id: 'mcq', label: 'Kuis Bebas' },
              { id: 'quiz', label: 'Uji Ketik & Suara' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setFlipped(false);
                  setQuizFeedback(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  tab === t.id
                    ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="vocab-search"
              name="vocab-search"
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCardIdx(0);
              }}
              placeholder="Cari kanji, kana, atau arti Indonesia…"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-sm"
            />
          </div>

          {dayFilter && (
            <button
              type="button"
              onClick={() => setDayFilter('')}
              className="px-3 py-2 rounded-xl bg-pine-100 text-pine-800 text-xs font-bold"
            >
              Hari {dayFilter} ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: `Semua (${ALL_VOCAB.length})` },
            { id: 'due', label: 'Jatuh Tempo' },
            { id: 'hard', label: 'Sulit ★' },
            { id: 'mastered', label: 'Dikuasai' },
            { id: 'pemula', label: 'Pemula A1' },
            { id: 'dasar1', label: 'Dasar 1 A2' },
            { id: 'dasar2', label: 'Dasar 2 A2' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setCardIdx(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                filter === f.id
                  ? 'bg-pine-600 text-white border-pine-600'
                  : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <SpeechSpeedBar
          compact
          rate={data.settings?.speechRate || 0.9}
          onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })}
          onTestSpeak={tts.speak}
          showRomaji={showRomaji}
          onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
        />
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-pine-500 mx-auto" />
          <div className="text-base font-extrabold">Tidak ada kata di filter ini.</div>
          <p className="text-xs text-slate-500">
            Coba pilih filter &ldquo;Semua&rdquo; atau mulai belajar dari Hari 1 untuk mengisi antrean SRS.
          </p>
        </div>
      )}

      {/* LIST VIEW */}
      {tab === 'list' && filtered.length > 0 && (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => {
            const st = data.vocabStats?.[v.id];
            const box = st?.box || 0;
            return (
              <div
                key={v.id}
                className="rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-3.5 flex items-start justify-between gap-2 shadow-soft"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <span>{v.levelLabel}</span>
                    <span>•</span>
                    <span>H{v.day}</span>
                    {box > 0 && (
                      <span className="px-1.5 py-0.2 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300">
                        Box {box}/5
                      </span>
                    )}
                    {st?.hardFlag && <span className="text-amberwarm-600">★ Sulit</span>}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                    <span className="jp text-base font-bold text-sumi dark:text-slate-50">{v.jp}</span>
                    {v.hasKanji && (
                      <span className="jp text-xs text-pine-700 dark:text-pine-300 font-medium">
                        {v.reading}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{v.meaning}</div>
                  {showRomaji && (
                    <div className="text-[11px] font-semibold text-amberwarm-700 dark:text-amber-300 italic mt-0.5">
                      {kanaToRomaji(v.reading || v.jp)}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => tts.speak(v.reading || v.jp)}
                  className="shrink-0 h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center hover:bg-pine-50"
                  aria-label={`Putar ${v.jp}`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* FLASHCARD VIEW */}
      {tab === 'flashcard' && activeCard && (
        <div className="mx-auto max-w-xl space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>
              Kartu {safeIdx + 1} / {filtered.length}
            </span>
            <span>
              {activeCard.levelLabel} • Hari {activeCard.day}
            </span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[260px] rounded-3xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 shadow-soft p-7 flex flex-col items-center justify-center text-center cursor-pointer select-none transition-all hover:border-pine-400"
          >
            <div className="jp text-4xl sm:text-5xl font-extrabold text-sumi dark:text-slate-50">
              {activeCard.jp}
            </div>
            {flipped ? (
              <div className="mt-5 space-y-2 animate-pop-in">
                {activeCard.hasKanji && (
                  <div className="jp text-lg font-bold text-pine-700 dark:text-pine-300">
                    {activeCard.reading}
                  </div>
                )}
                <div className="text-base sm:text-lg font-semibold text-slate-700 dark:text-slate-200">
                  {activeCard.meaning}
                </div>
                {showRomaji && (
                  <div className="text-xs font-semibold text-amberwarm-700 dark:text-amber-300 italic">
                    {kanaToRomaji(activeCard.reading || activeCard.jp)}
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <RotateCw className="w-3.5 h-3.5" />
                Ketuk kartu untuk lihat bacaan &amp; arti
              </div>
            )}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => tts.speak(activeCard.reading || activeCard.jp)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-paper-darkElev text-xs font-bold text-pine-700 dark:text-pine-300"
            >
              <Volume2 className="w-4 h-4" />
              Dengar Pelafalan
            </button>
          </div>

          {flipped && (
            <div className="grid grid-cols-4 gap-2">
              {[
                { q: 'again', label: 'Ulangi', sub: '+1 hr', cls: 'bg-rose-600 text-white' },
                { q: 'hard', label: 'Sulit', sub: '+1–3 hr', cls: 'bg-amberwarm-600 text-white' },
                { q: 'good', label: 'Hafal', sub: '+3–7 hr', cls: 'bg-pine-600 text-white' },
                { q: 'easy', label: 'Mudah', sub: '+7–14 hr', cls: 'bg-navy-900 text-white' },
              ].map((b) => (
                <button
                  key={b.q}
                  type="button"
                  onClick={() => handleRate(b.q)}
                  className={`${b.cls} py-3 px-2 rounded-xl font-bold text-xs flex flex-col items-center hover:opacity-90`}
                >
                  <span>{b.label}</span>
                  <span className="text-[10px] opacity-80 font-medium">{b.sub}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MCQ CUSTOM QUIZ VIEW */}
      {tab === 'mcq' && (
        <JftCustomVocabQuiz
          pool={filtered}
          allPool={ALL_VOCAB}
          soundEnabled={data.settings?.soundEnabled}
          tts={tts}
          onReviewVocab={onReviewVocab}
        />
      )}

      {/* VOICE & TYPE QUIZ VIEW */}
      {tab === 'quiz' && activeCard && (
        <div className="mx-auto max-w-xl rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 shadow-soft p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>
              Soal {safeIdx + 1} / {filtered.length}
            </span>
            <JapaneseKeyboardHelp compact />
          </div>

          <div className="text-center py-3">
            <div className="text-xs font-bold uppercase tracking-wider text-pine-700 dark:text-pine-300">
              Ucapkan atau ketik bahasa Jepangnya:
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-sumi dark:text-slate-50">
              {activeCard.meaning}
            </div>
          </div>

          <div className="flex gap-2">
            <input
              id="vocab-quiz-input"
              name="vocab-quiz-input"
              type="text"
              value={typedAns}
              onChange={(e) => setTypedAns(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !quizFeedback) handleCheckTyped();
              }}
              placeholder="Ketik hiragana / kanji…"
              className="jp flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-base"
            />
            <button
              type="button"
              onClick={handleCheckTyped}
              className="px-5 py-3 rounded-xl bg-pine-600 hover:bg-pine-700 text-white font-bold text-sm"
            >
              Cek
            </button>
          </div>

          <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
            <SpeakAndCheck
              targetJp={activeCard.jp}
              targetReading={activeCard.reading}
              speechRate={data.settings?.speechRate || 0.9}
              soundEnabled={data.settings?.soundEnabled !== false}
              onSpeak={tts.speak}
              onSuccess={() => {
                setQuizFeedback('ok');
                onReviewVocab(activeCard.id, 'good');
                onRecordVoice?.();
              }}
            />
          </div>

          {quizFeedback && (
            <div
              className={`rounded-xl p-4 flex items-center justify-between gap-3 ${
                quizFeedback === 'ok'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800'
              }`}
            >
              <div>
                <div className="text-xs font-extrabold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {quizFeedback === 'ok' ? 'Benar! Lanjut mantap.' : 'Perlu diulang — dijadwalkan besok.'}
                </div>
                <div className="jp text-lg font-bold mt-0.5">
                  {activeCard.jp}{' '}
                  {activeCard.hasKanji && (
                    <span className="text-sm font-medium opacity-80">({activeCard.reading})</span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuizFeedback(null);
                  setTypedAns('');
                  setCardIdx((i) => i + 1);
                }}
                className="px-4 py-2 rounded-xl bg-navy-900 dark:bg-slate-100 text-white dark:text-navy-900 text-xs font-bold"
              >
                Berikutnya →
              </button>
            </div>
          )}
        </div>
      )}

      <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
        <BookOpen className="w-3.5 h-3.5" />
        Tips: Gunakan filter &ldquo;Jatuh Tempo&rdquo; di awal setiap sesi siang (13.00–13.20 WIB).
      </div>
    </div>
  );
}
