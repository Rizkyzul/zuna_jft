import { useState } from 'react';
import { Volume2, ArrowLeftRight } from 'lucide-react';
import { ADJECTIVE_QUIZ, ADJECTIVE_RULES, ADJECTIVE_TABLE } from '../../data/bekal.js';
import { kanaToRomaji } from '../../lib/romaji.js';

export function AdjectivesTab({ showRomaji, tts }) {
  const [quizOpen, setQuizOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [hideCols, setHideCols] = useState({ neg: false, past: false, te: false });

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-pine-50 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-extrabold text-pine-900 dark:text-pine-100">
            Step Belajar Kata Sifat い &amp; な
          </div>
          <p className="text-xs text-pine-800/80 dark:text-pine-200/80">
            1. Pahami aturan い vs な → 2. Latih tabel {ADJECTIVE_TABLE.length} kata (tutup kolom) → 3. Kuis perubahan ({ADJECTIVE_QUIZ.length} soal).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setQuizOpen((o) => !o);
            reset();
          }}
          className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
        >
          {quizOpen ? 'Tutup Kuis' : `Step 3: Kuis Kata Sifat (${ADJECTIVE_QUIZ.length} Soal)`}
        </button>
      </div>

      {quizOpen && (
        <div className="rounded-2xl bg-navy-900 text-white p-5 space-y-3 shadow-soft-dark">
          {idx < ADJECTIVE_QUIZ.length ? (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-pine-300">
                <span>Soal {idx + 1} / {ADJECTIVE_QUIZ.length}</span>
                <span>Skor: {score}</span>
              </div>
              <p className="jp text-base sm:text-lg font-extrabold text-center py-1">
                {ADJECTIVE_QUIZ[idx].prompt}
              </p>
              <div className="grid sm:grid-cols-3 gap-2">
                {ADJECTIVE_QUIZ[idx].choices.map((ch) => {
                  const isAns = ch === ADJECTIVE_QUIZ[idx].answer;
                  const done = picked !== null;
                  return (
                    <button
                      key={ch}
                      type="button"
                      disabled={done}
                      onClick={() => {
                        setPicked(ch);
                        if (isAns) setScore((s) => s + 1);
                      }}
                      className={`jp py-2.5 px-3 rounded-xl text-sm font-extrabold border transition-colors ${
                        done && isAns
                          ? 'bg-emerald-600 border-emerald-500 text-white'
                          : done && picked === ch
                          ? 'bg-rose-600 border-rose-500 text-white'
                          : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                      }`}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <div className="rounded-lg bg-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="jp">
                    <strong>{ADJECTIVE_QUIZ[idx].answer}:</strong> {ADJECTIVE_QUIZ[idx].note}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => tts.speak(ADJECTIVE_QUIZ[idx].answer, 0.55)}
                      className="px-2.5 py-1.5 rounded-lg bg-white/15 font-bold inline-flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Pelan
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIdx((i) => i + 1);
                        setPicked(null);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-pine-500 font-bold"
                    >
                      Lanjut →
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center space-y-2 py-2">
              <div className="text-xl font-extrabold">Skor Akhir: {score} / {ADJECTIVE_QUIZ.length}</div>
              <button type="button" onClick={reset} className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold">
                Ulangi Kuis
              </button>
            </div>
          )}
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        {ADJECTIVE_RULES.map((gr) => (
          <div
            key={gr.type}
            className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft space-y-2.5"
          >
            <div className="text-sm font-extrabold text-pine-700 dark:text-pine-300">{gr.type}</div>
            <div className="space-y-1.5 text-xs">
              {gr.items.map((it) => (
                <div key={it.label} className="rounded-lg bg-slate-50 dark:bg-paper-darkElev p-2.5">
                  <div className="font-extrabold text-sumi dark:text-slate-100">
                    {it.label}: <span className="jp text-pine-700 dark:text-pine-300">{it.rule}</span>
                  </div>
                  <div className="jp text-slate-600 dark:text-slate-300 mt-0.5">{it.ex}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] font-semibold text-amberwarm-700 dark:text-amber-300">{gr.note}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold">Step 2: Tabel {ADJECTIVE_TABLE.length} Kata Sifat Inti JFT</h2>
          <div className="flex flex-wrap gap-1.5">
            {[
              { key: 'neg', label: 'Negatif' },
              { key: 'past', label: 'Lampau' },
              { key: 'te', label: 'Sambung て/で' },
            ].map((col) => (
              <button
                key={col.key}
                type="button"
                onClick={() => setHideCols((p) => ({ ...p, [col.key]: !p[col.key] }))}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                  hideCols[col.key]
                    ? 'bg-pine-600 text-white border-pine-600'
                    : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700'
                }`}
              >
                {hideCols[col.key] ? `Buka ${col.label}` : `Tutup ${col.label}`}
              </button>
            ))}
          </div>
        </div>

        <div className="text-[11px] font-bold text-slate-400 sm:hidden mb-1 flex items-center gap-1">
          <span>Geser tabel ke kanan/kiri</span>
          <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
        <div className="overflow-x-auto max-w-full thin-scroll">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="text-left text-xs font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-700">
                <th className="py-2 px-2">Dasar</th>
                <th className="py-2 px-2">Jenis</th>
                <th className="py-2 px-2">Negatif</th>
                <th className="py-2 px-2">Lampau</th>
                <th className="py-2 px-2">Sambung て/で</th>
              </tr>
            </thead>
            <tbody className="jp divide-y divide-slate-100 dark:divide-slate-800">
              {ADJECTIVE_TABLE.map((a) => (
                <tr key={a.base} className="hover:bg-slate-50 dark:hover:bg-paper-darkElev">
                  <td className="py-2.5 px-2">
                    <button type="button" onClick={() => tts.speak(a.reading)} className="text-left hover:text-pine-700">
                      <div className="font-extrabold">
                        {a.base}{' '}
                        <span className="font-normal text-xs text-pine-700 dark:text-pine-300">({a.reading})</span>
                      </div>
                      {showRomaji && (
                        <div className="font-sans text-[10.5px] italic text-amberwarm-700 dark:text-amber-300">
                          {kanaToRomaji(a.reading)}
                        </div>
                      )}
                      <div className="font-sans text-[11px] text-slate-400">{a.meaning}</div>
                    </button>
                  </td>
                  <td className="py-2.5 px-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-extrabold ${a.type === 'い' ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' : 'bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-950/60 dark:text-amber-300'}`}>
                      {a.type}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 font-semibold text-rose-700 dark:text-rose-300">{hideCols.neg ? '••••' : a.neg}</td>
                  <td className="py-2.5 px-2 font-semibold text-sky-700 dark:text-sky-300">{hideCols.past ? '••••' : a.past}</td>
                  <td className="py-2.5 px-2 font-semibold text-pine-700 dark:text-pine-300">{hideCols.te ? '••••' : a.te}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
