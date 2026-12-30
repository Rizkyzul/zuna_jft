import { CheckCircle2, Circle } from 'lucide-react';
import { SSW_ROADMAP } from '../../data/ssw.js';

export function SswChecklistTab({ visibleGroups, checks, autoStatus, onToggleCheck }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SSW_ROADMAP.map((r) => (
          <div key={r.step} className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-full bg-pine-600 text-white text-xs font-extrabold inline-flex items-center justify-center">{r.step}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300">{r.target}</span>
            </div>
            <div className="text-sm font-extrabold text-sumi dark:text-slate-100">{r.title}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {visibleGroups.map((g) => (
          <section key={g.id} className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">{g.title}</h2>
            <div className="space-y-2">
              {g.items.map((item) => {
                const isAutoDone = Boolean(item.autoKey && autoStatus[item.autoKey]);
                const checked = Boolean(checks?.[item.id]) || isAutoDone;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isAutoDone}
                    title={isAutoDone ? 'Otomatis tercentang setelah target tercapai' : undefined}
                    onClick={() => { if (!isAutoDone) onToggleCheck(item.id); }}
                    className={`w-full rounded-xl border p-3 flex items-center justify-between gap-3 text-left transition-colors ${
                      isAutoDone ? 'cursor-default ' : ''
                    }${
                      checked ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800' : 'bg-slate-50/70 dark:bg-paper-darkElev border-slate-200/80 dark:border-slate-700 hover:border-pine-500'
                    }`}
                  >
                    <span className="flex items-start gap-2.5">
                      {checked ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />}
                      <span className={`text-sm font-semibold ${checked ? 'text-emerald-900 dark:text-emerald-100' : 'text-sumi dark:text-slate-100'}`}>{item.label}</span>
                    </span>
                    {isAutoDone && <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">Otomatis ✓</span>}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
