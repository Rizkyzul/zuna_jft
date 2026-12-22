import { ExternalLink } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../../data/curriculum.js';

export function SourcesTab() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800 p-4 text-xs sm:text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
        <div className="font-extrabold text-sky-900 dark:text-sky-200">
          Panduan Singkat untuk Pemula (Biar Tidak Bingung):
        </div>
        <p>
          • Mulai dari <strong>IRODORI Indonesia</strong> kalau kamu butuh buku versi terjemahan bahasa Indonesia dan kunci jawabannya.<br />
          • Gunakan <strong>Pemula / Dasar 1 / Dasar 2 • PDF &amp; MP3</strong> untuk mengunduh/memutar rekaman audio latihan menyimak.<br />
          • Gunakan <strong>Contoh Resmi JFT-Basic</strong> di Pekan 13 untuk mencoba tampilan asli ujian CBT sebelum hari tes.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {OFFICIAL_RESOURCES.map((res) => (
          <a
            key={res.url}
            href={res.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft hover:border-pine-500 transition-colors flex items-start justify-between gap-3"
          >
            <div>
              <div className="text-sm font-extrabold text-sumi dark:text-slate-100">{res.label}</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{res.description}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-pine-600 shrink-0 mt-1" />
          </a>
        ))}
      </div>
    </div>
  );
}
