import { Gauge, Volume2 } from 'lucide-react';

export const SPEED_PRESETS = [
  { rate: 0.5, label: '0.5×', title: 'Sangat pelan' },
  { rate: 0.65, label: '0.65×', title: 'Pelan' },
  { rate: 0.85, label: '0.85×', title: 'Santai' },
  { rate: 1.0, label: '1.0×', title: 'Normal' },
];

export function SpeechSpeedBar({
  rate = 0.9,
  onChangeRate,
  onTestSpeak,
  showRomaji,
  onToggleRomaji,
  compact = false,
}) {
  const current = Number(rate) || 0.9;

  return (
    <div
      className={`rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      } flex flex-wrap items-center justify-between gap-2.5`}
    >
      <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
        <Gauge className="w-4 h-4 text-pine-600 dark:text-pine-400 shrink-0" aria-hidden="true" />
        <span>Kecepatan Suara:</span>
        <span className="px-1.5 py-0.5 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300 tabular-nums font-extrabold">
          {current.toFixed(2)}×
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {SPEED_PRESETS.map((p) => {
          const active = Math.abs(current - p.rate) < 0.04;
          return (
            <button
              key={p.rate}
              type="button"
              onClick={() => onChangeRate?.(p.rate)}
              title={p.title}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors border ${
                active
                  ? 'bg-pine-600 text-white border-pine-600'
                  : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-pine-500'
              }`}
            >
              {p.label}
              {!compact && (
                <span className="hidden sm:inline font-medium opacity-85"> {p.title}</span>
              )}
            </button>
          );
        })}

        <input
          id="speech-speed-slider"
          name="speech-speed-slider"
          type="range"
          min="0.45"
          max="1.2"
          step="0.05"
          value={current}
          onChange={(e) => onChangeRate?.(Number(e.target.value))}
          aria-label="Atur kecepatan suara Jepang"
          className="w-20 sm:w-24 accent-pine-600"
        />

        {onToggleRomaji && (
          <button
            type="button"
            onClick={() => onToggleRomaji(!showRomaji)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
              showRomaji
                ? 'bg-amberwarm-600 text-white border-amberwarm-600'
                : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
            title="Tampilkan atau sembunyikan panduan baca Latin (Romaji)"
          >
            Romaji: {showRomaji ? 'ON' : 'OFF'}
          </button>
        )}

        {onTestSpeak && (
          <button
            type="button"
            onClick={() => onTestSpeak('おはようございます。ゆっくりお願いします。', current)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-paper-darkElev text-[11px] font-bold text-pine-700 dark:text-pine-300 hover:bg-pine-50"
            title="Coba dengar pada kecepatan ini"
          >
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            Tes
          </button>
        )}
      </div>
    </div>
  );
}
