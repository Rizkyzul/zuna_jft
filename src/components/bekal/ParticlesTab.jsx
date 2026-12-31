import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { PARTICLES_DATA, PARTICLE_QUIZ, PRE_SIMULATION_PATTERNS } from '../../data/bekal.js';

export function ParticlesTab({ tts }) {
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
              Step Belajar Partikel &amp; Pola Kalimat
            </div>
            <p className="text-xs text-pine-800/80 dark:text-pine-200/80">
              1. Topik/objek (は・が・を・の・も・か) → 2. Tempat/waktu/alat (に・で・へ・と) → 3. Batasan (から/まで・までに・だけ/しか) → 4. Kuis → 5. Pola simulasi.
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
            {quizOpen ? 'Tutup Kuis' : 'Step 4: Kuis Isi Partikel (＿＿)'}
          </button>
        </div>

        {quizOpen && (
          <div className="rounded-xl bg-navy-900 text-white p-5 space-y-3">
            {idx < PARTICLE_QUIZ.length ? (
              <>
                <div className="flex items-center justify-between text-xs font-bold text-pine-300">
                  <span>Soal {idx + 1} / {PARTICLE_QUIZ.length}</span>
                  <span>Skor: {score}</span>
                </div>
                <div className="text-center space-y-1">
                  <div className="jp text-xl sm:text-2xl font-extrabold">{PARTICLE_QUIZ[idx].sentence}</div>
                  <div className="text-xs text-slate-300">{PARTICLE_QUIZ[idx].meaning}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {PARTICLE_QUIZ[idx].choices.map((ch) => {
                    const isAns = ch === PARTICLE_QUIZ[idx].answer;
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
                        className={`jp py-2.5 rounded-xl text-base font-extrabold border transition-colors ${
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
                    <div className="space-y-1">
                      <div className="jp font-bold">{PARTICLE_QUIZ[idx].full}</div>
                      <div className="text-slate-200">{PARTICLE_QUIZ[idx].note}</div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => tts.speak(PARTICLE_QUIZ[idx].full, 0.6)}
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
                <div className="text-xl font-extrabold">Skor Akhir: {score} / {PARTICLE_QUIZ.length}</div>
                <button type="button" onClick={reset} className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold">
                  Ulangi Kuis
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <h2 className="text-base font-extrabold">Step 1–3: {PARTICLES_DATA.length} Partikel &amp; Ungkapan Inti JFT-Basic</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {PARTICLES_DATA.map((p) => (
            <div
              key={p.form}
              className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-700 p-3 flex items-start justify-between gap-2"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="jp px-2 py-0.5 rounded-lg bg-pine-600 text-white text-sm font-extrabold">
                    {p.form}
                  </span>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{p.fn}</span>
                </div>
                <div className="jp text-sm font-bold text-sumi dark:text-slate-100 mt-1.5">{p.ex}</div>
                <div className="text-xs text-slate-500">{p.tr}</div>
              </div>
              <button
                type="button"
                onClick={() => tts.speak(p.ex)}
                className="shrink-0 h-8 w-8 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-pine-700"
                aria-label="Putar contoh"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <h2 className="text-base font-extrabold">Step 5: {PRE_SIMULATION_PATTERNS.length} Pola Wajib Menjelang Simulasi &amp; Kerja</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {PRE_SIMULATION_PATTERNS.map((pat) => (
            <div
              key={pat.title}
              className="rounded-xl bg-pine-50/70 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-1.5"
            >
              <div className="jp text-sm font-extrabold text-pine-800 dark:text-pine-200">{pat.title}</div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{pat.desc}</p>
              <div className="jp text-sm font-bold text-sumi dark:text-slate-50 pt-1 flex items-center justify-between gap-2">
                <span>{pat.example}</span>
                <button type="button" onClick={() => tts.speak(pat.example)} className="shrink-0 text-pine-700">
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
