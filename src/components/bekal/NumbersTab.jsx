import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { NUMBERS_DATA, NUMBER_QUIZ } from '../../data/bekal.js';

export function NumbersTab({ tts }) {
  const [quizOpen, setQuizOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-pine-50 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-extrabold text-pine-900 dark:text-pine-100">
              Step Belajar Angka, Harga &amp; Jam
            </div>
            <p className="text-xs text-pine-800/80 dark:text-pine-200/80">
              1. Bilangan dasar → 2. Ratusan/ribuan berubah bunyi → 3. Jam &amp; menit spesial → 4. Hari → 5. Uji dengar.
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
            {quizOpen ? 'Tutup Kuis' : 'Step 5: Kuis Dengar Angka & Jam'}
          </button>
        </div>

        {quizOpen && (
          <div className="rounded-xl bg-navy-900 text-white p-5 space-y-3">
            {idx < NUMBER_QUIZ.length ? (
              <>
                <div className="flex items-center justify-between text-xs font-bold text-pine-300">
                  <span>Soal {idx + 1} / {NUMBER_QUIZ.length}</span>
                  <span>Skor: {score}</span>
                </div>
                <div className="text-center space-y-2">
                  <p className="text-xs text-slate-300">Dengarkan audio lalu pilih angka/jam yang tepat:</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => tts.speak(NUMBER_QUIZ[idx].reading)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pine-500 hover:bg-pine-400 text-xs font-bold"
                    >
                      <Volume2 className="w-4 h-4" /> Putar Normal
                    </button>
                    <button
                      type="button"
                      onClick={() => tts.speak(NUMBER_QUIZ[idx].reading, 0.55)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold"
                    >
                      <Volume2 className="w-4 h-4" /> Putar Pelan (0.55×)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {NUMBER_QUIZ[idx].choices.map((ch) => {
                    const isAns = ch === NUMBER_QUIZ[idx].answer;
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
                        className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-colors ${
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
                      <strong>{NUMBER_QUIZ[idx].jp} ({NUMBER_QUIZ[idx].reading}):</strong> {NUMBER_QUIZ[idx].note}
                    </span>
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
                )}
              </>
            ) : (
              <div className="text-center space-y-2 py-2">
                <div className="text-xl font-extrabold">Skor Akhir: {score} / {NUMBER_QUIZ.length}</div>
                <button type="button" onClick={reset} className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold">
                  Ulangi Kuis
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
          <h2 className="text-base font-extrabold">Step 1–2: Bilangan Dasar &amp; Ratusan Khusus</h2>
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            {NUMBERS_DATA.basic.map(([n, r]) => (
              <button
                key={n}
                type="button"
                onClick={() => tts.speak(r.split('／')[0])}
                className="flex justify-between items-center px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev hover:bg-pine-50"
              >
                <span className="font-extrabold">{n}</span>
                <span className="jp font-semibold text-pine-700 dark:text-pine-300">{r}</span>
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
            <div className="text-xs font-extrabold text-amberwarm-700">Wajib Hafal (Berubah Bunyi):</div>
            <div className="grid grid-cols-1 gap-1 text-xs">
              {NUMBERS_DATA.irregular.map(([n, r]) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => tts.speak(r)}
                  className="flex justify-between px-3 py-1.5 rounded-lg bg-amberwarm-50 dark:bg-amber-950/30"
                >
                  <span className="font-extrabold">{n}</span>
                  <span className="jp font-bold text-amberwarm-700 dark:text-amber-300">{r}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
            <h2 className="text-base font-extrabold">Step 3: Jam &amp; Menit Penting</h2>
            <div className="space-y-1.5 text-xs">
              {NUMBERS_DATA.time.map(([jp, read, label]) => (
                <button
                  key={jp}
                  type="button"
                  onClick={() => tts.speak(read.split('／')[0])}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev hover:bg-pine-50"
                >
                  <span className="jp font-extrabold">{jp}</span>
                  <span className="jp font-bold text-pine-700 dark:text-pine-300">{read}</span>
                  <span className="text-slate-500">{label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-2.5">
            <h2 className="text-base font-extrabold">Step 4: Hari dalam Seminggu</h2>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {NUMBERS_DATA.weekdays.map(([jp, read, id]) => (
                <button
                  key={jp}
                  type="button"
                  onClick={() => tts.speak(read)}
                  className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev text-left hover:bg-pine-50"
                >
                  <div className="jp font-extrabold">{jp} ({id})</div>
                  <div className="jp text-pine-700 dark:text-pine-300">{read}</div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Penghitung Benda (Counters) & Tanggal Khusus */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
          <h2 className="text-base font-extrabold">Satuan Penghitung Wajib JFT &amp; Kerja (Counters)</h2>
          <div className="space-y-1.5 text-xs">
            {NUMBERS_DATA.counters.map(([read, label, desc]) => (
              <button
                key={label}
                type="button"
                onClick={() => tts.speak(read.split('・')[0])}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev text-left hover:bg-pine-50 flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <div className="jp font-extrabold text-sumi dark:text-slate-100">{label}</div>
                  <div className="text-[11px] text-slate-500">{desc}</div>
                </div>
                <span className="jp font-bold text-pine-700 dark:text-pine-300">{read}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
          <h2 className="text-base font-extrabold">Tanggal Penting dalam Sebulan (1日–24日)</h2>
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            {NUMBERS_DATA.monthDays.map(([jp, read, id]) => (
              <button
                key={jp}
                type="button"
                onClick={() => tts.speak(read)}
                className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev text-left hover:bg-pine-50 flex items-center justify-between gap-1"
              >
                <span className="font-extrabold">{jp} <span className="text-slate-400 font-normal">({id.replace('Tanggal ', 'Tgl ')})</span></span>
                <span className="jp font-bold text-pine-700 dark:text-pine-300">{read}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
