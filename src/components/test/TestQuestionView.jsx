import { ArrowLeft, ArrowRight, Clock, Flag, Headphones, ExternalLink } from 'lucide-react';
import { formatTimer } from '../../lib/srs.js';

export function TestQuestionView({
  test, currentQ, idx, answers, flagged, playCounts, remainingSec, sectionLabels,
  onSelectAnswer, onToggleFlag, onAudioOpen, onChangeIdx, onSubmit,
}) {
  const plays = playCounts[currentQ.num] || 0;
  const isLowTime = remainingSec < 180;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="sticky top-[68px] z-20 rounded-2xl bg-white/95 dark:bg-paper-darkCard/95 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-soft px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="font-extrabold text-sm text-sumi dark:text-slate-100">{test.title}</span>
          <span className="text-xs font-semibold text-slate-500">{answeredCount}/{test.totalQuestions} terjawab</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-extrabold tabular-nums ${isLowTime ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' : 'bg-pine-50 text-pine-800 dark:bg-pine-950/50 dark:text-pine-200'}`}>
            <Clock className="w-4 h-4" />{formatTimer(remainingSec)}
          </span>
          <button type="button" onClick={onSubmit} className="px-3.5 py-1.5 rounded-xl bg-navy-900 dark:bg-pine-600 text-white text-xs font-bold hover:opacity-90">Selesai &amp; Nilai</button>
        </div>
      </div>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-white text-xs font-extrabold">No. {String(currentQ.num).padStart(2, '0')}</span>
            <span className="px-2.5 py-1 rounded-lg bg-pine-50 dark:bg-pine-950/50 text-pine-700 dark:text-pine-300 text-xs font-bold">Bagian {currentQ.section} • {sectionLabels[currentQ.section]}</span>
          </div>
          <button type="button" onClick={() => onToggleFlag(currentQ.num)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border ${flagged[currentQ.num] ? 'bg-amberwarm-600 text-white border-amberwarm-600' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}>
            <Flag className="w-3.5 h-3.5" />{flagged[currentQ.num] ? 'Ditandai ★' : 'Tandai Tebakan'}
          </button>
        </div>

        {currentQ.section === 'C' && (
          <div className="rounded-xl bg-vermilion-50 dark:bg-vermilion-950/40 border border-vermilion-200 dark:border-vermilion-800 p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Headphones className="w-5 h-5 text-vermilion-600 dark:text-vermilion-300" />
              <div>
                <div className="text-xs font-extrabold text-vermilion-700 dark:text-vermilion-200">Kode Audio: {currentQ.audioCode}</div>
                <div className="text-[11px] text-vermilion-700/80 dark:text-vermilion-300/80">Sudah dibuka {plays}/2 kali.</div>
              </div>
            </div>
            {currentQ.audioUrl && (
              <a href={currentQ.audioUrl} target="_blank" rel="noreferrer" onClick={() => onAudioOpen(currentQ.num)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold">
                <ExternalLink className="w-3.5 h-3.5" /> Buka Audio {currentQ.audioCode}
              </a>
            )}
          </div>
        )}

        {currentQ.section === 'D' && currentQ.passage && (
          <div className="rounded-xl bg-pine-50/70 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 jp text-base sm:text-lg font-medium text-sumi dark:text-slate-50 leading-relaxed">{currentQ.passage}</div>
        )}

        <p className="jp text-base sm:text-lg font-bold text-sumi dark:text-slate-50 leading-relaxed">{currentQ.prompt}</p>

        <div className="space-y-2.5 pt-1">
          {['A', 'B', 'C'].map((letter) => {
            const selected = answers[currentQ.num] === letter;
            return (
              <button key={letter} type="button" onClick={() => onSelectAnswer(currentQ.num, letter)} className={`w-full rounded-xl border p-3.5 text-left flex items-center gap-3 transition-all ${selected ? 'bg-pine-600 text-white border-pine-600 shadow-sm' : 'bg-slate-50 dark:bg-paper-darkElev text-sumi dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-pine-500'}`}>
                <span className={`shrink-0 w-7 h-7 rounded-lg font-extrabold text-xs inline-flex items-center justify-center ${selected ? 'bg-white text-pine-700' : 'bg-white dark:bg-paper-darkCard text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}`}>{letter}</span>
                <span className="jp text-sm sm:text-base font-semibold">{currentQ.choices[letter]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-3">
          <button type="button" disabled={idx === 0} onClick={() => onChangeIdx(Math.max(0, idx - 1))} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-40"><ArrowLeft className="w-4 h-4" /> Sebelumnya</button>
          {idx < test.questions.length - 1 ? (
            <button type="button" onClick={() => onChangeIdx(Math.min(test.questions.length - 1, idx + 1))} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold">Berikutnya <ArrowRight className="w-4 h-4" /></button>
          ) : (
            <button type="button" onClick={onSubmit} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold">Kumpulkan Jawaban</button>
          )}
        </div>
      </section>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft">
        <div className="text-[11px] font-bold text-slate-500 mb-2.5">Navigasi Nomor Soal</div>
        <div className="grid grid-cols-8 sm:grid-cols-12 gap-1.5">
          {test.questions.map((q, qIdx) => (
            <button key={q.num} type="button" onClick={() => onChangeIdx(qIdx)} className={`h-9 rounded-lg text-xs font-extrabold tabular-nums border ${qIdx === idx ? 'ring-2 ring-navy-900 dark:ring-white' : ''} ${flagged[q.num] ? 'bg-amberwarm-600 text-white border-amberwarm-600' : answers[q.num] ? 'bg-pine-600 text-white border-pine-600' : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}`}>
              {q.num}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
