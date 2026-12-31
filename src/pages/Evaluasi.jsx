import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Download, Upload, Trash2, Edit3, Check, Flame, Award, Mic, ArrowLeftRight } from 'lucide-react';
import { ALL_VOCAB, TESTS } from '../data/curriculum.js';
import { isVocabMastered } from '../lib/srs.js';

export function Evaluasi({
  data,
  onSaveManualScore,
  onExportJson,
  onImportJson,
  onResetAll,
}) {
  const fileRef = useRef(null);
  const [editingId, setEditingId] = useState(null);
  const [draftSec, setDraftSec] = useState({ A: 0, B: 0, C: 0, D: 0 });
  const [notice, setNotice] = useState('');

  const completedDaysCount = Object.keys(data.completedDays || {}).length;
  const masteredVocabCount = useMemo(
    () => ALL_VOCAB.filter((v) => isVocabMastered(data.vocabStats?.[v.id])).length,
    [data.vocabStats]
  );

  // Hitung rata-rata persen per bagian A, B, C, D dari semua tes yang sudah dikerjakan
  const sectionAvg = useMemo(() => {
    const sums = { A: 0, B: 0, C: 0, D: 0 };
    const maxs = { A: 0, B: 0, C: 0, D: 0 };
    for (const t of TESTS) {
      const first = data.testResults?.[t.id]?.first;
      if (!first?.sections) continue;
      const maxS = t.isSimulation ? 12 : 4;
      ['A', 'B', 'C', 'D'].forEach((k) => {
        sums[k] += first.sections[k] || 0;
        maxs[k] += maxS;
      });
    }
    return ['A', 'B', 'C', 'D'].map((k) => ({
      key: k,
      label:
        k === 'A'
          ? 'Huruf & Kosakata'
          : k === 'B'
          ? 'Percakapan'
          : k === 'C'
          ? 'Menyimak'
          : 'Bacaan',
      pct: maxs[k] > 0 ? Math.round((sums[k] / maxs[k]) * 100) : null,
      val: sums[k],
      max: maxs[k],
    }));
  }, [data.testResults]);

  const handleExport = () => {
    const blob = new Blob([onExportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zuna-jft-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice('Backup JSON berhasil diunduh.');
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      onImportJson(text);
      setNotice('Progres berhasil dipulihkan dari backup JSON.');
    } catch (err) {
      setNotice(`Gagal impor: ${err.message}`);
    }
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft">
          <div className="text-xs font-bold text-slate-400">Hari Selesai</div>
          <div className="mt-1 text-2xl font-extrabold text-pine-700 dark:text-pine-300 tabular-nums">
            {completedDaysCount}/65
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft">
          <div className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-vermilion-500" /> Streak Terbaik
          </div>
          <div className="mt-1 text-2xl font-extrabold text-sumi dark:text-slate-50 tabular-nums">
            {data.streak?.best || 0} hari
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft">
          <div className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-500" /> Kata Dikuasai
          </div>
          <div className="mt-1 text-2xl font-extrabold text-sumi dark:text-slate-50 tabular-nums">
            {masteredVocabCount}/{ALL_VOCAB.length}
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft">
          <div className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Mic className="w-3.5 h-3.5 text-pine-600" /> Latihan Suara
          </div>
          <div className="mt-1 text-2xl font-extrabold text-sumi dark:text-slate-50 tabular-nums">
            {data.voicePracticeCount || 0}×
          </div>
        </div>
      </div>

      {/* Section Strength Bars */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <h2 className="text-base font-extrabold flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-pine-600" />
          Kekuatan per Bagian JFT (A–D)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {sectionAvg.map((s) => (
            <div key={s.key} className="rounded-xl bg-slate-50 dark:bg-paper-darkElev p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span>
                  {s.key}. {s.label}
                </span>
                <span className={s.pct !== null && s.pct < 75 ? 'text-amberwarm-600' : 'text-pine-700 dark:text-pine-300'}>
                  {s.pct !== null ? `${s.pct}%` : '—'}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    s.pct !== null && s.pct < 75 ? 'bg-amberwarm-600' : 'bg-pine-600'
                  }`}
                  style={{ width: `${s.pct || 0}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-500">
                {s.max > 0 ? `${s.val} benar dari ${s.max} soal` : 'Belum ada data tes'}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tabel Evaluasi 13 Jumat */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div>
          <h1 className="text-lg font-extrabold text-sumi dark:text-slate-50">
            Evaluasi 13 Jumat (Skor Pengerjaan Pertama)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Target pribadi: minimal <strong>3/4</strong> per bagian pada Tes 1–11, lalu{' '}
            <strong>9/12</strong> saat Simulasi 1 &amp; 2. Kamu juga bisa mengisi manual jika mengerjakan di buku.
          </p>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 sm:hidden">
          <span>Geser tabel ke kanan/kiri</span>
          <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
        <div className="overflow-x-auto max-w-full thin-scroll">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="text-xs font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-700 text-left">
                <th className="py-2 px-2">Pekan / Tes</th>
                <th className="py-2 px-2 text-center">A</th>
                <th className="py-2 px-2 text-center">B</th>
                <th className="py-2 px-2 text-center">C</th>
                <th className="py-2 px-2 text-center">D</th>
                <th className="py-2 px-2 text-center">Total</th>
                <th className="py-2 px-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {TESTS.map((t) => {
                const maxS = t.isSimulation ? 12 : 4;
                const first = data.testResults?.[t.id]?.first;
                const isEditing = editingId === t.id;
                return (
                  <tr
                    key={t.id}
                    className={t.isSimulation ? 'bg-amberwarm-50/50 dark:bg-amber-950/20' : ''}
                  >
                    <td className="py-2.5 px-2">
                      <Link
                        to={`/tes/${t.id}`}
                        className="font-extrabold text-pine-700 dark:text-pine-300 hover:underline"
                      >
                        Pekan {String(t.week).padStart(2, '0')} • {t.title}
                      </Link>
                      <div className="text-[11px] text-slate-400">{t.dateLabel}</div>
                    </td>

                    {['A', 'B', 'C', 'D'].map((k) => (
                      <td key={k} className="py-2.5 px-2 text-center tabular-nums">
                        {isEditing ? (
                          <input
                            id={`manual-score-${t.id}-${k}`}
                            name={`manual-score-${t.id}-${k}`}
                            type="number"
                            min={0}
                            max={maxS}
                            value={draftSec[k]}
                            onChange={(e) =>
                              setDraftSec((p) => ({
                                ...p,
                                [k]: Math.min(maxS, Math.max(0, Number(e.target.value) || 0)),
                              }))
                            }
                            className="w-12 text-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-paper-darkElev py-1 text-xs font-bold"
                          />
                        ) : (
                          <span className="font-bold text-xs">
                            {first?.sections ? `${first.sections[k]} / ${maxS}` : `— / ${maxS}`}
                          </span>
                        )}
                      </td>
                    ))}

                    <td className="py-2.5 px-2 text-center font-extrabold tabular-nums text-xs">
                      {first ? `${first.total} / ${t.totalQuestions}` : `— / ${t.totalQuestions}`}
                    </td>

                    <td className="py-2.5 px-2 text-right">
                      {isEditing ? (
                        <button
                          type="button"
                          onClick={() => {
                            onSaveManualScore(t.id, draftSec, t.totalQuestions);
                            setEditingId(null);
                            setNotice(`Skor ${t.title} disimpan.`);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-pine-600 text-white text-xs font-bold"
                        >
                          <Check className="w-3.5 h-3.5" /> Simpan
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setDraftSec(
                              first?.sections || { A: 0, B: 0, C: 0, D: 0 }
                            );
                            setEditingId(t.id);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300"
                        >
                          <Edit3 className="w-3 h-3" /> Input
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-400">
          Ini target latihan mandiri. Hasil simulasi tidak menentukan kelulusan resmi JFT-Basic.
        </p>
      </section>

      {/* Backup & Reset */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-extrabold text-sumi dark:text-slate-100">
            Cadangkan &amp; Pulihkan Progres
          </h2>
          <p className="text-xs text-slate-500">
            Data tersimpan lokal di browser ini. Unduh backup JSON berkala agar progres 13 pekan aman.
          </p>
          {notice && <p className="text-xs font-bold text-pine-700 dark:text-pine-300 mt-1">{notice}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" /> Export JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
          >
            <Upload className="w-3.5 h-3.5" /> Import JSON
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Yakin ingin menghapus seluruh progres belajar zuna JFT?')) {
                onResetAll();
                setNotice('Progres telah direset.');
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 text-xs font-bold hover:bg-rose-50 dark:hover:bg-rose-950/30"
          >
            <Trash2 className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </section>
    </div>
  );
}
