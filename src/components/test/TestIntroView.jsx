import { Link } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';

export function TestIntroView({ test, sectionLabels, maxPerSection, savedFirst, onStart, onViewResult }) {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/tes" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-pine-700">
        <ArrowLeft className="w-4 h-4" /> Semua Tes &amp; Simulasi
      </Link>

      <section className="rounded-2xl bg-navy-900 text-white p-6 shadow-soft-dark space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-0.5 rounded-full bg-amberwarm-600/30 border border-amber-300/30 text-amber-200">
            Pekan {test.week} • Hari {test.day} • {test.dateLabel}
          </span>
          <span className="text-slate-300">{test.totalQuestions} soal • {test.durationMin} menit</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">{test.title}</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Kerjakan sekali tanpa catatan. Gunakan tombol bintang (★) untuk menandai tebakan.
          Untuk soal menyimak (Bagian C), ketuk kode audio merah dan putar maksimal <strong>2 kali</strong> per soal.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
          {['A', 'B', 'C', 'D'].map((s) => (
            <div key={s} className="rounded-xl bg-white/10 p-3">
              <div className="font-extrabold text-pine-300">Bagian {s}</div>
              <div className="text-[11px] text-slate-200 mt-0.5">{sectionLabels[s]}</div>
              <div className="text-[11px] font-bold text-amber-200 mt-1">{maxPerSection} soal</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <button type="button" onClick={onStart} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-pine-500 hover:bg-pine-400 text-white font-bold text-sm">
            <Play className="w-4 h-4 fill-current" />
            {savedFirst ? 'Kerjakan Ulang' : `Mulai ${test.title} (${test.durationMin} mnt)`}
          </button>
          {savedFirst && (
            <button type="button" onClick={onViewResult} className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm">
              Lihat Skor &amp; Pembahasan ({savedFirst.total}/{savedFirst.maxTotal})
            </button>
          )}
        </div>
      </section>

      <div className="rounded-2xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-4 text-xs text-amberwarm-700 dark:text-amber-300 space-y-1">
        <div className="font-extrabold">Keterangan Kode Audio Bagian C:</div>
        <p><strong>X</strong> = Pemula (A1), <strong>Y</strong> = Dasar 1 (A2), <strong>Z</strong> = Dasar 2 (A2).</p>
        <p className="opacity-80">Jumlah benar dipakai untuk memantau latihan mandiri.</p>
      </div>
    </div>
  );
}
