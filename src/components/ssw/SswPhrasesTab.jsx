import { useMemo, useState } from 'react';
import { Volume2, MessageCircle, ArrowLeftRight } from 'lucide-react';
import { SSW_WORK_PHRASES } from '../../data/ssw.js';
import { WORK_CONVERSATIONS } from '../../data/ssw/workDialogs.js';
import { SpeakAndCheck } from '../SpeakAndCheck.jsx';
import { kanaToRomaji } from '../../lib/romaji.js';

const GROUPS = [
  { id: 'all', label: 'Semua' },
  { id: 'sector', label: 'Khusus Bidang' },
  { id: 'salam', label: 'Salam & Shift' },
  { id: 'horenso', label: 'Hou-Ren-So' },
  { id: 'instruksi', label: 'Instruksi & Ulang' },
  { id: 'safety', label: 'Masalah & K3' },
  { id: 'kesehatan', label: 'Sakit, Cuti & Asrama' },
];

export function SswPhrasesTab({ activeSector, showRomaji, speechRate, soundEnabled, tts, onRecordVoice }) {
  const [group, setGroup] = useState('all');
  const [idx, setIdx] = useState(0);
  const [convIdx, setConvIdx] = useState(0);

  const sectorPhrases = useMemo(
    () =>
      (activeSector?.workPhrases || []).map((p) => ({
        group: 'sector',
        category: `${activeSector.name} • ${p.ctx}`,
        jp: p.jp,
        reading: p.reading,
        meaning: p.meaning,
      })),
    [activeSector]
  );

  const allItems = useMemo(() => [...sectorPhrases, ...SSW_WORK_PHRASES], [sectorPhrases]);

  const filtered = useMemo(
    () => (group === 'all' ? allItems : allItems.filter((p) => p.group === group)),
    [allItems, group]
  );

  const safeIdx = filtered.length > 0 ? idx % filtered.length : 0;
  const current = filtered[safeIdx] || allItems[0];
  const activeConv = WORK_CONVERSATIONS[convIdx] || WORK_CONVERSATIONS[0];

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5">
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => { setGroup(g.id); setIdx(0); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              group === g.id
                ? 'bg-[#C9352B] text-white border-[#C9352B]'
                : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {g.id === 'sector' ? `Khusus ${activeSector?.name || 'Bidang'}` : g.label}
          </button>
        ))}
      </div>

      {current && (
        <div className="rounded-2xl bg-navy-900 text-white p-5 space-y-3 shadow-soft-dark">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-pine-300">
            <span>
              Latihan Aktif ({safeIdx + 1}/{filtered.length}) • {current.category}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => tts.speak(current.jp, 0.55)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-200 text-[11px]"
              >
                Dengar Pelan 0.55×
              </button>
            </div>
          </div>
          <div className="jp text-xl sm:text-2xl font-extrabold leading-snug">{current.jp}</div>
          <div className="jp text-xs text-pine-200">{current.reading}</div>
          {showRomaji && <div className="text-xs font-semibold text-amber-200 italic">{kanaToRomaji(current.reading)}</div>}
          <div className="text-sm text-slate-200">{current.meaning}</div>
          <SpeakAndCheck
            targetJp={current.jp}
            targetReading={current.reading}
            speechRate={speechRate}
            soundEnabled={soundEnabled}
            onSpeak={tts.speak}
            onSuccess={onRecordVoice}
          />
        </div>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        {filtered.map((p, i) => (
          <button
            key={`${p.category}-${p.jp}`}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-xl border p-4 text-left transition-colors ${
              safeIdx === i
                ? 'bg-pine-50 dark:bg-pine-950/40 border-pine-500'
                : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-800 hover:border-pine-400'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                {p.category}
              </span>
              {p.group === 'sector' && (
                <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-[9.5px] font-bold">
                  Bidang Aktif
                </span>
              )}
            </div>
            <div className="jp text-sm font-bold text-sumi dark:text-slate-100 mt-1">{p.jp}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{p.meaning}</div>
          </button>
        ))}
      </div>

      {/* Roleplay Dialog Kerja 2 Arah */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-sumi dark:text-slate-100 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-pine-600" /> Simulasi Dialog Kerja (Atasan <ArrowLeftRight className="w-4 h-4 text-slate-400" aria-hidden="true" /> Pekerja SSW)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latih respons nyata saat menghadapi situasi darurat, instruksi, izin sakit, dan inspeksi QC.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {WORK_CONVERSATIONS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setConvIdx(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  convIdx === i
                    ? 'bg-pine-600 text-white border-pine-600'
                    : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Skenario {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-amberwarm-50 dark:bg-amber-950/30 border border-amberwarm-200 dark:border-amber-900/50 p-3">
          <div className="text-sm font-extrabold text-amberwarm-800 dark:text-amber-200">{activeConv.title}</div>
          <p className="text-xs text-amberwarm-700 dark:text-amber-300 mt-0.5">{activeConv.context}</p>
        </div>

        <div className="space-y-2.5">
          {activeConv.lines.map((line, lineIdx) => {
            const isWorker = line.speaker.includes('Pekerja');
            return (
              <div
                key={`${activeConv.id}-${lineIdx}`}
                className={`rounded-xl p-3.5 border flex items-start justify-between gap-3 ${
                  isWorker
                    ? 'bg-pine-50/70 dark:bg-pine-950/30 border-pine-200 dark:border-pine-800'
                    : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                      isWorker
                        ? 'bg-pine-600 text-white'
                        : 'bg-navy-900 dark:bg-slate-700 text-white'
                    }`}
                  >
                    {line.speaker}
                  </span>
                  <div className="jp text-sm sm:text-base font-extrabold text-sumi dark:text-slate-100">{line.jp}</div>
                  <div className="jp text-[11px] font-semibold text-pine-700 dark:text-pine-300">{line.reading}</div>
                  {showRomaji && <div className="text-[11px] italic text-amberwarm-700 dark:text-amber-300">{kanaToRomaji(line.reading)}</div>}
                  <div className="text-xs text-slate-600 dark:text-slate-300">{line.id}</div>
                </div>
                <div className="shrink-0 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => tts.speak(line.jp)}
                    className="h-8 w-8 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-pine-700 dark:text-pine-300"
                    aria-label={`Putar kalimat ${lineIdx + 1}`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => tts.speak(line.jp, 0.55)}
                    className="h-6 w-8 rounded-md bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-[10px] font-bold"
                    title="Putar pelan 0.55×"
                  >
                    0.5×
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
