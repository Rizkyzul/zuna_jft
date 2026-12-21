import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Flag,
  Headphones,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react';
import { TEST_BY_ID } from '../data/curriculum.js';
import { formatTimer } from '../lib/srs.js';
import { playDing, playWrongTone } from '../lib/soundEffects.js';

const SECTION_LABELS = {
  A: 'Huruf dan kosakata',
  B: 'Percakapan dan ungkapan',
  C: 'Menyimak',
  D: 'Pemahaman bacaan',
};

export function TestRunner({ data, onRecordAttempt, onSaveWeak }) {
  const { testId } = useParams();
  const test = TEST_BY_ID.get(testId);

  const [mode, setMode] = useState('intro'); // 'intro' | 'running' | 'result' | 'weak'
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { [num]: 'A'|'B'|'C' }
  const [flagged, setFlagged] = useState({}); // { [num]: bool }
  const [playCounts, setPlayCounts] = useState({}); // { [num]: number }
  const [remainingSec, setRemainingSec] = useState((test?.durationMin || 30) * 60);
  const [submittedResult, setSubmittedResult] = useState(null);
  const [weakFilter, setWeakFilter] = useState('all'); // 'all' | 'wrong' | 'flagged'

  const saved = data.testResults?.[testId];

  useEffect(() => {
    setMode('intro');
    setIdx(0);
    setAnswers({});
    setFlagged({});
    setPlayCounts({});
    setRemainingSec((test?.durationMin || 30) * 60);
    setSubmittedResult(null);
    window.scrollTo({ top: 0 });
  }, [testId, test?.durationMin]);

  // Countdown timer while running
  useEffect(() => {
    if (mode !== 'running') return undefined;
    const id = window.setInterval(() => {
      setRemainingSec((s) => {
        if (s <= 1) {
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  useEffect(() => {
    if (mode === 'running' && remainingSec === 0) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec, mode]);

  const activeResult = submittedResult || saved?.first || null;

  const computedSummary = useMemo(() => {
    if (!test) return null;
    const ansMap = activeResult?.answers || answers;
    const sec = { A: 0, B: 0, C: 0, D: 0 };
    const secMax = { A: 0, B: 0, C: 0, D: 0 };
    for (const q of test.questions) {
      secMax[q.section] += 1;
      if (ansMap[q.num] === q.answer) sec[q.section] += 1;
    }
    return { sec, secMax, total: sec.A + sec.B + sec.C + sec.D, maxTotal: test.totalQuestions };
  }, [test, activeResult, answers]);

  if (!test) {
    return (
      <div className="mx-auto max-w-xl text-center py-12">
        <p className="font-bold">Tes tidak ditemukan.</p>
        <Link to="/tes" className="text-pine-600 underline text-sm mt-2 inline-block">
          Kembali ke daftar tes
        </Link>
      </div>
    );
  }

  const startTest = () => {
    setAnswers({});
    setFlagged({});
    setPlayCounts({});
    setIdx(0);
    setRemainingSec(test.durationMin * 60);
    setSubmittedResult(null);
    setMode('running');
  };

  const handleSubmit = () => {
    const sections = { A: 0, B: 0, C: 0, D: 0 };
    const weakNums = [];
    for (const q of test.questions) {
      if (answers[q.num] === q.answer) sections[q.section] += 1;
      else weakNums.push(q.num);
    }
    const total = sections.A + sections.B + sections.C + sections.D;
    const result = {
      date: new Date().toISOString(),
      sections,
      total,
      maxTotal: test.totalQuestions,
      answers,
      flagged,
      durationSec: test.durationMin * 60 - remainingSec,
    };
    setSubmittedResult(result);
    onRecordAttempt(test.id, result);
    onSaveWeak(test.id, weakNums.slice(0, 3));
    if (data.settings?.soundEnabled !== false) {
      if (total / test.totalQuestions >= 0.75) playDing();
      else playWrongTone();
    }
    setMode('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentQ = test.questions[idx];
  const answeredCount = Object.keys(answers).length;
  const maxPerSection = test.isSimulation ? 12 : 4;
  const targetPerSection = test.isSimulation ? 9 : 3;

  // ==================== INTRO ====================
  if (mode === 'intro') {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <Link
          to="/tes"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-pine-700"
        >
          <ArrowLeft className="w-4 h-4" /> Semua Tes &amp; Simulasi
        </Link>

        <section className="rounded-2xl bg-navy-900 text-white p-6 shadow-soft-dark space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-0.5 rounded-full bg-amberwarm-600/30 border border-amber-300/30 text-amber-200">
              Pekan {test.week} • Hari {test.day} • {test.dateLabel}
            </span>
            <span className="text-slate-300">
              {test.totalQuestions} soal • {test.durationMin} menit
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{test.title}</h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Kerjakan sekali tanpa catatan. Gunakan tombol bintang (★) untuk menandai tebakan.
            Untuk soal menyimak (Bagian C), ketuk kode audio merah dan putar maksimal{' '}
            <strong>2 kali</strong> per soal.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
            {['A', 'B', 'C', 'D'].map((s) => (
              <div key={s} className="rounded-xl bg-white/10 p-3">
                <div className="font-extrabold text-pine-300">Bagian {s}</div>
                <div className="text-[11px] text-slate-200 mt-0.5">{SECTION_LABELS[s]}</div>
                <div className="text-[11px] font-bold text-amber-200 mt-1">{maxPerSection} soal</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={startTest}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-pine-500 hover:bg-pine-400 text-white font-bold text-sm"
            >
              <Play className="w-4 h-4 fill-current" />
              {saved?.first ? 'Kerjakan Ulang' : `Mulai ${test.title} (${test.durationMin} mnt)`}
            </button>
            {saved?.first && (
              <button
                type="button"
                onClick={() => setMode('result')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm"
              >
                Lihat Skor &amp; Pembahasan ({saved.first.total}/{saved.first.maxTotal})
              </button>
            )}
          </div>
        </section>

        <div className="rounded-2xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-4 text-xs text-amberwarm-700 dark:text-amber-300 space-y-1">
          <div className="font-extrabold">Keterangan Kode Audio Bagian C:</div>
          <p>
            <strong>X</strong> = Pemula (A1), <strong>Y</strong> = Dasar 1 (A2),{' '}
            <strong>Z</strong> = Dasar 2 (A2). Contoh: <code>X 03-01</code> berarti Pemula Bab 3,
            rekaman nomor <code>03-01</code>.
          </p>
          <p className="opacity-80">
            Catatan: Jumlah benar hanya dipakai untuk memantau latihan mandiri, tidak dapat dikonversi
            ke skor resmi JFT-Basic.
          </p>
        </div>
      </div>
    );
  }

  // ==================== RUNNING CBT ====================
  if (mode === 'running' && currentQ) {
    const plays = playCounts[currentQ.num] || 0;
    const isLowTime = remainingSec < 180;

    return (
      <div className="mx-auto max-w-4xl space-y-4">
        {/* Top bar */}
        <div className="sticky top-[68px] z-20 rounded-2xl bg-white/95 dark:bg-paper-darkCard/95 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-soft px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-extrabold text-sm text-sumi dark:text-slate-100">{test.title}</span>
            <span className="text-xs font-semibold text-slate-500">
              {answeredCount}/{test.totalQuestions} terjawab
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-extrabold tabular-nums ${
                isLowTime
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  : 'bg-pine-50 text-pine-800 dark:bg-pine-950/50 dark:text-pine-200'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(remainingSec)}
            </span>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-3.5 py-1.5 rounded-xl bg-navy-900 dark:bg-pine-600 text-white text-xs font-bold hover:opacity-90"
            >
              Selesai &amp; Nilai
            </button>
          </div>
        </div>

        {/* Question Card */}
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-white text-xs font-extrabold">
                No. {String(currentQ.num).padStart(2, '0')}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-pine-50 dark:bg-pine-950/50 text-pine-700 dark:text-pine-300 text-xs font-bold">
                Bagian {currentQ.section} • {SECTION_LABELS[currentQ.section]}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setFlagged((p) => ({ ...p, [currentQ.num]: !p[currentQ.num] }))
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                flagged[currentQ.num]
                  ? 'bg-amberwarm-600 text-white border-amberwarm-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {flagged[currentQ.num] ? 'Ditandai ★' : 'Tandai Tebakan'}
            </button>
          </div>

          {/* Section C Audio box */}
          {currentQ.section === 'C' && (
            <div className="rounded-xl bg-vermilion-50 dark:bg-vermilion-950/40 border border-vermilion-200 dark:border-vermilion-800 p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Headphones className="w-5 h-5 text-vermilion-600 dark:text-vermilion-300" />
                <div>
                  <div className="text-xs font-extrabold text-vermilion-700 dark:text-vermilion-200">
                    Kode Audio: {currentQ.audioCode}
                  </div>
                  <div className="text-[11px] text-vermilion-700/80 dark:text-vermilion-300/80">
                    Sudah dibuka {plays}/2 kali (batas simulasi).
                  </div>
                </div>
              </div>
              {currentQ.audioUrl && (
                <a
                  href={currentQ.audioUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    setPlayCounts((p) => ({ ...p, [currentQ.num]: (p[currentQ.num] || 0) + 1 }))
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Buka Audio {currentQ.audioCode}
                </a>
              )}
            </div>
          )}

          {/* Section D Passage */}
          {currentQ.section === 'D' && currentQ.passage && (
            <div className="rounded-xl bg-pine-50/70 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 jp text-base sm:text-lg font-medium text-sumi dark:text-slate-50 leading-relaxed">
              {currentQ.passage}
            </div>
          )}

          <p className="jp text-base sm:text-lg font-bold text-sumi dark:text-slate-50 leading-relaxed">
            {currentQ.prompt}
          </p>

          {/* Choices */}
          <div className="space-y-2.5 pt-1">
            {['A', 'B', 'C'].map((letter) => {
              const selected = answers[currentQ.num] === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setAnswers((p) => ({ ...p, [currentQ.num]: letter }))}
                  className={`w-full rounded-xl border p-3.5 text-left flex items-center gap-3 transition-all ${
                    selected
                      ? 'bg-pine-600 text-white border-pine-600 shadow-sm'
                      : 'bg-slate-50 dark:bg-paper-darkElev text-sumi dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-pine-500'
                  }`}
                >
                  <span
                    className={`shrink-0 w-7 h-7 rounded-lg font-extrabold text-xs inline-flex items-center justify-center ${
                      selected
                        ? 'bg-white text-pine-700'
                        : 'bg-white dark:bg-paper-darkCard text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="jp text-sm sm:text-base font-semibold">
                    {currentQ.choices[letter]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-40"
            >
              <ArrowLeft className="w-4 h-4" /> Sebelumnya
            </button>
            {idx < test.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setIdx((i) => Math.min(test.questions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
              >
                Berikutnya <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold"
              >
                Kumpulkan Jawaban
              </button>
            )}
          </div>
        </section>

        {/* Navigator Grid */}
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft">
          <div className="text-[11px] font-bold text-slate-500 mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span>Navigasi Nomor Soal</span>
            <span className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-pine-600" /> Dijawab
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-amberwarm-600" /> Tebakan
              </span>
            </span>
          </div>
          <div className="grid grid-cols-8 sm:grid-cols-12 gap-1.5">
            {test.questions.map((q, qIdx) => {
              const isCur = qIdx === idx;
              const isAns = Boolean(answers[q.num]);
              const isFlag = Boolean(flagged[q.num]);
              return (
                <button
                  key={q.num}
                  type="button"
                  onClick={() => setIdx(qIdx)}
                  className={`h-9 rounded-lg text-xs font-extrabold tabular-nums transition-all border ${
                    isCur
                      ? 'ring-2 ring-navy-900 dark:ring-white'
                      : ''
                  } ${
                    isFlag
                      ? 'bg-amberwarm-600 text-white border-amberwarm-600'
                      : isAns
                      ? 'bg-pine-600 text-white border-pine-600'
                      : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {q.num}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ==================== RESULT & EXPLANATIONS ====================
  const ansUsed = activeResult?.answers || {};
  const flagUsed = activeResult?.flagged || {};
  const filteredQs = test.questions.filter((q) => {
    if (weakFilter === 'wrong') return ansUsed[q.num] !== q.answer;
    if (weakFilter === 'flagged') return Boolean(flagUsed[q.num]);
    return true;
  });

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <section className="rounded-2xl bg-navy-900 text-white p-6 shadow-soft-dark space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-pine-300">
              {submittedResult ? 'Hasil Pengerjaan Baru' : 'Hasil Pengerjaan Pertama'} • {test.title}
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold mt-1 tabular-nums">
              {computedSummary?.total} / {computedSummary?.maxTotal}
              <span className="ml-2 text-base font-bold text-slate-300">
                ({Math.round(((computedSummary?.total || 0) / (computedSummary?.maxTotal || 1)) * 100)}%)
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={startTest}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Kerjakan Ulang
            </button>
            <Link
              to="/evaluasi"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pine-500 hover:bg-pine-400 text-xs font-bold"
            >
              Tabel 13 Jumat →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {['A', 'B', 'C', 'D'].map((s) => {
            const val = computedSummary?.sec[s] || 0;
            const max = computedSummary?.secMax[s] || maxPerSection;
            const ok = val >= targetPerSection;
            return (
              <div
                key={s}
                className={`rounded-xl p-3 border ${
                  ok
                    ? 'bg-emerald-500/20 border-emerald-400/40'
                    : 'bg-amber-500/20 border-amber-400/40'
                }`}
              >
                <div className="text-[11px] font-bold text-slate-200">
                  {s}. {SECTION_LABELS[s]}
                </div>
                <div className="text-xl font-extrabold tabular-nums mt-0.5">
                  {val}/{max}
                </div>
                <div className="text-[10px] font-semibold opacity-85">
                  {ok ? `Target ≥${targetPerSection} tercapai` : `Perlu ulang (<${targetPerSection})`}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter pembahasan */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
          Pembahasan Lengkap ({filteredQs.length} soal)
        </h2>
        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev gap-1">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'wrong', label: 'Salah / Kosong' },
            { id: 'flagged', label: 'Tebakan ★' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setWeakFilter(f.id)}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${
                weakFilter === f.id
                  ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredQs.map((q) => {
          const userAns = ansUsed[q.num];
          const isOk = userAns === q.answer;
          return (
            <div
              key={q.num}
              className={`rounded-2xl border p-4 space-y-2 ${
                isOk
                  ? 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-800'
                  : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-extrabold">
                  {isOk ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600" />
                  )}
                  <span>
                    No. {String(q.num).padStart(2, '0')} • Bagian {q.section}
                  </span>
                  {q.audioCode && (
                    <span className="px-1.5 py-0.5 rounded bg-vermilion-100 text-vermilion-700 text-[10.5px]">
                      {q.audioCode}
                    </span>
                  )}
                  {flagUsed[q.num] && (
                    <span className="px-1.5 py-0.5 rounded bg-amberwarm-100 text-amberwarm-700 text-[10.5px]">
                      Tebakan ★
                    </span>
                  )}
                </div>
                <div className="text-xs font-bold">
                  Kamu: <span className={isOk ? 'text-emerald-700' : 'text-rose-600'}>{userAns || '—'}</span> • Kunci:{' '}
                  <span className="text-pine-700 dark:text-pine-300">{q.answer}</span>
                </div>
              </div>

              {q.passage && (
                <p className="jp text-xs bg-slate-50 dark:bg-paper-darkElev rounded-lg p-2.5 text-slate-700 dark:text-slate-300">
                  {q.passage}
                </p>
              )}
              <p className="jp text-sm font-bold text-sumi dark:text-slate-100">{q.prompt}</p>
              <div className="text-xs text-slate-600 dark:text-slate-300 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 rounded-lg p-2.5 flex gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-pine-600 shrink-0 mt-0.5" />
                <span className="jp">
                  <strong>{q.answer} ({q.choices[q.answer]}):</strong> {q.explanation}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between pt-2">
        <Link
          to="/tes"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Semua Tes
        </Link>
        {test.day < 65 && (
          <Link
            to={`/hari/${test.day + 1}`}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
          >
            Lanjut Hari {test.day + 1} <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
