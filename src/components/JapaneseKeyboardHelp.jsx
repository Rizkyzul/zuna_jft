import { useState } from 'react';
import { Keyboard, X, Globe } from 'lucide-react';

export function JapaneseKeyboardHelp({ compact = false }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1.5 font-bold text-pine-700 dark:text-pine-300 hover:underline ${
          compact ? 'text-[11px]' : 'text-xs px-2.5 py-1.5 rounded-lg bg-pine-50 dark:bg-pine-950/50 border border-pine-200 dark:border-pine-800'
        }`}
      >
        <Keyboard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Cara ketik Jepang?</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ime-help-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-5 space-y-4 text-left animate-pop-in my-auto thin-scroll">
            <div className="flex items-center justify-between">
              <h2 id="ime-help-title" className="text-base font-extrabold text-sumi dark:text-slate-50 flex items-center gap-2">
                <Keyboard className="w-4 h-4 text-pine-600" />
                Cara Mengaktifkan Keyboard Jepang
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-8 w-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center text-slate-500"
                aria-label="Tutup panduan keyboard"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev p-3">
                <div className="font-extrabold text-sumi dark:text-slate-100">Android (Gboard)</div>
                <p className="mt-0.5">
                  Pengaturan → Bahasa → Tambah keyboard → pilih <strong>Japanese (Romaji / 12-keys)</strong>. Saat mengetik, tekan ikon <Globe className="inline w-3.5 h-3.5 mx-0.5 text-pine-600 align-text-bottom" aria-label="Bola dunia" /> di keyboard.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev p-3">
                <div className="font-extrabold text-sumi dark:text-slate-100">iPhone / iPad</div>
                <p className="mt-0.5">
                  Settings → General → Keyboard → Keyboards → Add New → <strong>Japanese (Romaji)</strong>. Ketik romaji seperti <code>ohayou</code> → otomatis jadi <span className="jp font-bold">おはよう</span>.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev p-3">
                <div className="font-extrabold text-sumi dark:text-slate-100">Windows 10 / 11</div>
                <p className="mt-0.5">
                  Settings → Time &amp; Language → Language → Add <strong>Japanese</strong>. Ganti bahasa cepat dengan <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-700 border text-[10px]">Win + Space</kbd>.
                </p>
              </div>
              <p className="text-[11px] text-slate-500">
                Tips: Di semua kuis ketik, kamu boleh mengetik <strong>hiragana saja</strong> (mis. <span className="jp">わたし</span> tanpa harus ubah ke kanji <span className="jp">私</span>). Kalau belum sempat pasang keyboard, pakai mode <strong>Pilihan</strong> atau <strong>Tutup</strong>.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}
