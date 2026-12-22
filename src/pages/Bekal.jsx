import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Volume2, ExternalLink, Shuffle, Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import {
  KATAKANA_4DAYS,
  KATAKANA_TIPS,
  NUMBERS_DATA,
  NUMBER_QUIZ,
  PARTICLES_DATA,
  PARTICLE_QUIZ,
  PRE_SIMULATION_PATTERNS,
  VERB_RULES,
  VERB_TABLE,
  VERB_HOMOPHONE_NOTE,
  ADJECTIVE_RULES,
  ADJECTIVE_TABLE,
  ADJECTIVE_QUIZ,
} from '../data/bekal.js';
import { OFFICIAL_RESOURCES } from '../data/curriculum.js';
import { checkSpeechOrTypedAnswer } from '../lib/srs.js';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { JapaneseKeyboardHelp } from '../components/JapaneseKeyboardHelp.jsx';
import { kanaToRomaji } from '../lib/romaji.js';

const ALL_KATA_PAIRS = KATAKANA_4DAYS.flatMap((g) => g.pairs);

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function Bekal({ data, tts, onUpdateSettings, onSaveKatakanaBest }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'katakana';

  const [hideHira, setHideHira] = useState(false);
  const [drillOpen, setDrillOpen] = useState(false);
  const [drillDeck, setDrillDeck] = useState([]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillScore, setDrillScore] = useState(0);
  const [drillReveal, setDrillReveal] = useState(false);

  // Number & Time interactive quiz
  const [numQuizOpen, setNumQuizOpen] = useState(false);
  const [numIdx, setNumIdx] = useState(0);
  const [numPicked, setNumPicked] = useState(null);
  const [numScore, setNumScore] = useState(0);

  // Particle interactive quiz
  const [partQuizOpen, setPartQuizOpen] = useState(false);
  const [partIdx, setPartIdx] = useState(0);
  const [partPicked, setPartPicked] = useState(null);
  const [partScore, setPartScore] = useState(0);

  // Adjective interactive quiz
  const [adjQuizOpen, setAdjQuizOpen] = useState(false);
  const [adjIdx, setAdjIdx] = useState(0);
  const [adjPicked, setAdjPicked] = useState(null);
  const [adjScore, setAdjScore] = useState(0);
  const [hideAdjCols, setHideAdjCols] = useState({ neg: false, past: false, te: false });
  const showRomaji = Boolean(data.settings?.showRomaji);

  // Verb table hide columns
  const [hideVerbCols, setHideVerbCols] = useState({ te: false, ta: false, nai: false });
  const [verbQuizMode, setVerbQuizMode] = useState(false);
  const [verbIdx, setVerbIdx] = useState(0);
  const [verbInput, setVerbInput] = useState({ te: '', ta: '', nai: '' });
  const [verbResult, setVerbResult] = useState(null);

  const setTab = (next) => {
    setSearchParams({ tab: next });
  };

  const startKataDrill = () => {
    setDrillDeck(shuffle(ALL_KATA_PAIRS));
    setDrillIdx(0);
    setDrillScore(0);
    setDrillReveal(false);
    setDrillOpen(true);
  };

  const answerKataDrill = (ok) => {
    const nextScore = ok ? drillScore + 1 : drillScore;
    if (drillIdx + 1 >= drillDeck.length) {
      onSaveKatakanaBest(nextScore, drillDeck.length);
      setDrillScore(nextScore);
      setDrillIdx(drillDeck.length);
    } else {
      setDrillScore(nextScore);
      setDrillIdx((i) => i + 1);
      setDrillReveal(false);
    }
  };

  const activeVerb = VERB_TABLE[verbIdx % VERB_TABLE.length];

  const checkVerbQuiz = () => {
    const okTe = checkSpeechOrTypedAnswer(verbInput.te, [activeVerb.te]);
    const okTa = checkSpeechOrTypedAnswer(verbInput.ta, [activeVerb.ta]);
    const okNai = checkSpeechOrTypedAnswer(verbInput.nai, [activeVerb.nai]);
    setVerbResult({ te: okTe, ta: okTa, nai: okNai });
  };

  const tabs = useMemo(
    () => [
      { id: 'katakana', label: 'Katakana (4 Hari)' },
      { id: 'angka', label: 'Angka & Waktu' },
      { id: 'partikel', label: 'Partikel & Pola' },
      { id: 'katakerja', label: 'Kata Kerja て/た/ない' },
      { id: 'katasifat', label: 'Kata Sifat い/な' },
      { id: 'sumber', label: 'Sumber Resmi' },
    ],
    []
  );

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-sumi dark:text-slate-50">
            Bekal &amp; Referensi Cepat JFT
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Semua halaman bekal dari PDF rencana belajarmu — dibuat interaktif dengan audio &amp; kuis acak.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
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

      {/* ==================== TAB KATAKANA ==================== */}
      {tab === 'katakana' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold">Katakana dalam Empat Hari (Sen–Kam)</h2>
                <p className="text-xs text-slate-500">
                  Rekor terbaikmu: <strong>{data.katakanaBest?.score || 0}/46</strong> (Target Kamis malam ≥ 42/46).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://zuna-hirakata.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  zuna HiraKata
                </a>
                <button
                  type="button"
                  onClick={() => setHideHira((h) => !h)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
                >
                  {hideHira ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {hideHira ? 'Tampilkan Hiragana' : 'Tutup Hiragana'}
                </button>
                <button
                  type="button"
                  onClick={startKataDrill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amberwarm-600 hover:bg-amberwarm-700 text-white text-xs font-bold"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Drill Acak 46 Kartu
                </button>
              </div>
            </div>

            {drillOpen && (
              <div className="rounded-2xl bg-navy-900 text-white p-6 text-center space-y-4">
                {drillIdx < drillDeck.length ? (
                  <>
                    <div className="text-xs font-bold text-pine-300">
                      Kartu {drillIdx + 1} / {drillDeck.length} • Skor: {drillScore}
                    </div>
                    <div className="jp text-7xl font-extrabold">{drillDeck[drillIdx].kata}</div>
                    {drillReveal ? (
                      <div className="space-y-3">
                        <div className="text-lg font-bold text-amber-200">
                          {drillDeck[drillIdx].hira} • {drillDeck[drillIdx].romaji}
                        </div>
                        <div className="flex justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => answerKataDrill(true)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 text-xs font-bold inline-flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-4 h-4" /> Cepat &amp; Benar
                          </button>
                          <button
                            type="button"
                            onClick={() => answerKataDrill(false)}
                            className="px-4 py-2 rounded-xl bg-rose-600 text-xs font-bold inline-flex items-center gap-1"
                          >
                            <XCircle className="w-4 h-4" /> Perlu Ulang
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            tts.speak(drillDeck[drillIdx].hira);
                            setDrillReveal(true);
                          }}
                          className="px-5 py-2.5 rounded-xl bg-pine-500 text-xs font-bold"
                        >
                          Buka &amp; Dengar Bunyi
                        </button>
                        <button
                          type="button"
                          onClick={() => setDrillOpen(false)}
                          className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold"
                        >
                          Tutup
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="text-2xl font-extrabold">
                      Selesai! Skor: {drillScore} / {drillDeck.length}
                    </div>
                    <p className="text-xs text-slate-300">
                      {drillScore >= 42
                        ? 'Luar biasa! Katakana siap dipakai penuh di JFT.'
                        : 'Latih kembali kelompok yang masih ragu selama 10 menit pekan depan.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDrillOpen(false)}
                      className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold"
                    >
                      Tutup
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-2">
              {KATAKANA_4DAYS.map((g) => (
                <div
                  key={g.row}
                  className="grid grid-cols-[64px_1fr] gap-2 items-center rounded-xl bg-slate-50 dark:bg-paper-darkElev p-2.5"
                >
                  <div className="text-xs font-extrabold text-pine-700 dark:text-pine-300 pl-1">
                    {g.day}
                    <div className="text-[10px] text-slate-400">{g.row}</div>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {g.pairs.map((p) => (
                      <button
                        key={p.kata}
                        type="button"
                        onClick={() => tts.speak(p.hira)}
                        className="rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 py-2 px-1 text-center hover:border-pine-500 transition-colors"
                      >
                        <div className="jp text-lg font-extrabold text-sumi dark:text-slate-50">{p.kata}</div>
                        <div className="text-[10.5px] font-bold text-slate-400">
                          {hideHira ? '••' : `${p.hira} (${p.romaji})`}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {KATAKANA_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-4 space-y-2"
              >
                <div className="jp text-sm font-extrabold text-amberwarm-700 dark:text-amber-300">
                  {tip.title}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {tip.examples.map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => tts.speak(ex)}
                      className="jp px-2 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3 text-amberwarm-600" />
                      {ex}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB ANGKA & WAKTU ==================== */}
      {tab === 'angka' && (
        <div className="space-y-4">
          {/* Guided 5-step bar + Quiz launcher */}
          <div className="rounded-2xl bg-pine-50 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-extrabold text-pine-900 dark:text-pine-100">
                  Step Belajar Angka, Harga &amp; Jam
                </div>
                <p className="text-xs text-pine-800/80 dark:text-pine-200/80">
                  1. Bilangan dasar → 2. Ratusan/ribuan berubah bunyi → 3. Jam &amp; menit spesial → 4. Hari → 5. Uji dengar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setNumQuizOpen((o) => !o);
                  setNumIdx(0);
                  setNumPicked(null);
                  setNumScore(0);
                }}
                className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
              >
                {numQuizOpen ? 'Tutup Kuis' : 'Step 5: Kuis Dengar Angka & Jam'}
              </button>
            </div>

            {numQuizOpen && (
              <div className="rounded-xl bg-navy-900 text-white p-5 space-y-3">
                {numIdx < NUMBER_QUIZ.length ? (
                  <>
                    <div className="flex items-center justify-between text-xs font-bold text-pine-300">
                      <span>Soal {numIdx + 1} / {NUMBER_QUIZ.length}</span>
                      <span>Skor: {numScore}</span>
                    </div>
                    <div className="text-center space-y-2">
                      <p className="text-xs text-slate-300">Dengarkan audio lalu pilih angka/jam yang tepat:</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => tts.speak(NUMBER_QUIZ[numIdx].reading)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pine-500 hover:bg-pine-400 text-xs font-bold"
                        >
                          <Volume2 className="w-4 h-4" /> Putar Normal
                        </button>
                        <button
                          type="button"
                          onClick={() => tts.speak(NUMBER_QUIZ[numIdx].reading, 0.55)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold"
                        >
                          <Volume2 className="w-4 h-4" /> Putar Pelan (0.55×)
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {NUMBER_QUIZ[numIdx].choices.map((ch) => {
                        const isAns = ch === NUMBER_QUIZ[numIdx].answer;
                        const done = numPicked !== null;
                        return (
                          <button
                            key={ch}
                            type="button"
                            disabled={done}
                            onClick={() => {
                              setNumPicked(ch);
                              if (isAns) setNumScore((s) => s + 1);
                            }}
                            className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-colors ${
                              done && isAns
                                ? 'bg-emerald-600 border-emerald-500 text-white'
                                : done && numPicked === ch
                                ? 'bg-rose-600 border-rose-500 text-white'
                                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                            }`}
                          >
                            {ch}
                          </button>
                        );
                      })}
                    </div>
                    {numPicked !== null && (
                      <div className="rounded-lg bg-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="jp">
                          <strong>{NUMBER_QUIZ[numIdx].jp} ({NUMBER_QUIZ[numIdx].reading}):</strong>{' '}
                          {NUMBER_QUIZ[numIdx].note}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setNumIdx((i) => i + 1);
                            setNumPicked(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-pine-500 font-bold"
                        >
                          Lanjut →
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center space-y-2 py-2">
                    <div className="text-xl font-extrabold">Skor Akhir: {numScore} / {NUMBER_QUIZ.length}</div>
                    <button
                      type="button"
                      onClick={() => {
                        setNumIdx(0);
                        setNumPicked(null);
                        setNumScore(0);
                      }}
                      className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold"
                    >
                      Ulangi Kuis
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
              <h2 className="text-base font-extrabold">Step 1–2: Bilangan Dasar &amp; Ratusan Khusus</h2>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {NUMBERS_DATA.basic.map(([n, r]) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => tts.speak(r.split('／')[0])}
                  className="flex justify-between items-center px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev hover:bg-pine-50"
                >
                  <span className="font-extrabold">{n}</span>
                  <span className="jp font-semibold text-pine-700 dark:text-pine-300">{r}</span>
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
              <div className="text-xs font-extrabold text-amberwarm-700">Wajib Hafal (Berubah Bunyi):</div>
              <div className="grid grid-cols-1 gap-1 text-xs">
                {NUMBERS_DATA.irregular.map(([n, r]) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => tts.speak(r)}
                    className="flex justify-between px-3 py-1.5 rounded-lg bg-amberwarm-50 dark:bg-amber-950/30"
                  >
                    <span className="font-extrabold">{n}</span>
                    <span className="jp font-bold text-amberwarm-700 dark:text-amber-300">{r}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className="space-y-4">
            <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
              <h2 className="text-base font-extrabold">Step 3: Jam &amp; Menit Penting</h2>
              <div className="space-y-1.5 text-xs">
                {NUMBERS_DATA.time.map(([jp, read, label]) => (
                  <button
                    key={jp}
                    type="button"
                    onClick={() => tts.speak(read.split('／')[0])}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev hover:bg-pine-50"
                  >
                    <span className="jp font-extrabold">{jp}</span>
                    <span className="jp font-bold text-pine-700 dark:text-pine-300">{read}</span>
                    <span className="text-slate-500">{label}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-2.5">
              <h2 className="text-base font-extrabold">Step 4: Hari dalam Seminggu</h2>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {NUMBERS_DATA.weekdays.map(([jp, read, id]) => (
                  <button
                    key={jp}
                    type="button"
                    onClick={() => tts.speak(read)}
                    className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-paper-darkElev text-left hover:bg-pine-50"
                  >
                    <div className="jp font-extrabold">{jp} ({id})</div>
                    <div className="jp text-pine-700 dark:text-pine-300">{read}</div>
                  </button>
                ))}
              </div>
            </section>
          </div>
          </div>
        </div>
      )}

      {/* ==================== TAB PARTIKEL & POLA ==================== */}
      {tab === 'partikel' && (
        <div className="space-y-4">
          {/* Guided 5-step bar + Particle Quiz */}
          <div className="rounded-2xl bg-pine-50 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-extrabold text-pine-900 dark:text-pine-100">
                  Step Belajar Partikel &amp; Pola Kalimat
                </div>
                <p className="text-xs text-pine-800/80 dark:text-pine-200/80">
                  1. Topik/objek (は・が・を・の・も・か) → 2. Tempat/waktu/alat (に・で・へ・と) → 3. Batasan (から/まで・までに・だけ/しか) → 4. Kuis → 5. Pola simulasi.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPartQuizOpen((o) => !o);
                  setPartIdx(0);
                  setPartPicked(null);
                  setPartScore(0);
                }}
                className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
              >
                {partQuizOpen ? 'Tutup Kuis' : 'Step 4: Kuis Isi Partikel (＿＿)'}
              </button>
            </div>

            {partQuizOpen && (
              <div className="rounded-xl bg-navy-900 text-white p-5 space-y-3">
                {partIdx < PARTICLE_QUIZ.length ? (
                  <>
                    <div className="flex items-center justify-between text-xs font-bold text-pine-300">
                      <span>Soal {partIdx + 1} / {PARTICLE_QUIZ.length}</span>
                      <span>Skor: {partScore}</span>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="jp text-xl sm:text-2xl font-extrabold">{PARTICLE_QUIZ[partIdx].sentence}</div>
                      <div className="text-xs text-slate-300">{PARTICLE_QUIZ[partIdx].meaning}</div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {PARTICLE_QUIZ[partIdx].choices.map((ch) => {
                        const isAns = ch === PARTICLE_QUIZ[partIdx].answer;
                        const done = partPicked !== null;
                        return (
                          <button
                            key={ch}
                            type="button"
                            disabled={done}
                            onClick={() => {
                              setPartPicked(ch);
                              if (isAns) setPartScore((s) => s + 1);
                            }}
                            className={`jp py-2.5 rounded-xl text-base font-extrabold border transition-colors ${
                              done && isAns
                                ? 'bg-emerald-600 border-emerald-500 text-white'
                                : done && partPicked === ch
                                ? 'bg-rose-600 border-rose-500 text-white'
                                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                            }`}
                          >
                            {ch}
                          </button>
                        );
                      })}
                    </div>
                    {partPicked !== null && (
                      <div className="rounded-lg bg-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="space-y-1">
                          <div className="jp font-bold">{PARTICLE_QUIZ[partIdx].full}</div>
                          <div className="text-slate-200">{PARTICLE_QUIZ[partIdx].note}</div>
                        </div>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => tts.speak(PARTICLE_QUIZ[partIdx].full, 0.6)}
                            className="px-2.5 py-1.5 rounded-lg bg-white/15 font-bold inline-flex items-center gap-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Pelan
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPartIdx((i) => i + 1);
                              setPartPicked(null);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-pine-500 font-bold"
                          >
                            Lanjut →
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center space-y-2 py-2">
                    <div className="text-xl font-extrabold">Skor Akhir: {partScore} / {PARTICLE_QUIZ.length}</div>
                    <button
                      type="button"
                      onClick={() => {
                        setPartIdx(0);
                        setPartPicked(null);
                        setPartScore(0);
                      }}
                      className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold"
                    >
                      Ulangi Kuis
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
            <h2 className="text-base font-extrabold">Step 1–3: 13 Partikel Inti JFT-Basic</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {PARTICLES_DATA.map((p) => (
                <div
                  key={p.form}
                  className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/70 dark:border-slate-700 p-3 flex items-start justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="jp px-2 py-0.5 rounded-lg bg-pine-600 text-white text-sm font-extrabold">
                        {p.form}
                      </span>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{p.fn}</span>
                    </div>
                    <div className="jp text-sm font-bold text-sumi dark:text-slate-100 mt-1.5">{p.ex}</div>
                    <div className="text-xs text-slate-500">{p.tr}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => tts.speak(p.ex)}
                    className="shrink-0 h-8 w-8 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-pine-700"
                    aria-label="Putar contoh"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3">
            <h2 className="text-base font-extrabold">Step 5: 4 Pola Wajib Menjelang Simulasi</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {PRE_SIMULATION_PATTERNS.map((pat) => (
                <div
                  key={pat.title}
                  className="rounded-xl bg-pine-50/70 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-1.5"
                >
                  <div className="jp text-sm font-extrabold text-pine-800 dark:text-pine-200">{pat.title}</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{pat.desc}</p>
                  <div className="jp text-sm font-bold text-sumi dark:text-slate-50 pt-1 flex items-center justify-between gap-2">
                    <span>{pat.example}</span>
                    <button
                      type="button"
                      onClick={() => tts.speak(pat.example)}
                      className="shrink-0 text-pine-700"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB KATA KERJA ==================== */}
      {tab === 'katakerja' && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            {VERB_RULES.map((gr) => (
              <div
                key={gr.group}
                className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft space-y-2"
              >
                <div className="text-sm font-extrabold text-pine-700 dark:text-pine-300">{gr.group}</div>
                <div className="space-y-1.5 text-xs">
                  {gr.rules.map((r) => (
                    <div key={r.end} className="rounded-lg bg-slate-50 dark:bg-paper-darkElev p-2">
                      <span className="jp font-extrabold">{r.end} → {r.to}</span>
                      <div className="jp text-slate-500 mt-0.5">{r.ex}</div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{gr.note}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-3.5 text-xs text-amberwarm-700 dark:text-amber-300 jp">
            <strong>Hati-hati Homofon:</strong> {VERB_HOMOPHONE_NOTE}
          </div>

          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold">Tabel 13 Kata Kerja Inti</h2>
              <div className="flex flex-wrap gap-1.5">
                {!verbQuizMode &&
                  ['te', 'ta', 'nai'].map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setHideVerbCols((p) => ({ ...p, [col]: !p[col] }))}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                        hideVerbCols[col]
                          ? 'bg-pine-600 text-white border-pine-600'
                          : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {hideVerbCols[col] ? `Buka ${col}` : `Tutup ${col}`}
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={() => {
                    setVerbQuizMode((q) => !q);
                    setVerbResult(null);
                    setVerbInput({ te: '', ta: '', nai: '' });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-navy-900 dark:bg-pine-600 text-white text-[11px] font-bold"
                >
                  {verbQuizMode ? 'Lihat Tabel' : 'Kuis Konjugasi'}
                </button>
              </div>
            </div>

            {verbQuizMode ? (
              <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev p-5 space-y-4">
                <div className="text-center">
                  <div className="text-xs font-bold text-slate-500">
                    Kata {verbIdx + 1} / {VERB_TABLE.length} • Kelompok {activeVerb.group}
                  </div>
                  <div className="jp text-3xl font-extrabold mt-1">
                    {activeVerb.dict} ({activeVerb.meaning})
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    { key: 'te', label: 'Bentuk て' },
                    { key: 'ta', label: 'Lampau た' },
                    { key: 'nai', label: 'Negatif ない' },
                  ].map((f) => (
                    <div key={f.key} className="space-y-1">
                      <label className="text-xs font-bold">{f.label}</label>
                      <input
                        id={`verb-quiz-${f.key}`}
                        name={`verb-quiz-${f.key}`}
                        type="text"
                        value={verbInput[f.key]}
                        onChange={(e) => setVerbInput((p) => ({ ...p, [f.key]: e.target.value }))}
                        className="jp w-full px-3 py-2 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-sm"
                        placeholder="Hiragana…"
                      />
                      {verbResult && (
                        <div className={`text-xs font-bold ${verbResult[f.key] ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {verbResult[f.key] ? '✓ Benar' : `✗ ${activeVerb[f.key]}`}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <JapaneseKeyboardHelp compact />
                  {!verbResult ? (
                    <button
                      type="button"
                      onClick={checkVerbQuiz}
                      className="px-4 py-2 rounded-xl bg-pine-600 text-white text-xs font-bold"
                    >
                      Periksa
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setVerbIdx((i) => (i + 1) % VERB_TABLE.length);
                        setVerbInput({ te: '', ta: '', nai: '' });
                        setVerbResult(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold"
                    >
                      Kata Berikutnya →
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto thin-scroll">
                <table className="w-full min-w-[520px] text-sm">
                  <thead>
                    <tr className="text-left text-xs font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-700">
                      <th className="py-2 px-2">Kamus</th>
                      <th className="py-2 px-2">Sopan</th>
                      <th className="py-2 px-2">Bentuk て</th>
                      <th className="py-2 px-2">Lampau た</th>
                      <th className="py-2 px-2">Negatif ない</th>
                    </tr>
                  </thead>
                  <tbody className="jp divide-y divide-slate-100 dark:divide-slate-800">
                    {VERB_TABLE.map((v) => (
                      <tr key={v.dict} className="hover:bg-slate-50 dark:hover:bg-paper-darkElev">
                        <td className="py-2.5 px-2 font-extrabold">
                          <button
                            type="button"
                            onClick={() => tts.speak(v.dict)}
                            className="inline-flex items-center gap-1 hover:text-pine-700"
                          >
                            {v.dict}
                            <span className="font-sans text-[11px] font-normal text-slate-400">
                              ({v.meaning})
                            </span>
                          </button>
                        </td>
                        <td className="py-2.5 px-2">{v.polite}</td>
                        <td className="py-2.5 px-2 font-semibold text-pine-700 dark:text-pine-300">
                          {hideVerbCols.te ? '••••' : v.te}
                        </td>
                        <td className="py-2.5 px-2 font-semibold text-sky-700 dark:text-sky-300">
                          {hideVerbCols.ta ? '••••' : v.ta}
                        </td>
                        <td className="py-2.5 px-2 font-semibold text-rose-700 dark:text-rose-300">
                          {hideVerbCols.nai ? '••••' : v.nai}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== TAB KATA SIFAT い/な ==================== */}
      {tab === 'katasifat' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-pine-50 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-extrabold text-pine-900 dark:text-pine-100">
                Step Belajar Kata Sifat い &amp; な
              </div>
              <p className="text-xs text-pine-800/80 dark:text-pine-200/80">
                1. Pahami aturan い vs な → 2. Latih tabel 12 kata (tutup kolom) → 3. Kuis perubahan (10 soal).
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAdjQuizOpen((o) => !o);
                setAdjIdx(0);
                setAdjPicked(null);
                setAdjScore(0);
              }}
              className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
            >
              {adjQuizOpen ? 'Tutup Kuis' : 'Step 3: Kuis Kata Sifat (10 Soal)'}
            </button>
          </div>

          {adjQuizOpen && (
            <div className="rounded-2xl bg-navy-900 text-white p-5 space-y-3 shadow-soft-dark">
              {adjIdx < ADJECTIVE_QUIZ.length ? (
                <>
                  <div className="flex items-center justify-between text-xs font-bold text-pine-300">
                    <span>Soal {adjIdx + 1} / {ADJECTIVE_QUIZ.length}</span>
                    <span>Skor: {adjScore}</span>
                  </div>
                  <p className="jp text-base sm:text-lg font-extrabold text-center py-1">
                    {ADJECTIVE_QUIZ[adjIdx].prompt}
                  </p>
                  <div className="grid sm:grid-cols-3 gap-2">
                    {ADJECTIVE_QUIZ[adjIdx].choices.map((ch) => {
                      const isAns = ch === ADJECTIVE_QUIZ[adjIdx].answer;
                      const done = adjPicked !== null;
                      return (
                        <button
                          key={ch}
                          type="button"
                          disabled={done}
                          onClick={() => {
                            setAdjPicked(ch);
                            if (isAns) setAdjScore((s) => s + 1);
                          }}
                          className={`jp py-2.5 px-3 rounded-xl text-sm font-extrabold border transition-colors ${
                            done && isAns
                              ? 'bg-emerald-600 border-emerald-500 text-white'
                              : done && adjPicked === ch
                              ? 'bg-rose-600 border-rose-500 text-white'
                              : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                          }`}
                        >
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                  {adjPicked !== null && (
                    <div className="rounded-lg bg-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="jp">
                        <strong>{ADJECTIVE_QUIZ[adjIdx].answer}:</strong> {ADJECTIVE_QUIZ[adjIdx].note}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => tts.speak(ADJECTIVE_QUIZ[adjIdx].answer, 0.55)}
                          className="px-2.5 py-1.5 rounded-lg bg-white/15 font-bold inline-flex items-center gap-1"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Pelan
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAdjIdx((i) => i + 1);
                            setAdjPicked(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-pine-500 font-bold"
                        >
                          Lanjut →
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center space-y-2 py-2">
                  <div className="text-xl font-extrabold">Skor Akhir: {adjScore} / {ADJECTIVE_QUIZ.length}</div>
                  <button
                    type="button"
                    onClick={() => {
                      setAdjIdx(0);
                      setAdjPicked(null);
                      setAdjScore(0);
                    }}
                    className="px-4 py-2 rounded-xl bg-pine-500 text-xs font-bold"
                  >
                    Ulangi Kuis
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            {ADJECTIVE_RULES.map((gr) => (
              <div
                key={gr.type}
                className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft space-y-2.5"
              >
                <div className="text-sm font-extrabold text-pine-700 dark:text-pine-300">{gr.type}</div>
                <div className="space-y-1.5 text-xs">
                  {gr.items.map((it) => (
                    <div key={it.label} className="rounded-lg bg-slate-50 dark:bg-paper-darkElev p-2.5">
                      <div className="font-extrabold text-sumi dark:text-slate-100">
                        {it.label}: <span className="jp text-pine-700 dark:text-pine-300">{it.rule}</span>
                      </div>
                      <div className="jp text-slate-600 dark:text-slate-300 mt-0.5">{it.ex}</div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] font-semibold text-amberwarm-700 dark:text-amber-300">{gr.note}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold">Step 2: Tabel 12 Kata Sifat Inti JFT</h2>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'neg', label: 'Negatif' },
                  { key: 'past', label: 'Lampau' },
                  { key: 'te', label: 'Sambung て/で' },
                ].map((col) => (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => setHideAdjCols((p) => ({ ...p, [col.key]: !p[col.key] }))}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                      hideAdjCols[col.key]
                        ? 'bg-pine-600 text-white border-pine-600'
                        : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {hideAdjCols[col.key] ? `Buka ${col.label}` : `Tutup ${col.label}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto thin-scroll">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="text-left text-xs font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-700">
                    <th className="py-2 px-2">Dasar</th>
                    <th className="py-2 px-2">Jenis</th>
                    <th className="py-2 px-2">Negatif</th>
                    <th className="py-2 px-2">Lampau</th>
                    <th className="py-2 px-2">Sambung て/で</th>
                  </tr>
                </thead>
                <tbody className="jp divide-y divide-slate-100 dark:divide-slate-800">
                  {ADJECTIVE_TABLE.map((a) => (
                    <tr key={a.base} className="hover:bg-slate-50 dark:hover:bg-paper-darkElev">
                      <td className="py-2.5 px-2">
                        <button
                          type="button"
                          onClick={() => tts.speak(a.reading)}
                          className="text-left hover:text-pine-700"
                        >
                          <div className="font-extrabold">
                            {a.base}{' '}
                            <span className="font-normal text-xs text-pine-700 dark:text-pine-300">
                              ({a.reading})
                            </span>
                          </div>
                          {showRomaji && (
                            <div className="font-sans text-[10.5px] italic text-amberwarm-700 dark:text-amber-300">
                              {kanaToRomaji(a.reading)}
                            </div>
                          )}
                          <div className="font-sans text-[11px] text-slate-400">{a.meaning}</div>
                        </button>
                      </td>
                      <td className="py-2.5 px-2">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-extrabold ${
                            a.type === 'い'
                              ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                              : 'bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-950/60 dark:text-amber-300'
                          }`}
                        >
                          {a.type}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 font-semibold text-rose-700 dark:text-rose-300">
                        {hideAdjCols.neg ? '••••' : a.neg}
                      </td>
                      <td className="py-2.5 px-2 font-semibold text-sky-700 dark:text-sky-300">
                        {hideAdjCols.past ? '••••' : a.past}
                      </td>
                      <td className="py-2.5 px-2 font-semibold text-pine-700 dark:text-pine-300">
                        {hideAdjCols.te ? '••••' : a.te}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB SUMBER RESMI ==================== */}
      {tab === 'sumber' && (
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
      )}
    </div>
  );
}
