import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Layers, Sparkles, BookOpen } from 'lucide-react';
import { ALL_VOCAB } from '../data/curriculum.js';
import { getTodayKey, isVocabDue, isVocabMastered, checkSpeechOrTypedAnswer } from '../lib/srs.js';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { JftCustomVocabQuiz } from '../components/JftCustomVocabQuiz.jsx';
import { VocabListView } from '../components/vocab/VocabListView.jsx';
import { VocabFlashcardView } from '../components/vocab/VocabFlashcardView.jsx';
import { VocabQuizView } from '../components/vocab/VocabQuizView.jsx';
import { playDing, playWrongTone } from '../lib/soundEffects.js';

export function VocabTrainer({ data, tts, onUpdateSettings, onReviewVocab, onRecordVoice }) {
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';
  const initialDay = searchParams.get('day') || '';

  const [filter, setFilter] = useState(initialFilter);
  const [dayFilter, setDayFilter] = useState(initialDay);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState(initialDay ? 'flashcard' : 'list');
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
      if (q) return v.jp.toLowerCase().includes(q) || v.reading.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q);
      return true;
    });
  }, [data.vocabStats, filter, dayFilter, query, today]);

  const safeIdx = filtered.length > 0 ? cardIdx % filtered.length : 0;
  const activeCard = filtered[safeIdx];

  const handleRate = (quality) => {
    if (!activeCard) return;
    onReviewVocab(activeCard.id, quality);
    setFlipped(false); setTypedAns(''); setQuizFeedback(null); setCardIdx((i) => i + 1);
  };

  const handleCheckTyped = () => {
    if (!activeCard) return;
    const ok = checkSpeechOrTypedAnswer(typedAns, [activeCard.jp, activeCard.reading]);
    setQuizFeedback(ok ? 'ok' : 'wrong');
    if (data.settings?.soundEnabled !== false) { if (ok) playDing(); else playWrongTone(); }
    onReviewVocab(activeCard.id, ok ? 'good' : 'again');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi dark:text-slate-50 flex items-center gap-2">
              <Layers className="w-5 h-5 text-pine-600" /> Bank 480 Kosakata &amp; SRS
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Interval ulang otomatis: +1, +3, +7, +14, dan +30 hari.</p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev gap-1">
            {[
              { id: 'list', label: 'Daftar' },
              { id: 'flashcard', label: 'Flashcard' },
              { id: 'mcq', label: 'Kuis Bebas' },
              { id: 'quiz', label: 'Uji Ketik & Suara' },
            ].map((t) => (
              <button key={t.id} type="button" onClick={() => { setTab(t.id); setFlipped(false); setQuizFeedback(null); }} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${tab === t.id ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:flex-1 sm:min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input id="vocab-search" name="vocab-search" type="text" value={query} onChange={(e) => { setQuery(e.target.value); setCardIdx(0); }} placeholder="Cari kanji, kana, atau arti Indonesia…" className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-sm" />
          </div>
          {dayFilter && <button type="button" onClick={() => setDayFilter('')} className="px-3 py-2 rounded-xl bg-pine-100 text-pine-800 text-xs font-bold">Hari {dayFilter} ✕</button>}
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
            <button key={f.id} type="button" onClick={() => { setFilter(f.id); setCardIdx(0); setFlipped(false); }} className={`px-3 py-1.5 rounded-full text-xs font-bold border ${filter === f.id ? 'bg-pine-600 text-white border-pine-600' : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}`}>
              {f.label}
            </button>
          ))}
        </div>

        <SpeechSpeedBar compact rate={data.settings?.speechRate || 0.9} onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })} onTestSpeak={tts.speak} showRomaji={showRomaji} onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })} />
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-pine-500 mx-auto" />
          <div className="text-base font-extrabold">Tidak ada kata di filter ini.</div>
        </div>
      )}

      {tab === 'list' && filtered.length > 0 && <VocabListView items={filtered} vocabStats={data.vocabStats} showRomaji={showRomaji} tts={tts} />}
      {tab === 'flashcard' && activeCard && <VocabFlashcardView activeCard={activeCard} safeIdx={safeIdx} total={filtered.length} flipped={flipped} showRomaji={showRomaji} tts={tts} onToggleFlip={() => setFlipped((f) => !f)} onRate={handleRate} />}
      {tab === 'mcq' && <JftCustomVocabQuiz pool={filtered} allPool={ALL_VOCAB} soundEnabled={data.settings?.soundEnabled} tts={tts} onReviewVocab={onReviewVocab} />}
      {tab === 'quiz' && activeCard && (
        <VocabQuizView
          activeCard={activeCard} safeIdx={safeIdx} total={filtered.length} typedAns={typedAns} setTypedAns={setTypedAns}
          quizFeedback={quizFeedback} speechRate={data.settings?.speechRate || 0.9} soundEnabled={data.settings?.soundEnabled !== false} tts={tts}
          onCheckTyped={handleCheckTyped} onVoiceSuccess={() => { setQuizFeedback('ok'); onReviewVocab(activeCard.id, 'good'); onRecordVoice?.(); }}
          onNext={() => { setQuizFeedback(null); setTypedAns(''); setCardIdx((i) => i + 1); }}
        />
      )}

      <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
        <BookOpen className="w-3.5 h-3.5" /> Tips: Gunakan filter &ldquo;Jatuh Tempo&rdquo; di awal sesi siang.
      </div>
    </div>
  );
}
