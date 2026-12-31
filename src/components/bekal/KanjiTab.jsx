import { useMemo, useState } from 'react';
import { Volume2, Eye, EyeOff, Search } from 'lucide-react';
import { JFT_CORE_KANJI, JFT_KANJI_CATEGORIES, JFT_KANJI_QUIZ, JFT_PUBLIC_SIGNS } from '../../data/bekal/kanji.js';

export function KanjiTab({ tts }) {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [hideMeaning, setHideMeaning] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [quizOpen, setQuizOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JFT_CORE_KANJI.filter((k) => {
      if (cat !== 'all' && k.cat !== cat) return false;
      if (!q) return true;
      return (
        k.kanji.includes(q) ||
        k.reading.toLowerCase().includes(q) ||
        k.arti.toLowerCase().includes(q) ||
        k.exJp.toLowerCase().includes(q) ||
        k.exId.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  const resetQuiz = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
  };

  return (
    <div className="space-y-4">
      {/* Banner Kuis Kanji & Rambu */}
      <div className="rounded-2xl bg-pine-50 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-extrabold text-pine-900 dark:text-pine-100">
              {JFT_CORE_KANJI.length} Kanji Inti &amp; {JFT_PUBLIC_SIGNS.length} Rambu Publik JFT-Basic A2
            </div>
            <p className="text-xs text-pine-800/80 dark:text-pine-200/80">
              Materi wajib Bagian A (Aksara &amp; Kosakata) serta papan petunjuk di stasiun, supermarket, dan tempat kerja.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuizOpen((o) => !o);
              resetQuiz();
            }}
            className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
          >
            {quizOpen ? 'Tutup Kuis' : `Kuis Kanji & Rambu (${JFT_KANJI_QUIZ.length} Soal)`}
          </button>
        </div>

        {quizOpen && (
          <div className="rounded-xl bg-navy-900 text-white p-5 space-y-3">
            {idx < JFT_KANJI_QUIZ.length ? (
              <>
                <div className="flex items-center justify-between text-xs font-bold text-pine-300">
                  <span>Soal {idx + 1} / {JFT_KANJI_QUIZ.length}</span>
                  <span>Skor: {score}</span>
                </div>
                <p className="jp text-base sm:text-lg font-extrabold text-center py-1">
                  {JFT_KANJI_QUIZ[idx].prompt}
                </p>
                <div className="grid sm:grid-cols-3 gap-2">
                  {JFT_KANJI_QUIZ[idx].choices.map((ch) => {
                    const isAns = ch === JFT_KANJI_QUIZ[idx].answer;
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
                        className={`jp py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition-colors ${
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
                      <strong>{JFT_KANJI_QUIZ[idx].answer}:</strong> {JFT_KANJI_QUIZ[idx].note}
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
                <div className="text-xl font-extrabold">Skor Akhir: {score} / {JFT_KANJI_QUIZ.length}</div>
                <button type="button" onClick={resetQuiz} className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold">
                  Ulangi Kuis
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Papan & Rambu Tempat Umum Jepang */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
            12 Papan Petunjuk Umum Wajib Hafal di Jepang
          </h2>
          <button
            type="button"
            onClick={() => { setHideMeaning((h) => !h); setRevealed({}); }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-slate-50 dark:bg-paper-darkElev"
          >
            {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideMeaning ? 'Tampilkan Arti' : 'Tutup Arti (Uji Hafalan)'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {JFT_PUBLIC_SIGNS.map((s) => {
            const key = `sign-${s.kanji}`;
            const masked = hideMeaning && !revealed[key];
            return (
              <div
                key={key}
                onClick={() => { if (hideMeaning) setRevealed((p) => ({ ...p, [key]: !p[key] })); }}
                className={`rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-3 flex items-center justify-between gap-2 ${hideMeaning ? 'cursor-pointer hover:border-pine-500' : ''}`}
              >
                <div className="min-w-0">
                  <div className="jp text-lg font-extrabold text-sumi dark:text-white">{s.kanji}</div>
                  <div className="jp text-[11px] font-semibold text-pine-700 dark:text-pine-300">{masked ? '••••' : s.reading}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{masked ? 'Ketuk untuk cek' : s.arti}</div>
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); tts.speak(s.reading); }}
                  className="shrink-0 h-8 w-8 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-pine-700 dark:text-pine-300"
                  aria-label={`Putar ${s.kanji}`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter & Grid 80 Kanji Inti */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
            Bank {filtered.length} Kanji Dasar &amp; Contoh Kata JFT
          </h2>
          <div className="relative w-full sm:w-auto sm:min-w-[230px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="bekal-kanji-search"
              name="bekal-kanji-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kanji, bacaan, atau arti…"
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {JFT_KANJI_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border ${
                cat === c.id
                  ? 'bg-[#C9352B] text-white border-[#C9352B]'
                  : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((k) => {
            const key = `k-${k.kanji}`;
            const masked = hideMeaning && !revealed[key];
            return (
              <div
                key={key}
                onClick={() => { if (hideMeaning) setRevealed((p) => ({ ...p, [key]: !p[key] })); }}
                className={`rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-3.5 flex items-start justify-between gap-2.5 ${hideMeaning ? 'cursor-pointer hover:border-pine-500' : ''}`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#C9352B] text-white font-extrabold jp text-2xl inline-flex items-center justify-center shrink-0 shadow-sm">
                  {k.kanji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="jp text-xs font-extrabold text-pine-700 dark:text-pine-300 truncate">{masked ? '••••' : k.reading}</span>
                  </div>
                  <div className="text-xs font-bold text-sumi dark:text-slate-100 mt-0.5">{masked ? 'Ketuk untuk lihat' : k.arti}</div>
                  <div className="jp text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                    {k.exJp} {!masked && `(${k.exRead}) — ${k.exId}`}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); tts.speak(k.exRead || k.exJp); }}
                  className="shrink-0 h-8 w-8 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-pine-700 dark:text-pine-300"
                  aria-label={`Putar contoh ${k.kanji}`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
