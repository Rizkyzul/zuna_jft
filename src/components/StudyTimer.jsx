import { useEffect, useState } from 'react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
import { formatTimer } from '../lib/srs.js';

const PRESETS = [
  { label: '20m Ulang', sec: 20 * 60 },
  { label: '40m Hafal', sec: 40 * 60 },
  { label: '10m Istirahat', sec: 10 * 60 },
  { label: '45m Pola/Simak', sec: 45 * 60 },
];

export function StudyTimer() {
  const [totalSec, setTotalSec] = useState(20 * 60);
  const [remaining, setRemaining] = useState(20 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const selectPreset = (sec) => {
    setRunning(false);
    setTotalSec(sec);
    setRemaining(sec);
  };

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-800 p-3 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-pine-100 dark:bg-pine-900/50 text-pine-700 dark:text-pine-300">
          <Timer className="w-4 h-4" />
        </span>
        <div>
          <div className="text-lg font-extrabold tabular-nums text-sumi dark:text-slate-50 leading-none">
            {formatTimer(remaining)}
          </div>
          <div className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
            {remaining === 0 ? 'Waktu blok selesai!' : running ? 'Sedang berjalan' : 'Timer blok belajar'}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => selectPreset(p.sec)}
            className={`px-2 py-1 rounded-lg text-[10.5px] font-bold transition-colors ${
              totalSec === p.sec
                ? 'bg-pine-600 text-white'
                : 'bg-white dark:bg-paper-darkCard text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {p.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => (remaining === 0 ? selectPreset(totalSec) : setRunning((r) => !r))}
          className="h-8 px-2.5 rounded-lg bg-navy-900 dark:bg-pine-600 text-white text-[11px] font-bold inline-flex items-center gap-1 hover:opacity-90"
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{running ? 'Jeda' : 'Mulai'}</span>
        </button>

        <button
          type="button"
          onClick={() => selectPreset(totalSec)}
          className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard text-slate-600 dark:text-slate-300 inline-flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Reset timer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
