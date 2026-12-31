import { useState } from 'react';
import { ShieldAlert, Wallet, Home, PhoneCall, Eye, EyeOff, Volume2 } from 'lucide-react';
import { LIFE_SURVIVAL_GUIDES, PAYSLIP_TERMS, SAFETY_SIGNS } from '../../data/ssw/workGuide.js';

const SIGN_COLOR = {
  rose: 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/35 text-rose-700 dark:text-rose-300',
  amber: 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/35 text-amber-800 dark:text-amber-300',
  emerald: 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300',
  sky: 'border-sky-300 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/35 text-sky-800 dark:text-sky-300',
};

const SLIP_BADGE = {
  Pendapatan: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  'Total Kotor': 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  Potongan: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  Diterima: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
};

export function SswWorkGuideTab({ tts }) {
  const [sub, setSub] = useState('signs'); // signs | payslip | life
  const [hideSigns, setHideSigns] = useState(false);
  const [revealedSigns, setRevealedSigns] = useState({});

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'signs', label: '12 Rambu K3 Lapangan', icon: ShieldAlert },
          { id: 'payslip', label: 'Cara Baca Slip Gaji & Pajak', icon: Wallet },
          { id: 'life', label: 'Aturan Zairyu, Sampah, Asrama & 110/119', icon: Home },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setSub(id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              sub === id
                ? 'bg-[#C9352B] text-white border-[#C9352B]'
                : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Icon className="w-3.5 h-3.5" /> {label}
          </button>
        ))}
      </div>

      {sub === 'signs' && (
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-sumi dark:text-slate-50">
                12 Rambu Keselamatan Kerja (K3) Wajib Hafal di Jepang
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sering terpasang di pabrik, proyek, gudang, dan dapur — juga sering keluar di ujian SSW!
              </p>
            </div>
            <button
              type="button"
              onClick={() => { setHideSigns((h) => !h); setRevealedSigns({}); }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-slate-50 dark:bg-paper-darkElev"
            >
              {hideSigns ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideSigns ? 'Tampilkan Arti Rambu' : 'Tutup Arti (Uji Hafalan)'}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_SIGNS.map((s) => {
              const masked = hideSigns && !revealedSigns[s.kanji];
              return (
                <div
                  key={s.kanji}
                  onClick={() => { if (hideSigns) setRevealedSigns((p) => ({ ...p, [s.kanji]: !p[s.kanji] })); }}
                  className={`rounded-xl border p-4 space-y-2 ${SIGN_COLOR[s.color] || SIGN_COLOR.amber} ${hideSigns ? 'cursor-pointer' : ''}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="jp text-2xl font-extrabold tracking-wide">{s.kanji}</div>
                      <div className="jp text-xs font-bold opacity-85">{s.reading}</div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); tts.speak(s.kanji); }}
                      className="h-8 w-8 rounded-lg bg-white/75 dark:bg-black/30 inline-flex items-center justify-center shrink-0"
                      aria-label={`Putar ${s.kanji}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-sm font-extrabold text-sumi dark:text-white">
                    {masked ? 'Ketuk kartu untuk melihat arti…' : s.arti}
                  </div>
                  {!masked && <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{s.desc}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {sub === 'payslip' && (
        <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-sumi dark:text-slate-50">
              Cara Membaca Slip Gaji Jepang (給与明細 / Kyuuyo Meisai)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pahami komponen pendapatan lembur dan potongan resmi pemerintah agar tidak salah paham saat menerima gaji bulanan.
            </p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {PAYSLIP_TERMS.map((item) => (
              <div key={item.jp} className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${SLIP_BADGE[item.group] || SLIP_BADGE.Pendapatan}`}>
                    {item.group}
                  </span>
                  <button type="button" onClick={() => tts.speak(item.jp.replace(/\s*\(.*/, ''))} className="text-pine-700 dark:text-pine-300" aria-label={`Putar ${item.jp}`}>
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="jp text-base font-extrabold text-sumi dark:text-slate-50">{item.jp}</div>
                <div className="jp text-[11px] font-semibold text-pine-700 dark:text-pine-300">{item.reading}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.arti}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {sub === 'life' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-rose-600 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-soft">
            <div className="flex items-center gap-3">
              <PhoneCall className="w-6 h-6 shrink-0" />
              <div>
                <div className="text-sm sm:text-base font-extrabold">Nomor Darurat Wajib di Jepang</div>
                <div className="text-xs text-rose-100">Hati-hati berbeda dengan Indonesia! Gratis tanpa pulsa dari semua telepon.</div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="px-3.5 py-2 rounded-xl bg-white text-rose-700 font-extrabold text-xs">Polisi: 110</div>
              <div className="px-3.5 py-2 rounded-xl bg-navy-900 text-white font-extrabold text-xs">Ambulans / Damkar: 119</div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {LIFE_SURVIVAL_GUIDES.map((g) => (
              <section key={g.id} className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-2.5">
                <h3 className="text-sm sm:text-base font-extrabold text-sumi dark:text-slate-50">{g.title}</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {g.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-pine-100 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300 font-extrabold text-[10.5px] inline-flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span className="jp">{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
