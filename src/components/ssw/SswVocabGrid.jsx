import { useEffect, useState } from 'react';
import { Eye, EyeOff, Volume2 } from 'lucide-react';
import { kanaToRomaji } from '../../lib/romaji.js';
import { VocabIllustration } from '../VocabIllustration.jsx';

export function SswVocabGrid({ items, prefix, showRomaji, tts }) {
  const [hideMeaning, setHideMeaning] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setRevealed({});
  }, [items, prefix, hideMeaning]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {items.length} istilah inti kerja lapangan &amp; ujian. Ketuk ikon suara untuk mendengar pelafalan.
        </p>
        <button
          type="button"
          onClick={() => { setHideMeaning((h) => !h); setRevealed({}); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-paper-darkCard"
        >
          {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {hideMeaning ? 'Tampilkan Arti' : 'Tutup Arti (Uji Diri)'}
        </button>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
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
                <div className="jp text-base font-extrabold text-sumi dark:text-slate-50">{v.jp}</div>
                <div className="jp text-[11px] font-semibold text-pine-700 dark:text-pine-300">{v.reading}</div>
                {showRomaji && <div className="text-[10.5px] font-semibold text-amberwarm-700 dark:text-amber-300 italic">{kanaToRomaji(v.reading)}</div>}
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">{masked ? 'Ketuk untuk lihat arti' : v.meaning}</div>
              </div>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); tts.speak(v.reading); }}
                className="shrink-0 h-8 w-8 rounded-lg bg-pine-50 dark:bg-pine-950/50 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center"
                aria-label={`Putar ${v.jp}`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
