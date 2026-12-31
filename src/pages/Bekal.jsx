import { useSearchParams } from 'react-router-dom';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { KatakanaTab } from '../components/bekal/KatakanaTab.jsx';
import { KanjiTab } from '../components/bekal/KanjiTab.jsx';
import { NumbersTab } from '../components/bekal/NumbersTab.jsx';
import { ParticlesTab } from '../components/bekal/ParticlesTab.jsx';
import { VerbsTab } from '../components/bekal/VerbsTab.jsx';
import { AdjectivesTab } from '../components/bekal/AdjectivesTab.jsx';
import { SourcesTab } from '../components/bekal/SourcesTab.jsx';
import { DailyPhrasesTab } from '../components/bekal/DailyPhrasesTab.jsx';

const TABS = [
  { id: 'katakana', label: 'Katakana (4 Hari)' },
  { id: 'kanji', label: 'Kanji & Rambu (80)' },
  { id: 'angka', label: 'Angka, Waktu & Satuan' },
  { id: 'partikel', label: 'Partikel & Pola' },
  { id: 'katakerja', label: 'Kata Kerja て/た/ない' },
  { id: 'katasifat', label: 'Kata Sifat い/な' },
  { id: 'frasa', label: 'Frasa Harian & Hidup' },
  { id: 'sumber', label: 'Sumber Resmi' },
];

export function Bekal({ data, tts, onUpdateSettings, onSaveKatakanaBest }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'katakana';
  const showRomaji = Boolean(data.settings?.showRomaji);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-sumi dark:text-slate-50">
            Bekal &amp; Referensi Cepat JFT
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Katakana, 80 Kanji inti &amp; rambu, angka/satuan, partikel A2, 25 kata kerja, 20 kata sifat &amp; 34 frasa hidup di Jepang.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSearchParams({ tab: t.id })}
              className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                tab === t.id
                  ? 'bg-pine-600 text-white'
                  : 'bg-slate-100 dark:bg-paper-darkElev text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <SpeechSpeedBar
          compact
          rate={data.settings?.speechRate || 0.9}
          onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })}
          onTestSpeak={tts.speak}
          showRomaji={showRomaji}
          onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
        />
      </div>

      {tab === 'katakana' && (
        <KatakanaTab
          bestScore={data.katakanaBest?.score || 0}
          tts={tts}
          onSaveBest={onSaveKatakanaBest}
        />
      )}
      {tab === 'kanji' && <KanjiTab tts={tts} />}
      {tab === 'angka' && <NumbersTab tts={tts} />}
      {tab === 'partikel' && <ParticlesTab tts={tts} />}
      {tab === 'katakerja' && <VerbsTab tts={tts} />}
      {tab === 'katasifat' && <AdjectivesTab showRomaji={showRomaji} tts={tts} />}
      {tab === 'frasa' && <DailyPhrasesTab showRomaji={showRomaji} tts={tts} />}
      {tab === 'sumber' && <SourcesTab />}
    </div>
  );
}
