import { Volume2, RotateCw } from 'lucide-react';
import { kanaToRomaji } from '../../lib/romaji.js';
import { VocabIllustration } from '../VocabIllustration.jsx';

export function VocabFlashcardView({ activeCard, safeIdx, total, flipped, showRomaji, tts, onToggleFlip, onRate }) {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
        <span>Kartu {safeIdx + 1} / {total}</span>
        <span>{activeCard.levelLabel} • Hari {activeCard.day}</span>
      </div>

      <div onClick={onToggleFlip} className="min-h-[260px] rounded-3xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 shadow-soft p-7 flex flex-col items-center justify-center text-center cursor-pointer select-none transition-all hover:border-pine-400">
        <VocabIllustration item={activeCard} size="lg" showLabel className="mb-3" />
        <div className="jp text-4xl sm:text-5xl font-extrabold text-sumi dark:text-slate-50">{activeCard.jp}</div>
        {flipped ? (
          <div className="mt-5 space-y-2 animate-pop-in">
            {activeCard.hasKanji && <div className="jp text-lg font-bold text-pine-700 dark:text-pine-300">{activeCard.reading}</div>}
            <div className="text-base sm:text-lg font-semibold text-slate-700 dark:text-slate-200">{activeCard.meaning}</div>
            {showRomaji && <div className="text-xs font-semibold text-amberwarm-700 dark:text-amber-300 italic">{kanaToRomaji(activeCard.reading || activeCard.jp)}</div>}
          </div>
        ) : (
          <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-slate-400"><RotateCw className="w-3.5 h-3.5" /> Ketuk kartu untuk lihat bacaan &amp; arti</div>
        )}
      </div>

      <div className="flex justify-center">
        <button type="button" onClick={() => tts.speak(activeCard.reading || activeCard.jp)} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-paper-darkElev text-xs font-bold text-pine-700 dark:text-pine-300">
          <Volume2 className="w-4 h-4" /> Dengar Pelafalan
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
            <button key={b.q} type="button" onClick={() => onRate(b.q)} className={`${b.cls} py-3 px-2 rounded-xl font-bold text-xs flex flex-col items-center hover:opacity-90`}>
              <span>{b.label}</span><span className="text-[10px] opacity-80 font-medium">{b.sub}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
