import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { DAILY_PHRASES_CATEGORIES } from '../../data/bekal/phrases.js';
import { kanaToRomaji } from '../../lib/romaji.js';

export function DailyPhrasesTab({ showRomaji, tts }) {
  const [cat, setCat] = useState(DAILY_PHRASES_CATEGORIES[0].id);
  const current = DAILY_PHRASES_CATEGORIES.find((c) => c.id === cat) || DAILY_PHRASES_CATEGORIES[0];

  return (
    <section className="rounded-2xl bg-white dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] p-5 space-y-4 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Frasa Hidup &amp; Darurat di Jepang
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {DAILY_PHRASES_CATEGORIES.reduce((n, c) => n + c.items.length, 0)} kalimat praktis dalam {DAILY_PHRASES_CATEGORIES.length} situasi kehidupan, balai kota &amp; tempat kerja.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DAILY_PHRASES_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                cat === c.id
                  ? 'bg-[#C9352B] text-white border-[#C9352B]'
                  : 'bg-slate-50 dark:bg-[#192340] border-slate-200 dark:border-[#27345A] text-slate-600 dark:text-slate-300'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {current.items.map((p) => (
          <div
            key={p.jp}
            className="rounded-xl bg-slate-50 dark:bg-[#192340] border border-slate-200/80 dark:border-[#27345A] p-4 flex flex-col justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="jp text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {p.jp}
              </div>
              {showRomaji && (
                <div className="text-xs italic font-semibold text-amber-600 dark:text-amber-300">
                  {kanaToRomaji(p.read)}
                </div>
              )}
              <div className="text-sm font-bold text-teal-700 dark:text-teal-300">{p.id}</div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{p.tip}</p>
            </div>

            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => tts.speak(p.jp)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C9352B] text-white text-xs font-bold hover:opacity-90"
              >
                <Volume2 className="w-3.5 h-3.5" /> Dengar
              </button>
              <button
                type="button"
                onClick={() => tts.speak(p.jp, 0.55)}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#11182D] border border-slate-200 dark:border-[#27345A] text-xs font-bold"
              >
                Pelan 0.55×
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
