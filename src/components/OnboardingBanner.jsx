import { useState } from 'react';
import { CalendarDays, Gauge, Languages, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { getTodayKey, getStudyDateForDay } from '../lib/srs.js';
import { SCHEDULE_PRESETS, DEFAULT_STUDY_SCHEDULE } from '../lib/studySchedule.js';

export function OnboardingBanner({
  settings,
  completedCount = 0,
  nextDay = 1,
  onSave,
}) {
  const [startDate, setStartDate] = useState(settings?.startDate || getTodayKey());
  const [speechRate, setSpeechRate] = useState(settings?.speechRate || 0.85);
  const [showRomaji, setShowRomaji] = useState(Boolean(settings?.showRomaji));
  const [studySchedule, setStudySchedule] = useState(settings?.studySchedule || DEFAULT_STUDY_SCHEDULE);

  const finishDate = getStudyDateForDay(startDate, 65);

  const handleConfirm = () => {
    onSave?.({
      startDate,
      speechRate,
      showRomaji,
      studySchedule,
      onboardingDone: true,
    });
  };

  return (
    <section
      aria-label="Atur awal belajar"
      className="rounded-2xl bg-pine-50 dark:bg-pine-950/45 border-2 border-pine-300 dark:border-pine-700 p-5 sm:p-6 space-y-4 shadow-soft"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pine-600 text-white text-[11px] font-bold">
            Baru pertama kali / atur jadwalmu
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-pine-950 dark:text-pine-50">
            Atur Tanggal Mulai &amp; Kenyamanan Belajar
          </h2>
          <p className="text-xs sm:text-sm text-pine-900/80 dark:text-pine-200/80 max-w-2xl">
            Atur sekali agar kalender 13 pekan menyesuaikan jadwalmu (Sabtu &amp; Minggu libur otomatis, <em>streak</em> tidak putus).
          </p>
        </div>

        {completedCount > 0 && (
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-700 text-xs font-bold text-emerald-900 dark:text-emerald-200">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              Progresmu aman ({completedCount}/65 hari selesai) — tidak akan dihapus!
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {/* 1. Tanggal Mulai */}
        <div className="rounded-xl bg-white dark:bg-paper-darkCard border border-pine-200/80 dark:border-pine-800 p-3.5 space-y-2">
          <label
            htmlFor="onboarding-start-date"
            className="flex items-center gap-1.5 text-xs font-extrabold text-sumi dark:text-slate-100"
          >
            <CalendarDays className="w-4 h-4 text-pine-600" />
            1. Kapan mulai belajar?
          </label>
          <input
            id="onboarding-start-date"
            name="onboarding-start-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev text-sm font-bold"
          />
          {finishDate && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Estimasi selesai Hari 65: <strong>{finishDate.fullLabel}</strong>
            </p>
          )}
        </div>

        {/* 2. Kecepatan Suara */}
        <div className="rounded-xl bg-white dark:bg-paper-darkCard border border-pine-200/80 dark:border-pine-800 p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-sumi dark:text-slate-100">
            <Gauge className="w-4 h-4 text-pine-600" />
            2. Kecepatan suara Jepang
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { r: 0.5, label: '0.5× Sangat pelan' },
              { r: 0.65, label: '0.65× Pelan' },
              { r: 0.85, label: '0.85× Santai' },
              { r: 1.0, label: '1.0× Normal' },
            ].map((p) => (
              <button
                key={p.r}
                type="button"
                onClick={() => setSpeechRate(p.r)}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-colors ${
                  Math.abs(speechRate - p.r) < 0.04
                    ? 'bg-pine-600 text-white border-pine-600'
                    : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Bantuan Romaji */}
        <div className="rounded-xl bg-white dark:bg-paper-darkCard border border-pine-200/80 dark:border-pine-800 p-3.5 space-y-2 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-sumi dark:text-slate-100">
              <Languages className="w-4 h-4 text-pine-600" />
              3. Bantuan Romaji sementara
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Nyalakan jika masih terbata membaca hiragana/katakana. Bisa dimatikan kapan saja.
            </p>
          </div>
          <label className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev cursor-pointer">
            <span className="text-xs font-bold">Tampilkan Romaji</span>
            <input
              id="onboarding-romaji"
              name="onboarding-romaji"
              type="checkbox"
              checked={showRomaji}
              onChange={(e) => setShowRomaji(e.target.checked)}
              className="w-4 h-4 accent-pine-600"
            />
          </label>
        </div>
      </div>

      {/* Preset Jam Belajar */}
      <div className="rounded-xl bg-white dark:bg-paper-darkCard border border-pine-200/80 dark:border-pine-800 p-3.5 space-y-2">
        <div className="text-xs font-extrabold text-sumi dark:text-slate-100">
          4. Jam belajar harian (bisa disesuaikan di Pengaturan kapan saja)
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5">
          {SCHEDULE_PRESETS.map((p) => {
            const active = studySchedule.s1Start === p.s1Start && studySchedule.s2Start === p.s2Start;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setStudySchedule((prev) => ({ ...prev, s1Start: p.s1Start, s1Minutes: p.s1Minutes, s2Start: p.s2Start, s2Minutes: p.s2Minutes }))}
                className={`px-2.5 py-2 rounded-lg border text-left text-[11px] font-bold transition-colors ${
                  active ? 'bg-pine-600 text-white border-pine-600' : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pine-800 dark:text-pine-200">
          <CheckCircle2 className="w-4 h-4 text-pine-600" />
          {completedCount > 0
            ? `Lanjut mulus dari Hari ${nextDay} tanpa menghapus progres lama.`
            : 'Siap mulai dari Hari 1 (bisa diubah kapan saja di Pengaturan).'}
        </span>
        <button
          type="button"
          onClick={handleConfirm}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-sm font-bold shadow-sm"
        >
          <span>{completedCount > 0 ? `Simpan & Lanjut Hari ${nextDay}` : 'Simpan & Mulai Belajar'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
