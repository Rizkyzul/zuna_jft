import { useState } from 'react';
import { SSW_WORK_PHRASES } from '../../data/ssw.js';
import { SpeakAndCheck } from '../SpeakAndCheck.jsx';
import { kanaToRomaji } from '../../lib/romaji.js';

export function SswPhrasesTab({ showRomaji, speechRate, soundEnabled, tts, onRecordVoice }) {
  const [idx, setIdx] = useState(0);
  const current = SSW_WORK_PHRASES[idx];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-navy-900 text-white p-5 space-y-3 shadow-soft-dark">
        <div className="text-xs font-bold text-pine-300">Latihan Aktif ({idx + 1}/{SSW_WORK_PHRASES.length}) • {current.category}</div>
        <div className="jp text-xl sm:text-2xl font-extrabold leading-snug">{current.jp}</div>
        <div className="jp text-xs text-pine-200">{current.reading}</div>
        {showRomaji && <div className="text-xs font-semibold text-amber-200 italic">{kanaToRomaji(current.reading)}</div>}
        <div className="text-sm text-slate-200">{current.meaning}</div>
        <SpeakAndCheck targetJp={current.jp} targetReading={current.reading} speechRate={speechRate} soundEnabled={soundEnabled} onSpeak={tts.speak} onSuccess={onRecordVoice} />
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {SSW_WORK_PHRASES.map((p, i) => (
          <button
            key={p.jp}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-xl border p-4 text-left transition-colors ${idx === i ? 'bg-pine-50 dark:bg-pine-950/40 border-pine-500' : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-800 hover:border-pine-400'}`}
          >
            <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">{p.category}</div>
            <div className="jp text-sm font-bold text-sumi dark:text-slate-100 mt-1">{p.jp}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{p.meaning}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
