import { Link } from 'react-router-dom';
import { ClipboardCheck, Clock, Award, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { TESTS } from '../data/curriculum.js';

export function TestsHub({ data }) {
  const weekly = TESTS.filter((t) => !t.isSimulation);
  const sims = TESTS.filter((t) => t.isSimulation);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <ClipboardCheck className="w-4 h-4" />
              Evaluasi Jumat • Pekan 1–13
            </span>
            <h1 className="mt-1 text-2xl font-extrabold">
              11 Tes Mingguan &amp; 2 Simulasi JFT-Basic
            </h1>
            <p className="mt-1 text-sm text-slate-300 max-w-2xl">
              Format CBT dengan timer hitung mundur, penanda ragu (★), kode audio IRODORI (maks. 2× putar),
              koreksi per bagian A–D, dan penyimpanan otomatis skor pengerjaan pertama.
            </p>
          </div>
          <a
            href="https://www.jpf.go.jp/jft-basic/sample/q01.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Contoh Resmi JFT-Basic
          </a>
        </div>
      </section>

      {/* Simulasi Penuh 48 Soal */}
      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-sumi dark:text-slate-100 flex items-center gap-2">
          <Award className="w-5 h-5 text-vermilion-500" />
          Simulasi Penuh (48 Soal • 60 Menit)
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sims.map((t) => {
            const res = data.testResults?.[t.id];
            const first = res?.first;
            return (
              <Link
                key={t.id}
                to={`/tes/${t.id}`}
                className="rounded-2xl bg-white dark:bg-paper-darkCard border-2 border-amberwarm-200 dark:border-amber-900/70 p-5 shadow-soft hover:border-amberwarm-600 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-amberwarm-100 text-amberwarm-700 text-[10.5px] font-extrabold">
                      Pekan {t.week} • Hari {t.day} • {t.dateLabel}
                    </span>
                    <h3 className="mt-2 text-xl font-extrabold text-sumi dark:text-slate-50">
                      {t.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <ClipboardCheck className="w-3.5 h-3.5" /> {t.totalQuestions} soal (A–D @12)
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {t.durationMin} menit
                      </span>
                    </div>
                  </div>
                  {first ? (
                    <div className="text-right">
                      <div className="text-2xl font-extrabold text-amberwarm-700 dark:text-amber-300 tabular-nums">
                        {first.total}/{first.maxTotal}
                      </div>
                      <div className="text-[10.5px] font-bold text-slate-400">Skor pertama</div>
                    </div>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-paper-darkElev text-[11px] font-bold text-slate-500">
                      Belum
                    </span>
                  )}
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amberwarm-700 dark:text-amber-300">
                  <span>{first ? 'Lihat Pembahasan / Ulang' : 'Mulai Simulasi'}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Tes Mingguan 1-11 */}
      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
          Tes Mingguan (16 Soal • A–D @4)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {weekly.map((t) => {
            const res = data.testResults?.[t.id];
            const first = res?.first;
            return (
              <Link
                key={t.id}
                to={`/tes/${t.id}`}
                className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft hover:border-pine-500 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold text-slate-400">
                      Pekan {t.week} • Hari {t.day} • {t.dateLabel}
                    </div>
                    <div className="text-lg font-extrabold text-sumi dark:text-slate-100 mt-0.5">
                      {t.title}
                    </div>
                  </div>
                  {first ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {first.total}/{first.maxTotal}
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-slate-400">
                      {t.durationMin} mnt
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
                  <span>{t.week <= 4 ? 'Pemula (A1)' : t.week <= 8 ? 'Dasar 1 (A2)' : 'Dasar 2 (A2)'}</span>
                  <span className="text-pine-700 dark:text-pine-300 font-bold">Buka →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
