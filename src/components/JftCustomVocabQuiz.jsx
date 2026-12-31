import { useState } from 'react';
import { Volume2, Play, RotateCcw, Trophy } from 'lucide-react';
import { playDing, playWrongTone } from '../lib/soundEffects.js';
import { VocabIllustration } from './VocabIllustration.jsx';

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const PRESETS = [5, 10, 20, 30, 50];

export function JftCustomVocabQuiz({
  pool,
  allPool,
  soundEnabled,
  tts,
  onReviewVocab,
  title = 'Kuis Pilihan Ganda Bebas',
  completionNote = 'Semua jawaban otomatis memperbarui jadwal ulang SRS kosakatamu!',
}) {
  const [targetCount, setTargetCount] = useState(10);
  const [stage, setStage] = useState('setup'); // setup | active | done
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const start = () => {
    const src = pool.length >= 4 ? pool : allPool;
    const count = Math.max(1, Math.min(100, Math.min(src.length, Number(targetCount) || 10)));
    const pickedItems = shuffle(src).slice(0, count);
    const qs = pickedItems.map((item) => {
      const seen = new Set([item.meaning]);
      const distractors = [];
      for (const cand of shuffle(allPool)) {
        if (cand.id === item.id || !cand.meaning || seen.has(cand.meaning)) continue;
        seen.add(cand.meaning);
        distractors.push(cand.meaning);
        if (distractors.length >= 3) break;
      }
      return {
        item,
        choices: shuffle([item.meaning, ...distractors]),
      };
    });
    setQuestions(qs);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setStage('active');
  };

  const current = questions[idx];

  const handlePick = (ch) => {
    if (picked || !current) return;
    setPicked(ch);
    const ok = ch === current.item.meaning;
    if (ok) setScore((s) => s + 1);
    if (soundEnabled !== false) {
      if (ok) playDing();
      else playWrongTone();
    }
    onReviewVocab?.(current.item.id, ok ? 'good' : 'again');
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) setStage('done');
    else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  if (stage === 'setup') {
    return (
      <div className="mx-auto max-w-xl rounded-2xl bg-white dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] p-6 space-y-5 shadow-soft">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Tersedia <strong>{pool.length}</strong> kata dari filter saat ini. Pilih berapa soal yang ingin kamu kerjakan!
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Jumlah Soal (1–100)</div>
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setTargetCount(n)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border tabular-nums ${
                  Number(targetCount) === n
                    ? 'bg-[#C9352B] text-white border-[#C9352B]'
                    : 'bg-slate-50 dark:bg-[#192340] border-slate-200 dark:border-[#27345A] text-slate-700 dark:text-slate-200'
                }`}
              >
                {n} soal
              </button>
            ))}
            <input
              id="jft-custom-count"
              name="jft-custom-count"
              type="number"
              min={1}
              max={100}
              value={targetCount}
              onChange={(e) => setTargetCount(e.target.value)}
              className="w-20 px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-[#192340] border border-slate-200 dark:border-[#27345A] text-xs font-extrabold tabular-nums"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={start}
          className="w-full py-3 rounded-xl bg-[#C9352B] hover:bg-[#dc3f34] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 fill-current" />
          Mulai {Math.max(1, Math.min(100, Number(targetCount) || 10))} Soal
        </button>
      </div>
    );
  }

  if (stage === 'done') {
    return (
      <div className="mx-auto max-w-xl rounded-2xl bg-white dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] p-8 text-center space-y-4 shadow-soft">
        <Trophy className="w-11 h-11 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Skor Akhir: {score} / {questions.length} ({Math.round((score / Math.max(1, questions.length)) * 100)}%)
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {completionNote}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C9352B] text-white text-xs font-extrabold"
          >
            <RotateCcw className="w-4 h-4" /> Ulangi Sesi Baru
          </button>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#192340] text-xs font-bold"
          >
            Ubah Jumlah Soal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl bg-white dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] p-6 space-y-5 shadow-soft">
      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
        <span>
          Soal {idx + 1} / {questions.length} · Skor <strong className="text-[#C9352B]">{score}</strong>
        </span>
        <button type="button" onClick={() => setStage('setup')} className="underline">
          Atur Ulang
        </button>
      </div>

      <div className="text-center space-y-2 py-2">
        <VocabIllustration item={current.item} size="lg" showLabel className="mx-auto mb-1" />
        <div className="jp text-4xl font-extrabold text-slate-900 dark:text-white">
          {current.item.jp}
        </div>
        {current.item.hasKanji && (
          <div className="jp text-sm font-bold text-teal-600 dark:text-teal-300">
            {current.item.reading}
          </div>
        )}
        <button
          type="button"
          onClick={() => tts.speak(current.item.reading || current.item.jp)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#192340] text-xs font-bold text-[#C9352B] dark:text-[#EF5A4E]"
        >
          <Volume2 className="w-3.5 h-3.5" /> Dengar
        </button>
      </div>

      <div className="grid gap-2">
        {current.choices.map((ch) => {
          const isAns = ch === current.item.meaning;
          const done = Boolean(picked);
          return (
            <button
              key={ch}
              type="button"
              onClick={() => handlePick(ch)}
              className={`text-left px-4 py-3 rounded-xl border text-sm font-bold transition-colors ${
                done && isAns
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : done && picked === ch
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-slate-50 dark:bg-[#192340] border-slate-200 dark:border-[#27345A] hover:border-[#C9352B]'
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className={`text-xs font-extrabold ${picked === current.item.meaning ? 'text-emerald-500' : 'text-rose-500'}`}>
            {picked === current.item.meaning ? 'Benar!' : `Salah — arti: ${current.item.meaning}`}
          </span>
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-xl bg-[#C9352B] text-white text-xs font-extrabold"
          >
            {idx + 1 >= questions.length ? 'Lihat Hasil →' : 'Soal Berikutnya →'}
          </button>
        </div>
      )}
    </div>
  );
}
