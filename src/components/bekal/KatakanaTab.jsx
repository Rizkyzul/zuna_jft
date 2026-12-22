import { useState } from 'react';
import { CheckCircle2, ExternalLink, Eye, EyeOff, Shuffle, Volume2, XCircle } from 'lucide-react';
import { KATAKANA_4DAYS, KATAKANA_TIPS } from '../../data/bekal.js';

const ALL_KATA_PAIRS = KATAKANA_4DAYS.flatMap((g) => g.pairs);

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function KatakanaTab({ bestScore = 0, tts, onSaveBest }) {
  const [hideHira, setHideHira] = useState(false);
  const [drillOpen, setDrillOpen] = useState(false);
  const [drillDeck, setDrillDeck] = useState([]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillScore, setDrillScore] = useState(0);
  const [drillReveal, setDrillReveal] = useState(false);

  const startKataDrill = () => {
    setDrillDeck(shuffle(ALL_KATA_PAIRS));
    setDrillIdx(0);
    setDrillScore(0);
    setDrillReveal(false);
    setDrillOpen(true);
  };

  const answerKataDrill = (ok) => {
    const nextScore = ok ? drillScore + 1 : drillScore;
    if (drillIdx + 1 >= drillDeck.length) {
      onSaveBest(nextScore, drillDeck.length);
      setDrillScore(nextScore);
      setDrillIdx(drillDeck.length);
    } else {
      setDrillScore(nextScore);
      setDrillIdx((i) => i + 1);
      setDrillReveal(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold">Katakana dalam Empat Hari (Sen–Kam)</h2>
            <p className="text-xs text-slate-500">
              Rekor terbaikmu: <strong>{bestScore}/46</strong> (Target Kamis malam ≥ 42/46).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://zuna-hirakata.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> zuna HiraKata
            </a>
            <button
              type="button"
              onClick={() => setHideHira((h) => !h)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
            >
              {hideHira ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideHira ? 'Tampilkan Hiragana' : 'Tutup Hiragana'}
            </button>
            <button
              type="button"
              onClick={startKataDrill}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amberwarm-600 hover:bg-amberwarm-700 text-white text-xs font-bold"
            >
              <Shuffle className="w-3.5 h-3.5" /> Drill Acak 46 Kartu
            </button>
          </div>
        </div>

        {drillOpen && (
          <div className="rounded-2xl bg-navy-900 text-white p-6 text-center space-y-4">
            {drillIdx < drillDeck.length ? (
              <>
                <div className="text-xs font-bold text-pine-300">
                  Kartu {drillIdx + 1} / {drillDeck.length} • Skor: {drillScore}
                </div>
                <div className="jp text-7xl font-extrabold">{drillDeck[drillIdx].kata}</div>
                {drillReveal ? (
                  <div className="space-y-3">
                    <div className="text-lg font-bold text-amber-200">
                      {drillDeck[drillIdx].hira} • {drillDeck[drillIdx].romaji}
                    </div>
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => answerKataDrill(true)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-xs font-bold inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Cepat &amp; Benar
                      </button>
                      <button
                        type="button"
                        onClick={() => answerKataDrill(false)}
                        className="px-4 py-2 rounded-xl bg-rose-600 text-xs font-bold inline-flex items-center gap-1"
                      >
                        <XCircle className="w-4 h-4" /> Perlu Ulang
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        tts.speak(drillDeck[drillIdx].hira);
                        setDrillReveal(true);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-pine-500 text-xs font-bold"
                    >
                      Buka &amp; Dengar Bunyi
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrillOpen(false)}
                      className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold"
                    >
                      Tutup
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3">
                <div className="text-2xl font-extrabold">
                  Selesai! Skor: {drillScore} / {drillDeck.length}
                </div>
                <p className="text-xs text-slate-300">
                  {drillScore >= 42
                    ? 'Luar biasa! Katakana siap dipakai penuh di JFT.'
                    : 'Latih kembali kelompok yang masih ragu selama 10 menit pekan depan.'}
                </p>
                <button
                  type="button"
                  onClick={() => setDrillOpen(false)}
                  className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold"
                >
                  Tutup
                </button>
              </div>
            )}
          </div>
        )}

        <div className="space-y-2">
          {KATAKANA_4DAYS.map((g) => (
            <div
              key={g.row}
              className="grid grid-cols-[64px_1fr] gap-2 items-center rounded-xl bg-slate-50 dark:bg-paper-darkElev p-2.5"
            >
              <div className="text-xs font-extrabold text-pine-700 dark:text-pine-300 pl-1">
                {g.day}
                <div className="text-[10px] text-slate-400">{g.row}</div>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {g.pairs.map((p) => (
                  <button
                    key={p.kata}
                    type="button"
                    onClick={() => tts.speak(p.hira)}
                    className="rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 py-2 px-1 text-center hover:border-pine-500 transition-colors"
                  >
                    <div className="jp text-lg font-extrabold text-sumi dark:text-slate-50">{p.kata}</div>
                    <div className="text-[10.5px] font-bold text-slate-400">
                      {hideHira ? '••' : `${p.hira} (${p.romaji})`}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {KATAKANA_TIPS.map((tip) => (
          <div
            key={tip.title}
            className="rounded-2xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-4 space-y-2"
          >
            <div className="jp text-sm font-extrabold text-amberwarm-700 dark:text-amber-300">{tip.title}</div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {tip.examples.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => tts.speak(ex)}
                  className="jp px-2 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 text-xs font-bold inline-flex items-center gap-1"
                >
                  <Volume2 className="w-3 h-3 text-amberwarm-600" />
                  {ex}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
