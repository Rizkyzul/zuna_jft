import { CheckCircle2, AlertTriangle, XCircle, Volume2, Info } from 'lucide-react';
import { kanaToRomaji } from '../lib/romaji.js';

const hasJp = (s = '') => /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(s);

export function EssayFeedback({ result, showRomaji = false, onSpeak }) {
  if (!result) return null;

  const styles =
    result.status === 'correct'
      ? {
          box: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100',
          badge: 'bg-emerald-600 text-white',
          label: 'Benar',
          Icon: CheckCircle2,
          iconColor: 'text-emerald-600 dark:text-emerald-400',
        }
      : result.status === 'partial'
      ? {
          box: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100',
          badge: 'bg-amber-600 text-white',
          label: 'Hampir Benar',
          Icon: AlertTriangle,
          iconColor: 'text-amber-600 dark:text-amber-400',
        }
      : result.status === 'empty'
      ? {
          box: 'bg-slate-100 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200',
          badge: 'bg-slate-500 text-white',
          label: 'Kosong',
          Icon: Info,
          iconColor: 'text-slate-500',
        }
      : {
          box: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100',
          badge: 'bg-rose-600 text-white',
          label: 'Belum Tepat',
          Icon: XCircle,
          iconColor: 'text-rose-600 dark:text-rose-400',
        };

  const { Icon } = styles;

  return (
    <div className={`rounded-xl border p-3 text-xs space-y-1.5 animate-pop-in ${styles.box}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-extrabold">
          <Icon className={`w-4 h-4 shrink-0 ${styles.iconColor}`} aria-hidden="true" />
          <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-extrabold ${styles.badge}`}>
            {styles.label}
          </span>
          <span>{result.feedback}</span>
        </div>
        {hasJp(result.coreAnswer) && onSpeak && (
          <button
            type="button"
            onClick={() => onSpeak(result.coreAnswer)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/80 dark:bg-paper-darkCard text-[10.5px] font-bold text-pine-700 dark:text-pine-300 border border-slate-200/70 dark:border-slate-700"
          >
            <Volume2 className="w-3 h-3" />
            Dengar
          </button>
        )}
      </div>

      {result.status !== 'empty' && (
        <div className="pt-1 space-y-1">
          <div>
            <span className="font-bold opacity-80">Jawaban tepat: </span>
            <span className="jp font-extrabold">{result.coreAnswer}</span>
            {showRomaji && hasJp(result.coreAnswer) && (
              <span className="ml-1.5 italic opacity-80">
                ({kanaToRomaji(result.coreAnswer)})
              </span>
            )}
          </div>
          {result.reason && (
            <div className="leading-relaxed">
              <span className="font-bold opacity-80">Alasan: </span>
              <span className="jp">{result.reason}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
