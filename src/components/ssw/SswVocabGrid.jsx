import { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, Volume2, RotateCw, ChevronLeft, ChevronRight, LayoutGrid, Layers, HelpCircle } from 'lucide-react';
import { kanaToRomaji } from '../../lib/romaji.js';
import { VocabIllustration } from '../VocabIllustration.jsx';
import { JftCustomVocabQuiz } from '../JftCustomVocabQuiz.jsx';

export function SswVocabGrid({ items, allSswVocab, prefix, sectorName, soundEnabled, showRomaji, tts }) {
  const [mode, setMode] = useState('grid'); // grid | flashcard | quiz
  const [hideMeaning, setHideMeaning] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setRevealed({});
    setCardIdx(0);
    setFlipped(false);
  }, [items, prefix, hideMeaning]);

  const quizPool = useMemo(
    () => items.map((v, idx) => ({ ...v, id: `${v.sectorName || prefix}:${v.jp}:${idx}` })),
    [items, prefix]
  );

  const allQuizPool = useMemo(
    () => (allSswVocab?.length >= 4 ? allSswVocab : quizPool),
    [allSswVocab, quizPool]
  );

  const safeCard = items.length > 0 ? items[cardIdx % items.length] : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {items.length} istilah inti kerja lapangan &amp; ujian. Ketuk ikon suara untuk mendengar pelafalan.
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev gap-1">
            {[
              { id: 'grid', label: 'Daftar', icon: LayoutGrid },
              { id: 'flashcard', label: 'Flashcard', icon: Layers },
              { id: 'quiz', label: 'Kuis', icon: HelpCircle },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => { setMode(id); setFlipped(false); }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  mode === id
                    ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {mode === 'grid' && (
            <button
              type="button"
              onClick={() => { setHideMeaning((h) => !h); setRevealed({}); }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-paper-darkCard"
            >
              {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideMeaning ? 'Tampilkan Arti' : 'Tutup Arti (Uji Diri)'}
            </button>
          )}
        </div>
      </div>

      {mode === 'grid' && (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((v, idx) => {
            const key = `${v.sectorName || prefix}-${v.jp}-${idx}`;
            const masked = hideMeaning && !revealed[key];
            return (
              <div
                key={key}
                onClick={() => { if (hideMeaning) setRevealed((p) => ({ ...p, [key]: !p[key] })); }}
                className={`rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-3.5 flex items-start justify-between gap-2.5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 ${hideMeaning ? 'cursor-pointer hover:border-pine-500' : ''}`}
              >
                <VocabIllustration item={v} size="sm" />
                <div className="min-w-0 flex-1">
                  {v.sectorName && (
                    <div className="text-[9.5px] font-extrabold uppercase tracking-wide text-pine-700 dark:text-pine-300 mb-0.5 truncate">
                      {v.sectorName}
                    </div>
                  )}
                  <div className="jp text-base font-extrabold text-sumi dark:text-slate-50 leading-snug">{v.jp}</div>
                  <div className="jp text-[11px] font-semibold text-pine-700 dark:text-pine-300">{v.reading}</div>
                  {showRomaji && <div className="text-[10.5px] font-semibold text-amberwarm-700 dark:text-amber-300 italic">{kanaToRomaji(v.reading)}</div>}
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">{masked ? 'Ketuk untuk lihat arti' : v.meaning}</div>
                </div>
                <div className="shrink-0 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); tts.speak(v.reading); }}
                    className="h-8 w-8 rounded-lg bg-pine-50 dark:bg-pine-950/50 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center"
                    aria-label={`Putar ${v.jp}`}
                    title="Putar suara"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); tts.speak(v.reading, 0.55); }}
                    className="h-6 w-8 rounded-md bg-slate-100 dark:bg-paper-darkElev text-[10px] font-extrabold text-slate-600 dark:text-slate-300 inline-flex items-center justify-center"
                    title="Putar pelan 0.55×"
                    aria-label={`Putar pelan ${v.jp}`}
                  >
                    0.5×
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {mode === 'flashcard' && safeCard && (
        <div className="mx-auto max-w-lg rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Kartu SSW {sectorName ? `(${sectorName})` : ''}</span>
            <span>{(cardIdx % items.length) + 1} / {items.length}</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[210px] rounded-2xl bg-gradient-to-br from-slate-50 to-pine-50/40 dark:from-[#192340] dark:to-[#11182D] border-2 border-dashed border-slate-200 dark:border-[#27345A] p-6 flex flex-col items-center justify-center text-center gap-2 transition-transform active:scale-[0.99]"
          >
            <VocabIllustration item={safeCard} size="lg" showLabel />
            <div className="jp text-3xl sm:text-4xl font-extrabold text-sumi dark:text-white mt-1">{safeCard.jp}</div>
            {flipped ? (
              <div className="space-y-1 pt-2 animate-fade-up">
                <div className="jp text-sm font-bold text-pine-700 dark:text-pine-300">{safeCard.reading}</div>
                {showRomaji && <div className="text-xs italic text-amberwarm-700 dark:text-amber-300">{kanaToRomaji(safeCard.reading)}</div>}
                <div className="text-base font-extrabold text-sumi dark:text-amber-200 pt-1">{safeCard.meaning}</div>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 pt-2">
                <RotateCw className="w-3.5 h-3.5" /> Ketuk kartu untuk melihat cara baca &amp; arti
              </div>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => tts.speak(safeCard.reading)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pine-600 text-white text-xs font-bold"
              >
                <Volume2 className="w-4 h-4" /> Dengar
              </button>
              <button
                type="button"
                onClick={() => tts.speak(safeCard.reading, 0.55)}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-paper-darkElev text-xs font-bold"
              >
                Pelan 0.55×
              </button>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => { setFlipped(false); setCardIdx((i) => (i - 1 + items.length) % items.length); }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                <ChevronLeft className="w-4 h-4" /> Sebelumnya
              </button>
              <button
                type="button"
                onClick={() => { setFlipped(false); setCardIdx((i) => (i + 1) % items.length); }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#C9352B] text-white text-xs font-bold"
              >
                Berikutnya <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === 'quiz' && (
        <JftCustomVocabQuiz
          pool={quizPool}
          allPool={allQuizPool}
          soundEnabled={soundEnabled}
          tts={tts}
          title={`Kuis Kosakata SSW — ${sectorName || 'Semua Bidang'}`}
          completionNote="Mantap! Latih terus kosakata lapangan SSW hingga cepat mengenali kanji dan istilah kerja di tempat kerja."
        />
      )}
    </div>
  );
}
