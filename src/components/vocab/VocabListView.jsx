import { Volume2 } from 'lucide-react';
import { kanaToRomaji } from '../../lib/romaji.js';
import { VocabIllustration } from '../VocabIllustration.jsx';

export function VocabListView({ items, vocabStats, showRomaji, tts }) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((v) => {
        const st = vocabStats?.[v.id];
        const box = st?.box || 0;
        return (
          <div key={v.id} className="rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-3.5 flex items-start justify-between gap-2.5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-pine-300">
            <VocabIllustration item={v} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                <span>{v.levelLabel}</span><span>•</span><span>H{v.day}</span>
                {box > 0 && <span className="px-1.5 py-0.2 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300">Box {box}/5</span>}
                {st?.hardFlag && <span className="text-amberwarm-600">★ Sulit</span>}
              </div>
              <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                <span className="jp text-base font-bold text-sumi dark:text-slate-50">{v.jp}</span>
                {v.hasKanji && <span className="jp text-xs text-pine-700 dark:text-pine-300 font-medium">{v.reading}</span>}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{v.meaning}</div>
              {showRomaji && <div className="text-[11px] font-semibold text-amberwarm-700 dark:text-amber-300 italic mt-0.5">{kanaToRomaji(v.reading || v.jp)}</div>}
            </div>
            <button type="button" onClick={() => tts.speak(v.reading || v.jp)} className="shrink-0 h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center hover:bg-pine-50" aria-label={`Putar ${v.jp}`}>
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
