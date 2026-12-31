import { useMemo, useState } from 'react';
import { UserCheck, Volume2, Eye, EyeOff, Lightbulb } from 'lucide-react';
import { buildJikoshoukai, INTERVIEW_QUESTIONS } from '../../data/ssw/interviewData.js';
import { SpeakAndCheck } from '../SpeakAndCheck.jsx';
import { kanaToRomaji } from '../../lib/romaji.js';

export function SswInterviewTab({ activeSector, showRomaji, speechRate, soundEnabled, tts, onRecordVoice }) {
  const [name, setName] = useState('リズキ');
  const [city, setCity] = useState('インドネシアのバンドン');
  const [age, setAge] = useState('23');
  const [exp, setExp] = useState('工場で二年働いた');
  const [activeQ, setActiveQ] = useState(0);
  const [hideAnswer, setHideAnswer] = useState(false);

  const intro = useMemo(
    () => buildJikoshoukai({ name, city, age, sector: activeSector, exp }),
    [name, city, age, activeSector, exp]
  );

  const q = INTERVIEW_QUESTIONS[activeQ] || INTERVIEW_QUESTIONS[0];

  return (
    <div className="space-y-6">
      {/* Jikoshoukai 1 Menit Builder */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-sumi dark:text-slate-50 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#C9352B]" /> Generator Perkenalan Diri 1 Menit (自己紹介)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sesuaikan datamu di bawah — teks otomatis mengikuti bidang aktif: <strong>{activeSector?.name} ({activeSector?.jp})</strong>.
            </p>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => tts.speak(intro.jp)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-pine-600 text-white text-xs font-bold"
            >
              <Volume2 className="w-3.5 h-3.5" /> Dengar
            </button>
            <button
              type="button"
              onClick={() => tts.speak(intro.jp, 0.55)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-paper-darkElev text-xs font-bold"
            >
              Pelan 0.55×
            </button>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <label htmlFor="ssw-intro-name" className="space-y-1 text-xs font-bold">
            <span className="text-slate-500">Nama (Katakana)</span>
            <input
              id="ssw-intro-name"
              name="ssw-intro-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="jp w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-sm"
            />
          </label>
          <label htmlFor="ssw-intro-city" className="space-y-1 text-xs font-bold">
            <span className="text-slate-500">Asal Daerah</span>
            <input
              id="ssw-intro-city"
              name="ssw-intro-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="jp w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-sm"
            />
          </label>
          <label htmlFor="ssw-intro-age" className="space-y-1 text-xs font-bold">
            <span className="text-slate-500">Usia (Tahun)</span>
            <input
              id="ssw-intro-age"
              name="ssw-intro-age"
              type="number"
              min={18}
              max={60}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-sm"
            />
          </label>
          <label htmlFor="ssw-intro-exp" className="space-y-1 text-xs font-bold">
            <span className="text-slate-500">Pengalaman Kerja</span>
            <input
              id="ssw-intro-exp"
              name="ssw-intro-exp"
              type="text"
              value={exp}
              onChange={(e) => setExp(e.target.value)}
              className="jp w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-sm"
            />
          </label>
        </div>

        <div className="rounded-xl bg-navy-900 text-white p-4 space-y-2.5">
          <div className="jp text-base sm:text-lg font-extrabold leading-relaxed">{intro.jp}</div>
          <div className="jp text-xs text-pine-200 leading-relaxed">{intro.reading}</div>
          {showRomaji && (
            <div className="text-xs italic text-amber-200 leading-relaxed">{kanaToRomaji(intro.reading)}</div>
          )}
          <div className="text-xs text-slate-300 border-t border-white/15 pt-2">{intro.meaning}</div>
          <SpeakAndCheck
            targetJp={intro.jp}
            targetReading={intro.reading}
            speechRate={speechRate}
            soundEnabled={soundEnabled}
            onSpeak={tts.speak}
            onSuccess={onRecordVoice}
          />
        </div>
      </section>

      {/* 10 Pertanyaan Wawancara Tersering */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-sumi dark:text-slate-50">
            10 Pertanyaan Wawancara SSW Tersering (面接 / Mensetsu)
          </h2>
          <button
            type="button"
            onClick={() => setHideAnswer((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-paper-darkCard"
          >
            {hideAnswer ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideAnswer ? 'Tampilkan Contoh Jawaban' : 'Tutup Jawaban (Latih Spontan)'}
          </button>
        </div>

        <div className="rounded-2xl bg-navy-900 text-white p-5 space-y-4 shadow-soft-dark">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#C9352B] text-white text-[11px] font-extrabold">
              {q.tag} • Pertanyaan {activeQ + 1}/{INTERVIEW_QUESTIONS.length}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => tts.speak(q.qJp)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold"
              >
                <Volume2 className="w-3.5 h-3.5" /> Dengar Pewawancara
              </button>
              <button
                type="button"
                onClick={() => tts.speak(q.qJp, 0.55)}
                className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold"
              >
                0.55×
              </button>
            </div>
          </div>

          <div>
            <div className="jp text-lg sm:text-xl font-extrabold">{q.qJp}</div>
            <div className="jp text-xs text-pine-200 mt-0.5">{q.qReading}</div>
            <div className="text-sm text-amber-200 font-semibold mt-1">&ldquo;{q.qId}&rdquo;</div>
          </div>

          <div className="rounded-xl bg-amber-500/15 border border-amber-400/30 p-3 flex items-start gap-2 text-xs text-amber-100">
            <Lightbulb className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span><strong>Tips HR Jepang:</strong> {q.tip}</span>
          </div>

          {!hideAnswer && (
            <div className="rounded-xl bg-white/10 p-4 space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-pine-300">Contoh Jawaban Siap Pakai</div>
              <div className="jp text-base font-extrabold leading-relaxed">{q.aJp}</div>
              <div className="jp text-xs text-pine-200">{q.aReading}</div>
              {showRomaji && <div className="text-xs italic text-amber-200">{kanaToRomaji(q.aReading)}</div>}
              <div className="text-xs text-slate-200 pt-1">{q.aId}</div>
              <SpeakAndCheck
                targetJp={q.aJp}
                targetReading={q.aReading}
                speechRate={speechRate}
                soundEnabled={soundEnabled}
                onSpeak={tts.speak}
                onSuccess={onRecordVoice}
              />
            </div>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {INTERVIEW_QUESTIONS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveQ(idx)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                activeQ === idx
                  ? 'bg-pine-50 dark:bg-pine-950/40 border-pine-500'
                  : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-800 hover:border-pine-400'
              }`}
            >
              <div className="text-[10.5px] font-extrabold text-[#C9352B] dark:text-[#EF5A4E] uppercase">{item.tag}</div>
              <div className="jp text-sm font-bold text-sumi dark:text-slate-100 mt-0.5">{item.qJp}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.qId}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
