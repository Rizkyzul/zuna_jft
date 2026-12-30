import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, RotateCcw, AlertTriangle } from 'lucide-react';

export function TestResultView({ test, activeResult, submittedResult, computedSummary, sectionLabels, maxPerSection, targetPerSection, onRestart }) {
  const [weakFilter, setWeakFilter] = useState('all');
  const ansUsed = activeResult?.answers || {};
  const flagUsed = activeResult?.flagged || {};
  const weakNums = test.questions.filter((q) => ansUsed[q.num] !== q.answer).map((q) => q.num).slice(0, 3);
  const filteredQs = test.questions.filter((q) => {
    if (weakFilter === 'wrong') return ansUsed[q.num] !== q.answer;
    if (weakFilter === 'flagged') return Boolean(flagUsed[q.num]);
    return true;
  });

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <section className="rounded-2xl bg-navy-900 text-white p-6 shadow-soft-dark space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-pine-300">{submittedResult ? 'Hasil Pengerjaan Baru' : 'Hasil Pengerjaan Pertama'} • {test.title}</div>
            <div className="text-3xl sm:text-4xl font-extrabold mt-1 tabular-nums">
              {computedSummary?.total} / {computedSummary?.maxTotal}
              <span className="ml-2 text-base font-bold text-slate-300">({Math.round(((computedSummary?.total || 0) / (computedSummary?.maxTotal || 1)) * 100)}%)</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={onRestart} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"><RotateCcw className="w-3.5 h-3.5" /> Kerjakan Ulang</button>
            <Link to="/evaluasi" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pine-500 hover:bg-pine-400 text-xs font-bold">Tabel 13 Jumat →</Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {['A', 'B', 'C', 'D'].map((s) => {
            const val = computedSummary?.sec[s] || 0;
            const max = computedSummary?.secMax[s] || maxPerSection;
            const ok = val >= targetPerSection;
            return (
              <div key={s} className={`rounded-xl p-3 border ${ok ? 'bg-emerald-500/20 border-emerald-400/40' : 'bg-amber-500/20 border-amber-400/40'}`}>
                <div className="text-[11px] font-bold text-slate-200">{s}. {sectionLabels[s]}</div>
                <div className="text-xl font-extrabold tabular-nums mt-0.5">{val}/{max}</div>
                <div className="text-[10px] font-semibold opacity-85">{ok ? `Target ≥${targetPerSection} tercapai` : `Perlu ulang (<${targetPerSection})`}</div>
              </div>
            );
          })}
        </div>

        {weakNums.length > 0 && (
          <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-extrabold text-amber-300">3 Soal Terlemah untuk Diulang:</span>
              {weakNums.map((num) => (
                <span key={num} className="px-2 py-0.5 rounded-md bg-rose-500/30 border border-rose-300/40 font-extrabold text-white tabular-nums">
                  No. {String(num).padStart(2, '0')}
                </span>
              ))}
            </div>
            <button type="button" onClick={() => setWeakFilter('wrong')} className="text-[11px] font-bold underline text-pine-200 hover:text-white">
              Fokus Lihat yang Salah
            </button>
          </div>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">Pembahasan Lengkap ({filteredQs.length} soal)</h2>
        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev gap-1">
          {[{ id: 'all', label: 'Semua' }, { id: 'wrong', label: 'Salah / Kosong' }, { id: 'flagged', label: 'Tebakan ★' }].map((f) => (
            <button key={f.id} type="button" onClick={() => setWeakFilter(f.id)} className={`px-3 py-1 rounded-lg text-xs font-bold ${weakFilter === f.id ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm' : 'text-slate-500'}`}>{f.label}</button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredQs.map((q) => {
          const userAns = ansUsed[q.num];
          const isOk = userAns === q.answer;
          return (
            <div key={q.num} className={`rounded-2xl border p-4 space-y-2 ${isOk ? 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-800' : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-extrabold">
                  {isOk ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-rose-600" />}
                  <span>No. {String(q.num).padStart(2, '0')} • Bagian {q.section}</span>
                  {q.audioCode && <span className="px-1.5 py-0.5 rounded bg-vermilion-100 text-vermilion-700 text-[10.5px]">{q.audioCode}</span>}
                  {flagUsed[q.num] && <span className="px-1.5 py-0.5 rounded bg-amberwarm-100 text-amberwarm-700 text-[10.5px]">Tebakan ★</span>}
                </div>
                <div className="font-bold">Kamu: <span className={isOk ? 'text-emerald-700' : 'text-rose-600'}>{userAns || '—'}</span> • Kunci: <span className="text-pine-700 dark:text-pine-300">{q.answer}</span></div>
              </div>
              {q.passage && <p className="jp text-xs bg-slate-50 dark:bg-paper-darkElev rounded-lg p-2.5 text-slate-700 dark:text-slate-300">{q.passage}</p>}
              <p className="jp text-sm font-bold text-sumi dark:text-slate-100">{q.prompt}</p>
              <div className="text-xs text-slate-600 dark:text-slate-300 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 rounded-lg p-2.5 flex gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-pine-600 shrink-0 mt-0.5" />
                <span className="jp"><strong>{q.answer} ({q.choices[q.answer]}):</strong> {q.explanation}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between pt-2">
        <Link to="/tes" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"><ArrowLeft className="w-4 h-4" /> Semua Tes</Link>
        {test.day < 65 && <Link to={`/hari/${test.day + 1}`} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold">Lanjut Hari {test.day + 1} <ArrowRight className="w-4 h-4" /></Link>}
      </div>
    </div>
  );
}
