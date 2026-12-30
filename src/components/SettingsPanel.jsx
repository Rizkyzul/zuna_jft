import { Volume2, X } from 'lucide-react';
import { StudyScheduleEditor } from './StudyScheduleEditor.jsx';

export function SettingsPanel({ open, settings, onUpdate, onClose, onTestSpeak }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 glass-fuji animate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-sm h-full flex flex-col bg-white dark:bg-[#11182D] border-l border-slate-200 dark:border-[#27345A] shadow-2xl overflow-y-auto animate-drawer-in">
        <div className="h-1.5 bg-gradient-to-r from-[#8f1f18] via-[#d93e32] to-[#f48f58] shrink-0" />
        <div className="p-5 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="hanko-seal w-8 h-8 rounded-lg text-sm font-bold inline-flex items-center justify-center">
              設
            </span>
            <h2 id="settings-title" className="text-base font-extrabold text-sumi dark:text-slate-50">
              Pengaturan Meja Fuji
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] h-10 w-10 inline-flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            aria-label="Tutup pengaturan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tema */}
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Tampilan Tema
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'light', label: 'Terang' },
              { id: 'dark', label: 'Gelap' },
              { id: 'system', label: 'Sistem' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onUpdate({ theme: t.id })}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors ${
                  settings.theme === t.id
                    ? 'bg-pine-600 text-white border-pine-600'
                    : 'bg-slate-50 dark:bg-paper-darkElev text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Kecepatan Audio Jepang */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Kecepatan Suara Jepang (TTS)
            </span>
            <span className="text-xs font-extrabold text-pine-700 dark:text-pine-300">
              {(settings.speechRate || 0.9).toFixed(2)}×
            </span>
          </div>
          <input
            id="settings-speech-rate"
            name="settings-speech-rate"
            type="range"
            min="0.45"
            max="1.2"
            step="0.05"
            value={settings.speechRate || 0.9}
            onChange={(e) => onUpdate({ speechRate: Number(e.target.value) })}
            className="w-full accent-pine-600"
          />
          <div className="flex flex-wrap gap-1.5">
            {[
              { r: 0.5, label: '0.5× Sangat Pelan' },
              { r: 0.65, label: '0.65× Pelan' },
              { r: 0.85, label: '0.85× Santai' },
              { r: 1.0, label: '1.0× Normal' },
            ].map((p) => (
              <button
                key={p.r}
                type="button"
                onClick={() => onUpdate({ speechRate: p.r })}
                className={`px-2 py-1 rounded-lg text-[10.5px] font-bold border ${
                  Math.abs((settings.speechRate || 0.9) - p.r) < 0.04
                    ? 'bg-pine-600 text-white border-pine-600'
                    : 'bg-slate-50 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onTestSpeak?.('おはようございます。よろしくおねがいします。')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-pine-700 dark:text-pine-300 hover:underline"
          >
            <Volume2 className="w-3.5 h-3.5" />
            Tes Pelafalan Jepang
          </button>
        </div>

        {/* Tanggal Mulai Belajar */}
        <div className="space-y-1.5">
          <label
            htmlFor="settings-start-date"
            className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
          >
            Tanggal Mulai Belajar
          </label>
          <input
            id="settings-start-date"
            name="settings-start-date"
            type="date"
            value={settings.startDate || ''}
            onChange={(e) => onUpdate({ startDate: e.target.value, onboardingDone: true })}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev text-sm font-bold"
          />
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Mengubah tanggal mulai hanya menyesuaikan label kalender — <strong>progresmu tidak dihapus</strong>.
          </p>
        </div>

        {/* Jam Belajar Harian */}
        <StudyScheduleEditor
          schedule={settings.studySchedule}
          onChange={(studySchedule) => onUpdate({ studySchedule })}
        />

        {/* Toggle Furigana / Bacaan, Romaji & Efek Suara */}
        <div className="space-y-2.5 pt-1">
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-paper-darkElev cursor-pointer">
            <span>
              <span className="block text-sm font-bold text-sumi dark:text-slate-100">
                Tampilkan Bacaan Kana
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Tampilkan hiragana di samping kanji secara bawaan
              </span>
            </span>
            <input
              id="settings-show-reading"
              name="settings-show-reading"
              type="checkbox"
              checked={settings.showReading !== false}
              onChange={(e) => onUpdate({ showReading: e.target.checked })}
              className="w-5 h-5 accent-pine-600"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-paper-darkElev cursor-pointer">
            <span>
              <span className="block text-sm font-bold text-sumi dark:text-slate-100">
                Tampilkan Romaji Sementara
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Bantuan baca latin untuk pemula (matikan bila sudah lancar)
              </span>
            </span>
            <input
              id="settings-show-romaji"
              name="settings-show-romaji"
              type="checkbox"
              checked={Boolean(settings.showRomaji)}
              onChange={(e) => onUpdate({ showRomaji: e.target.checked })}
              className="w-5 h-5 accent-pine-600"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-paper-darkElev cursor-pointer">
            <span>
              <span className="block text-sm font-bold text-sumi dark:text-slate-100">
                Efek Suara Benar / Salah
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Bunyi halus saat menjawab kuis &amp; tes singkat
              </span>
            </span>
            <input
              id="settings-sound-enabled"
              name="settings-sound-enabled"
              type="checkbox"
              checked={settings.soundEnabled !== false}
              onChange={(e) => onUpdate({ soundEnabled: e.target.checked })}
              className="w-5 h-5 accent-pine-600"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-[#C9352B] hover:bg-[#dc3f34] text-white font-bold text-sm transition-colors"
        >
          Simpan &amp; Tutup
        </button>
        </div>
      </div>
    </div>
  );
}
