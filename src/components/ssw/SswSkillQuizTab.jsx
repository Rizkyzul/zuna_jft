import { useMemo, useState } from 'react';
import { Award, Play, RotateCcw, Shuffle, Volume2 } from 'lucide-react';
import { GENERAL_SSW_QUIZZES } from '../../data/ssw/generalSkillQuizzes.js';
import { playDing, playWrongTone } from '../../lib/soundEffects.js';

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function SswSkillQuizTab({ activeSector, skillBest, soundEnabled, tts, onSaveBest }) {
  const [scope, setScope] = useState('all'); // all | sector | general
  const [stage, setStage] = useState('setup'); // setup | active | done
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const sectorPool = useMemo(
    () =>
      (activeSector?.skillQuiz || []).map((q, i) => ({
        ...q,
        id: `${activeSector.id}-sq-${i}`,
        topic: `Khusus ${activeSector.name}`,
      })),
    [activeSector]
  );

  const sourcePool = useMemo(() => {
    if (scope === 'sector') return sectorPool;
    if (scope === 'general') return GENERAL_SSW_QUIZZES;
    return [...sectorPool, ...GENERAL_SSW_QUIZZES];
  }, [scope, sectorPool]);

  const scopeKey = scope === 'general' ? 'general' : `${activeSector?.id}:${scope}`;
  const bestRec = skillBest?.[scopeKey];

  const start = (shuffled = false) => {
    const base = shuffled ? shuffle(sourcePool) : sourcePool;
    const prepared = base.map((q) => ({ ...q, shuffledChoices: shuffle(q.choices) }));
    setQuestions(prepared);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setStage('active');
  };

  const current = questions[idx];

  const handlePick = (ch) => {
    if (picked || !current) return;
    setPicked(ch);
    const ok = ch === current.answer;
    const nextScore = ok ? score + 1 : score;
    if (ok) setScore(nextScore);
    if (soundEnabled !== false) {
      if (ok) playDing();
      else playWrongTone();
    }
    if (idx + 1 >= questions.length) {
      onSaveBest?.(scopeKey, nextScore, questions.length);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setStage('done');
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-sumi dark:text-slate-50">
              Simulasi Soal Ujian Keterampilan SSW &amp; K3 Lapangan
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Uji pemahaman SOP {activeSector?.name}, K3 Jepang, prinsip 5S, higiene, dan aturan kerja sebelum tes Prometric / ASAT / OTAFF / JAC.
            </p>
          </div>
          {bestRec && (
            <div className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
              Rekor terbaik: {bestRec.score} / {bestRec.total}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: `Gabungan Lengkap (${sectorPool.length + GENERAL_SSW_QUIZZES.length} soal)` },
            { id: 'sector', label: `Khusus ${activeSector?.name} (${sectorPool.length} soal)` },
            { id: 'general', label: `Umum K3, 5S & Hidup Jepang (${GENERAL_SSW_QUIZZES.length} soal)` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => { setScope(tab.id); setStage('setup'); setPicked(null); }}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                scope === tab.id
                  ? 'bg-pine-600 text-white border-pine-600'
                  : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {stage === 'setup' && (
        <div className="rounded-2xl bg-navy-900 text-white p-6 space-y-4 shadow-soft-dark text-center max-w-2xl mx-auto">
          <Award className="w-10 h-10 text-amber-300 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold">Siap Uji Kesiapan Kerja ({sourcePool.length} Soal)</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Target kelulusan SSW resmi umumnya minimal <strong>65–70%</strong> benar. Setiap soal dilengkapi pembahasan bahasa Indonesia.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => start(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pine-500 hover:bg-pine-400 text-white text-sm font-extrabold"
            >
              <Play className="w-4 h-4 fill-current" /> Mulai Urut ({sourcePool.length} Soal)
            </button>
            <button
              type="button"
              onClick={() => start(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold"
            >
              <Shuffle className="w-4 h-4" /> Mulai Acak
            </button>
          </div>
        </div>
      )}

      {stage === 'active' && current && (
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4 max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded-lg bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300">
              {current.topic}
            </span>
            <span className="text-slate-500 tabular-nums">
              Soal {idx + 1} / {questions.length} · Benar: <strong className="text-pine-600">{score}</strong>
            </span>
          </div>

          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-pine-500 rounded-full transition-all" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
          </div>

          <p className="text-base sm:text-lg font-extrabold text-sumi dark:text-slate-50 leading-relaxed jp">
            {current.prompt}
          </p>

          <div className="grid gap-2.5">
            {current.shuffledChoices.map((ch, i) => {
              const isAns = ch === current.answer;
              const done = picked !== null;
              return (
                <button
                  key={ch}
                  type="button"
                  disabled={done}
                  onClick={() => handlePick(ch)}
                  className={`text-left px-4 py-3.5 rounded-xl border text-sm font-bold transition-colors flex items-start gap-3 jp ${
                    done && isAns
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : done && picked === ch
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-sumi dark:text-slate-100 hover:border-pine-500'
                  }`}
                >
                  <span className="shrink-0 w-6 h-6 rounded-full bg-black/10 dark:bg-white/10 inline-flex items-center justify-center text-xs font-extrabold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="leading-snug">{ch}</span>
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="rounded-xl bg-navy-900 text-white p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${picked === current.answer ? 'bg-emerald-500/25 text-emerald-300' : 'bg-rose-500/25 text-rose-300'}`}>
                  {picked === current.answer ? '✓ Jawaban Tepat' : '✗ Kurang Tepat'}
                </span>
                <button
                  type="button"
                  onClick={() => tts.speak(current.answer.replace(/[()A-Za-z0-9.,/+-]/g, ''))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Dengar Istilah
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed jp">{current.note}</p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 rounded-xl bg-pine-500 hover:bg-pine-400 text-white text-xs font-extrabold"
                >
                  {idx + 1 >= questions.length ? 'Lihat Hasil Akhir →' : 'Soal Berikutnya →'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {stage === 'done' && (
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4 max-w-xl mx-auto shadow-soft">
          <Award className={`w-12 h-12 mx-auto ${score / Math.max(1, questions.length) >= 0.7 ? 'text-emerald-500' : 'text-amber-500'}`} />
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-sumi dark:text-white tabular-nums">
              Skor: {score} / {questions.length} ({Math.round((score / Math.max(1, questions.length)) * 100)}%)
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {score / Math.max(1, questions.length) >= 0.7
                ? 'Mantap! Skor sudah memenuhi standar kelulusan siap kerja (≥70%).'
                : 'Belum tembus 70% — baca ulang pembahasan & kosakata bidang lalu ulangi lagi!'}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => start(true)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-pine-600 text-white text-xs font-extrabold"
            >
              <RotateCcw className="w-4 h-4" /> Ulangi Soal Acak
            </button>
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-paper-darkElev text-xs font-bold"
            >
              Pilih Topik Lain
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
