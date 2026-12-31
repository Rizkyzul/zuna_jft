import { useEffect, useState } from 'react';
import { Coffee, Copy, Check, Download, Heart, Sparkles, X, ZoomIn, Croissant, ArrowRight } from 'lucide-react';

function MatchaChawanIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M5 10h14v3.5a6.5 6.5 0 0 1-13 0V10z" fill="#10B981" fillOpacity="0.22" stroke="#059669" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.2 10.5c1.5-.9 3-.9 4.8 0s3.3.9 4.8 0" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M9 6.5c0-1.3 1.2-1.8 1-3M14.5 6.5c0-1.3 1.2-1.8 1-3" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.5 20.5h7" stroke="#059669" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function SakuraGratitudeEmblem() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto drop-shadow-sm animate-float-cheer" aria-hidden="true">
      <defs>
        <linearGradient id="sakuraGradJft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#sakuraGradJft)" fillOpacity="0.16" stroke="#10B981" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M23 36h30v12c0 8.5-6.5 14-15 14S23 56.5 23 48V36z" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" />
      <path d="M53 39h4.5a4.5 4.5 0 0 1 0 9H53" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M26 39.5c4-2 8.5-2 12 0s8 2 12 0" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 28c0-3 3-4.5 2-7.5M40 26c0-3 3-4.5 2-7.5M49 28c0-3 3-4.5 2-7.5" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M60 22c3.2-2.2 6.8 0 6.2 3.8-.5 3.2-4.2 5.4-6.2 6.5-2-1.1-5.7-3.3-6.2-6.5-.6-3.8 3-6 6.2-3.8z" fill="#F43F5E" />
    </svg>
  );
}

const COFFEE_TIERS = [
  {
    id: 'espresso',
    Icon: Coffee,
    iconBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    name: 'Kopi Tubruk',
    amount: 'Rp 5.000',
    note: 'Satu teguk semangat buat perbaiki bug & update soal latihan baru!',
  },
  {
    id: 'matcha',
    Icon: MatchaChawanIcon,
    iconBg: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    name: 'Matcha Latte',
    amount: 'Rp 15.000',
    badge: 'Favorit',
    note: 'Teman setia developer menyusun kosakata, kanji, dan materi SSW siap kerja!',
  },
  {
    id: 'set',
    Icon: Croissant,
    iconBg: 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300',
    name: 'Kopi + Melonpan',
    amount: 'Rp 30.000',
    note: 'Bikin energi full untuk bangun fitur latihan & audio baru untuk semua pejuang Jepang!',
  },
  {
    id: 'free',
    Icon: Heart,
    iconBg: 'bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300',
    name: 'Seikhlasnya',
    amount: 'Bebas',
    note: 'Nominal bebas sesuai keikhlasan di aplikasi e-wallet / m-banking kamu. Arigatou!',
  },
];

const WALLETS = ['GoPay', 'OVO', 'DANA', 'ShopeePay', 'BCA / Mandiri / BRI / BNI'];

function CoffeeCupArtwork() {
  return (
    <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0 drop-shadow-sm animate-float-cheer" aria-hidden="true">
      <defs>
        <linearGradient id="zunaCoffeeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#C9352B" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#zunaCoffeeGrad)" fillOpacity="0.18" />
      <path d="M23 19c0-3 3-4 2-7m8 7c0-3 3-4 2-7m8 7c0-3 3-4 2-7" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M17 25h25v14a11 11 0 0 1-11 11h-3a11 11 0 0 1-11-11V25z" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.2" />
      <path d="M42 28h4.5a4.5 4.5 0 0 1 0 9H42" fill="none" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M19.5 29h20v4h-20z" fill="#92400E" />
      <ellipse cx="30" cy="52" rx="16" ry="2.6" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
      <circle cx="49" cy="18" r="3.5" fill="#F43F5E" />
    </svg>
  );
}

export function CoffeeSupportBanner({ appName = 'Ekosistem Belajar Zuna', onOpen }) {
  return (
    <div className="mx-auto max-w-4xl mb-4">
      <div className="relative overflow-hidden rounded-2xl border border-amber-300/70 dark:border-amber-700/50 bg-gradient-to-r from-amber-50 via-orange-50/90 to-rose-50 dark:from-[#1B1726] dark:via-[#22192A] dark:to-[#241621] p-4 sm:px-5 sm:py-4 shadow-soft text-left">
        <div className="flex flex-wrap items-center justify-between gap-3.5">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <CoffeeCupArtwork />
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="hanko-seal px-1.5 py-0.5 rounded text-[9.5px] font-bold">感謝</span>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  100% Gratis &amp; Tanpa Iklan
                </span>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                Suka belajar di {appName}? Traktir kopi developer
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Dukunganmu via <strong>QRIS ZUNA DEV</strong> membantu server, pembaruan kosakata, &amp; fitur baru terus berjalan.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="w-full sm:w-auto min-h-[44px] shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-[#C9352B] hover:brightness-110 text-white text-xs sm:text-sm font-extrabold shadow-md active:scale-95 transition-all"
          >
            <Coffee className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Traktir Kopi (QRIS)</span>
            <Heart className="w-3.5 h-3.5 fill-current text-rose-100 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CoffeeDonationModal({ open, onClose, appName = 'zuna Learn Japan' }) {
  const [tierId, setTierId] = useState('matcha');
  const [copied, setCopied] = useState(false);
  const [thanked, setThanked] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false);
        else onClose?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, zoomed, onClose]);

  useEffect(() => {
    if (!open) {
      setThanked(false);
      setZoomed(false);
    }
  }, [open]);

  if (!open) return null;

  const activeTier = COFFEE_TIERS.find((t) => t.id === tierId) || COFFEE_TIERS[1];
  const ActiveIcon = activeTier.Icon;

  const handleCopyNmid = async () => {
    try {
      await navigator.clipboard.writeText('ID1026569857737');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="zuna-coffee-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto thin-scroll rounded-3xl bg-white dark:bg-[#11182D] border border-slate-200 dark:border-[#27345A] shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warm Japanese Cafe Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#231426] via-[#411E33] to-[#C9352B] text-white p-5 sm:p-6">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
            aria-label="Tutup jendela donasi QRIS"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 pr-10">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <Coffee className="w-6 h-6 text-amber-200" aria-hidden="true" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                <Sparkles className="w-3.5 h-3.5" /> ごちそうさま！ • Traktir Kopi Developer
              </div>
              <h2 id="zuna-coffee-modal-title" className="text-lg sm:text-xl font-extrabold leading-tight mt-0.5">
                Dukung Pengembangan {appName}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {thanked ? (
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-800 p-6 text-center space-y-3 animate-fade-up">
              <SakuraGratitudeEmblem />
              <div className="jp text-lg sm:text-xl font-extrabold text-emerald-900 dark:text-emerald-200">
                本当にありがとうございます！
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white inline-flex items-center justify-center gap-1.5 flex-wrap">
                <span>Terima Kasih Banyak atas Dukungan</span>
                <ActiveIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-300 shrink-0" />
                <span>{activeTier.name}-nya!</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Semoga perjalanan belajarmu selalu lancar, cepat hafal, dan sukses meraih target lulus ujian hingga bekerja/berkarya di Jepang!
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setThanked(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 text-xs font-bold text-emerald-800 dark:text-emerald-200"
                >
                  Lihat QRIS Lagi
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                >
                  <span>Lanjut Belajar!</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  1. Pilih Mood Traktiran (Nominal Bebas Saat Scan)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {COFFEE_TIERS.map((t) => {
                    const active = t.id === tierId;
                    const TierIcon = t.Icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTierId(t.id)}
                        className={`relative rounded-xl border p-2.5 text-left transition-all ${
                          active
                            ? 'border-[#C9352B] bg-rose-50/80 dark:bg-rose-950/35 ring-2 ring-[#C9352B]/25'
                            : 'border-slate-200 dark:border-[#27345A] bg-slate-50/70 dark:bg-[#192340] hover:border-amber-400'
                        }`}
                      >
                        {t.badge && (
                          <span className="absolute -top-2 right-1.5 px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[9px] font-extrabold shadow-sm">
                            {t.badge}
                          </span>
                        )}
                        <span className={`w-8 h-8 rounded-lg inline-flex items-center justify-center ${t.iconBg}`}>
                          <TierIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="text-xs font-extrabold text-slate-900 dark:text-white mt-1.5 leading-tight">
                          {t.name}
                        </div>
                        <div className="text-[11px] font-bold text-[#C9352B] dark:text-amber-300 mt-0.5">
                          {t.amount}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 rounded-xl px-3 py-2 flex items-center gap-2">
                  <ActiveIcon className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>{activeTier.name}:</strong> {activeTier.note}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/80 dark:from-[#192340] dark:to-[#0F162A] border border-slate-200 dark:border-[#27345A] p-4 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="group relative bg-white p-2.5 rounded-2xl shadow-md border border-slate-200 overflow-hidden transition-transform hover:scale-[1.01]"
                  title="Ketuk untuk perbesar QRIS"
                  aria-label="Perbesar gambar QRIS ZUNA DEV"
                >
                  <img
                    src="/qris-zuna-dev.jpg"
                    alt="QRIS ZUNA DEV — NMID ID1026569857737"
                    className={`${zoomed ? 'max-w-[340px]' : 'max-w-[235px] sm:max-w-[255px]'} w-full h-auto rounded-xl object-contain transition-all duration-300`}
                  />
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-bold text-slate-500">
                    <ZoomIn className="w-3 h-3" /> {zoomed ? 'Perkecil QR' : 'Ketuk untuk perbesar QR'}
                  </span>
                </button>

                <div className="w-full rounded-xl bg-white dark:bg-[#11182D] border border-slate-200/80 dark:border-[#27345A] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-extrabold text-slate-900 dark:text-white">ZUNA DEV (A01)</div>
                    <div className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-300">
                      NMID: ID1026569857737
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyNmid}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#192340] text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'NMID Tersalin!' : 'Salin NMID'}
                  </button>
                </div>

                <div className="flex flex-wrap justify-center gap-1.5">
                  {WALLETS.map((w) => (
                    <span
                      key={w}
                      className="px-2 py-0.5 rounded-full bg-white dark:bg-[#11182D] border border-slate-200 dark:border-[#27345A] text-[10px] font-bold text-slate-600 dark:text-slate-300"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <a
                  href="/qris-zuna-dev.jpg"
                  download="QRIS-ZUNA-DEV.jpg"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#27345A] bg-slate-50 dark:bg-[#192340] hover:border-amber-500 text-xs font-extrabold text-slate-800 dark:text-slate-100 transition-colors"
                >
                  <Download className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Simpan Gambar QRIS</span>
                </a>
                <button
                  type="button"
                  onClick={() => setThanked(true)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-[#C9352B] hover:brightness-110 text-white text-xs font-extrabold shadow-md"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Sudah Scan / Kirim Doa</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
