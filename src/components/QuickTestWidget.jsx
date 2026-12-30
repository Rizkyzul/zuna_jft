import { useMemo, useState } from 'react';
import { Volume2, Eye, EyeOff, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { playDing, playWrongTone } from '../lib/soundEffects.js';
import { checkSpeechOrTypedAnswer, makeVocabKey } from '../lib/srs.js';
import { JapaneseKeyboardHelp } from './JapaneseKeyboardHelp.jsx';

export function QuickTestWidget({
  day,
  items = [],
  allVocab = [],
  soundEnabled = true,
  onSpeak,
  onReviewVocab,
  onComplete,
}) {
  const [mode, setMode] = useState('choice'); // 'cover' | 'choice' | 'type'
  const [revealed, setRevealed] = useState({});
  const [selfScore, setSelfScore] = useState({}); // { idx: bool }
  const [typedMap, setTypedMap] = useState({});
  const [choicePicked, setChoicePicked] = useState({});
  const [finished, setFinished] = useState(false);

  const choicesByIdx = useMemo(() => {
    const map = {};
    items.forEach((item, idx) => {
      const pool = allVocab
        .filter((v) => v.jp !== item.jp && v.reading !== item.reading)
        .map((v) => ({ jp: v.jp, reading: v.reading }));
      // deterministic-ish shuffle per item index + day
      const picked = [];
      let seed = day * 37 + idx * 17;
      while (picked.length < 3 && pool.length > 0) {
        seed = (seed * 9301 + 49297) % 233280;
        const p = pool.splice(Math.floor((seed / 233280) * pool.length), 1)[0];
        if (!picked.some((x) => x.jp === p.jp)) picked.push(p);
      }
      const opts = [{ jp: item.jp, reading: item.reading }, ...picked];
      // sort deterministically
      opts.sort((a, b) => ((a.jp.charCodeAt(0) + seed) % 7) - ((b.jp.charCodeAt(0) + seed) % 7));
      map[idx] = opts;
    });
    return map;
  }, [items, allVocab, day]);

  const totalScore = Object.values(selfScore).filter(Boolean).length;
  const answeredCount = Object.keys(selfScore).length;

  const markResult = (idx, isOk) => {
    setSelfScore((prev) => ({ ...prev, [idx]: isOk }));
    const it = items[idx];
    if (it && onReviewVocab) {
      onReviewVocab(makeVocabKey(day, it.jp), isOk ? 'good' : 'again');
    }
    if (soundEnabled) {
      if (isOk) playDing();
      else playWrongTone();
    }
  };

  const reset = () => {
    setRevealed({});
    setSelfScore({});
    setTypedMap({});
    setChoicePicked({});
    setFinished(false);
  };

  const finalize = () => {
    setFinished(true);
    onComplete?.(totalScore, items.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-sumi dark:text-slate-100">
            Tes Singkat 5 Kata (Target ≥ 4/5)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Kata yang salah otomatis masuk jadwal ulang besok (+1), +3 hari, dan +7 hari.{' '}
            {mode === 'type' && <JapaneseKeyboardHelp compact />}
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev gap-1">
          {[
            { id: 'choice', label: 'Pilihan' },
            { id: 'type', label: 'Ketik' },
            { id: 'cover', label: 'Tutup' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                reset();
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                mode === m.id
                  ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const result = selfScore[idx];
          const isRev = Boolean(revealed[idx]);
          return (
            <div
              key={`${day}-${idx}`}
              className={`rounded-xl border p-3.5 transition-colors ${
                result === true
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  : result === false
                  ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                  : 'bg-slate-50/70 dark:bg-paper-darkElev border-slate-200/80 dark:border-slate-700'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-extrabold inline-flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-bold text-sumi dark:text-slate-100">
                    {item.meaning}
                  </span>
                </div>
                {result !== undefined && (
                  <button
                    type="button"
                    onClick={() => onSpeak?.(item.reading || item.jp)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-pine-700 dark:text-pine-300"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="jp">
                      {item.jp}
                      {item.reading && item.reading !== item.jp ? ` (${item.reading})` : ''}
                    </span>
                  </button>
                )}
              </div>

              {mode === 'cover' && (
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {!isRev ? (
                    <button
                      type="button"
                      onClick={() => setRevealed((p) => ({ ...p, [idx]: true }))}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Buka Jawaban
                    </button>
                  ) : (
                    <>
                      <span className="jp px-3 py-1.5 rounded-lg bg-white dark:bg-paper-darkCard font-bold text-sm text-pine-800 dark:text-pine-200 border border-pine-200 dark:border-pine-800">
                        {item.jp}
                        {item.reading && item.reading !== item.jp ? ` (${item.reading})` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => markResult(idx, true)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Benar
                      </button>
                      <button
                        type="button"
                        onClick={() => markResult(idx, false)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Ulang
                      </button>
                      <button
                        type="button"
                        onClick={() => setRevealed((p) => ({ ...p, [idx]: false }))}
                        className="inline-flex items-center gap-1 px-2 py-1.5 text-xs text-slate-500"
                      >
                        <EyeOff className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              )}

              {mode === 'choice' && (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {(choicesByIdx[idx] || []).map((opt) => {
                    const picked = choicePicked[idx] === opt.jp;
                    const isAnswer = opt.jp === item.jp;
                    const done = result !== undefined;
                    return (
                      <button
                        key={opt.jp}
                        type="button"
                        disabled={done}
                        onClick={() => {
                          setChoicePicked((p) => ({ ...p, [idx]: opt.jp }));
                          markResult(idx, isAnswer);
                        }}
                        className={`jp px-3 py-2 rounded-lg text-xs sm:text-sm font-bold border text-left transition-colors ${
                          done && isAnswer
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : done && picked && !isAnswer
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white dark:bg-paper-darkCard text-sumi dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-pine-500'
                        }`}
                      >
                        {opt.jp}
                      </button>
                    );
                  })}
                </div>
              )}

              {mode === 'type' && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <input
                    id={`quicktest-${day}-${idx}`}
                    name={`quicktest-${day}-${idx}`}
                    type="text"
                    value={typedMap[idx] || ''}
                    disabled={result !== undefined}
                    onChange={(e) => setTypedMap((p) => ({ ...p, [idx]: e.target.value }))}
                    placeholder="Ketik kanji atau hiragana…"
                    className="jp w-full sm:flex-1 sm:min-w-[160px] px-3 py-1.5 rounded-lg text-sm bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && result === undefined) {
                        const ok = checkSpeechOrTypedAnswer(typedMap[idx] || '', [item.jp, item.reading]);
                        markResult(idx, ok);
                      }
                    }}
                  />
                  {result === undefined && (
                    <button
                      type="button"
                      onClick={() => {
                        const ok = checkSpeechOrTypedAnswer(typedMap[idx] || '', [item.jp, item.reading]);
                        markResult(idx, ok);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
                    >
                      Cek
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <div className="text-sm font-extrabold text-sumi dark:text-slate-100">
          Skor: <span className={totalScore >= 4 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}>{totalScore} / {items.length}</span>
          {finished && (
            <span className="ml-2 text-xs font-bold text-slate-500">
              {totalScore >= 4 ? 'Target tercapai! Siap lanjut.' : 'Ulangi kata yang keliru di awal hari berikutnya.'}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Ulangi
          </button>
          <button
            type="button"
            onClick={finalize}
            disabled={answeredCount < items.length && !finished}
            className="px-4 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 disabled:opacity-50 text-white text-xs font-bold"
          >
            Simpan Skor &amp; Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
