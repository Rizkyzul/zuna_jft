import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { VERB_HOMOPHONE_NOTE, VERB_RULES, VERB_TABLE } from '../../data/bekal.js';
import { checkSpeechOrTypedAnswer } from '../../lib/srs.js';
import { JapaneseKeyboardHelp } from '../JapaneseKeyboardHelp.jsx';

export function VerbsTab({ tts }) {
  const [hideCols, setHideCols] = useState({ te: false, ta: false, nai: false });
  const [quizMode, setQuizMode] = useState(false);
  const [verbIdx, setVerbIdx] = useState(0);
  const [input, setInput] = useState({ te: '', ta: '', nai: '' });
  const [result, setResult] = useState(null);

  const activeVerb = VERB_TABLE[verbIdx % VERB_TABLE.length];

  const checkVerb = () => {
    setResult({
      te: checkSpeechOrTypedAnswer(input.te, [activeVerb.te]),
      ta: checkSpeechOrTypedAnswer(input.ta, [activeVerb.ta]),
      nai: checkSpeechOrTypedAnswer(input.nai, [activeVerb.nai]),
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        {VERB_RULES.map((gr) => (
          <div
            key={gr.group}
            className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft space-y-2"
          >
            <div className="text-sm font-extrabold text-pine-700 dark:text-pine-300">{gr.group}</div>
            <div className="space-y-1.5 text-xs">
              {gr.rules.map((r) => (
                <div key={r.end} className="rounded-lg bg-slate-50 dark:bg-paper-darkElev p-2">
                  <span className="jp font-extrabold">{r.end} → {r.to}</span>
                  <div className="jp text-slate-500 mt-0.5">{r.ex}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">{gr.note}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-3.5 text-xs text-amberwarm-700 dark:text-amber-300 jp">
        <strong>Hati-hati Homofon:</strong> {VERB_HOMOPHONE_NOTE}
      </div>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold">Tabel {VERB_TABLE.length} Kata Kerja Inti JFT &amp; Kerja</h2>
          <div className="flex flex-wrap gap-1.5">
            {!quizMode &&
              ['te', 'ta', 'nai'].map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setHideCols((p) => ({ ...p, [col]: !p[col] }))}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                    hideCols[col]
                      ? 'bg-pine-600 text-white border-pine-600'
                      : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {hideCols[col] ? `Buka ${col}` : `Tutup ${col}`}
                </button>
              ))}
            <button
              type="button"
              onClick={() => {
                setQuizMode((q) => !q);
                setResult(null);
                setInput({ te: '', ta: '', nai: '' });
              }}
              className="px-3 py-1.5 rounded-lg bg-navy-900 dark:bg-pine-600 text-white text-[11px] font-bold"
            >
              {quizMode ? 'Lihat Tabel' : 'Kuis Konjugasi'}
            </button>
          </div>
        </div>

        {quizMode ? (
          <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev p-5 space-y-4">
            <div className="text-center">
              <div className="text-xs font-bold text-slate-500">
                Kata {verbIdx + 1} / {VERB_TABLE.length} • Kelompok {activeVerb.group}
              </div>
              <div className="jp text-3xl font-extrabold mt-1">
                {activeVerb.dict} ({activeVerb.meaning})
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { key: 'te', label: 'Bentuk て' },
                { key: 'ta', label: 'Lampau た' },
                { key: 'nai', label: 'Negatif ない' },
              ].map((f) => (
                <div key={f.key} className="space-y-1">
                  <label htmlFor={`verb-quiz-${f.key}`} className="text-xs font-bold">{f.label}</label>
                  <input
                    id={`verb-quiz-${f.key}`}
                    name={`verb-quiz-${f.key}`}
                    type="text"
                    value={input[f.key]}
                    onChange={(e) => setInput((p) => ({ ...p, [f.key]: e.target.value }))}
                    className="jp w-full px-3 py-2 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-sm"
                    placeholder="Hiragana…"
                  />
                  {result && (
                    <div className={`text-xs font-bold ${result[f.key] ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {result[f.key] ? '✓ Benar' : `✗ ${activeVerb[f.key]}`}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <JapaneseKeyboardHelp compact />
              {!result ? (
                <button type="button" onClick={checkVerb} className="px-4 py-2 rounded-xl bg-pine-600 text-white text-xs font-bold">
                  Periksa
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setVerbIdx((i) => (i + 1) % VERB_TABLE.length);
                    setInput({ te: '', ta: '', nai: '' });
                    setResult(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold"
                >
                  Kata Berikutnya →
                </button>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="text-[11px] font-bold text-slate-400 sm:hidden mb-1 flex items-center gap-1">
              <span>Geser tabel ke kanan/kiri</span>
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <div className="overflow-x-auto max-w-full thin-scroll">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="text-left text-xs font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-700">
                  <th className="py-2 px-2">Kamus</th>
                  <th className="py-2 px-2">Sopan</th>
                  <th className="py-2 px-2">Bentuk て</th>
                  <th className="py-2 px-2">Lampau た</th>
                  <th className="py-2 px-2">Negatif ない</th>
                </tr>
              </thead>
              <tbody className="jp divide-y divide-slate-100 dark:divide-slate-800">
                {VERB_TABLE.map((v) => (
                  <tr key={v.dict} className="hover:bg-slate-50 dark:hover:bg-paper-darkElev">
                    <td className="py-2.5 px-2 font-extrabold">
                      <button type="button" onClick={() => tts.speak(v.dict)} className="inline-flex items-center gap-1 hover:text-pine-700">
                        {v.dict}
                        <span className="font-sans text-[11px] font-normal text-slate-400">({v.meaning})</span>
                      </button>
                    </td>
                    <td className="py-2.5 px-2">{v.polite}</td>
                    <td className="py-2.5 px-2 font-semibold text-pine-700 dark:text-pine-300">{hideCols.te ? '••••' : v.te}</td>
                    <td className="py-2.5 px-2 font-semibold text-sky-700 dark:text-sky-300">{hideCols.ta ? '••••' : v.ta}</td>
                    <td className="py-2.5 px-2 font-semibold text-rose-700 dark:text-rose-300">{hideCols.nai ? '••••' : v.nai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        )}
      </section>
    </div>
  );
}
