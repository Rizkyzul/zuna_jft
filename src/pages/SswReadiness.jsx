import { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Circle,
  ExternalLink,
  Volume2,
  Eye,
  EyeOff,
  Sprout,
  UtensilsCrossed,
  MessageSquareQuote,
  Award,
  Calendar,
} from 'lucide-react';
import {
  SSW_TRACKS,
  SSW_ROADMAP,
  SSW_CHECKLIST_GROUPS,
  SSW_VOCAB_AGRI,
  SSW_VOCAB_FOOD,
  SSW_VOCAB_EXTRA_SECTORS,
  SSW_WORK_PHRASES,
  SSW_OFFICIAL_LINKS,
} from '../data/ssw.js';
import { getLevelStats } from '../data/curriculum.js';
import { SpeakAndCheck } from '../components/SpeakAndCheck.jsx';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { kanaToRomaji } from '../lib/romaji.js';

export function SswReadiness({ data, tts, onUpdateSettings, onUpdateSsw, onToggleSswCheck, onRecordVoice }) {
  const [tab, setTab] = useState('checklist'); // checklist | agri | food | phrases | links
  const [hideMeaning, setHideMeaning] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [activePhraseIdx, setActivePhraseIdx] = useState(0);

  const ssw = data.ssw || { track: 'both', checks: {}, targetJftDate: '', targetSkillDate: '' };
  const track = ssw.track || 'both';
  const showRomaji = Boolean(data.settings?.showRomaji);
  const levelStats = useMemo(() => getLevelStats(data.completedDays), [data.completedDays]);

  const autoStatus = useMemo(
    () => ({
      katakana: (data.katakanaBest?.score || 0) >= 42,
      pemula: levelStats.pemula.done >= levelStats.pemula.total,
      dasar1: levelStats.dasar1.done >= levelStats.dasar1.total,
      dasar2: levelStats.dasar2.done >= levelStats.dasar2.total,
      ulasan: levelStats.ulasan.done >= levelStats.ulasan.total,
    }),
    [data.katakanaBest, levelStats]
  );

  const visibleGroups = useMemo(
    () =>
      SSW_CHECKLIST_GROUPS.filter(
        (g) => g.track === 'all' || track === 'both' || g.track === track
      ),
    [track]
  );

  const { doneCount, totalCount } = useMemo(() => {
    let done = 0;
    let total = 0;
    for (const g of visibleGroups) {
      for (const item of g.items) {
        total += 1;
        const isChecked = Boolean(ssw.checks?.[item.id]) || (item.autoKey && autoStatus[item.autoKey]);
        if (isChecked) done += 1;
      }
    }
    return { doneCount: done, totalCount: total };
  }, [visibleGroups, ssw.checks, autoStatus]);

  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const renderVocabGrid = (items, prefix) => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {items.length} istilah inti kerja lapangan &amp; ujian. Ketuk ikon suara untuk mendengar pelafalan.
        </p>
        <button
          type="button"
          onClick={() => {
            setHideMeaning((h) => !h);
            setRevealed({});
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-paper-darkCard"
        >
          {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {hideMeaning ? 'Tampilkan Arti' : 'Tutup Arti (Uji Diri)'}
        </button>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((v, idx) => {
          const key = `${prefix}-${idx}`;
          const masked = hideMeaning && !revealed[key];
          return (
            <div
              key={key}
              onClick={() => {
                if (hideMeaning) setRevealed((p) => ({ ...p, [key]: !p[key] }));
              }}
              className={`rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-3.5 flex items-start justify-between gap-2 shadow-soft ${
                hideMeaning ? 'cursor-pointer hover:border-pine-500' : ''
              }`}
            >
              <div className="min-w-0">
                <div className="jp text-base font-extrabold text-sumi dark:text-slate-50">{v.jp}</div>
                <div className="jp text-[11px] font-semibold text-pine-700 dark:text-pine-300">{v.reading}</div>
                {showRomaji && (
                  <div className="text-[10.5px] font-semibold text-amberwarm-700 dark:text-amber-300 italic">
                    {kanaToRomaji(v.reading)}
                  </div>
                )}
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {masked ? 'Ketuk untuk lihat arti' : v.meaning}
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  tts.speak(v.reading);
                }}
                className="shrink-0 h-8 w-8 rounded-lg bg-pine-50 dark:bg-pine-950/50 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center"
                aria-label={`Putar ${v.jp}`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Hero Header */}
      <section className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark border border-navy-800 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pine-500/30 border border-pine-300/30 text-pine-200 text-xs font-bold">
              <Briefcase className="w-3.5 h-3.5" />
              Jalur Sertifikat JFT-Basic A2 &amp; SSW (Tokutei Ginou)
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Kesiapan Pertanian &amp; Pengolahan Makanan
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pantau langkah lengkap dari <strong>HiraKata → Sertifikat JFT-Basic A2 → Ujian Keterampilan
              ASAT (Pertanian) / OTAFF (Pengolahan Makanan) → Siap Kerja Jepang</strong>.
            </p>
          </div>

          <div className="rounded-xl bg-white/10 border border-white/10 p-3.5 min-w-[160px] text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-pine-200">
              Checklist Siap SSW
            </div>
            <div className="text-2xl font-extrabold tabular-nums mt-0.5">
              {doneCount} / {totalCount}
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full bg-pine-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {/* Track selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white/10">
            {SSW_TRACKS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => onUpdateSsw({ track: tr.id })}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  track === tr.id ? 'bg-white text-navy-900' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <label className="inline-flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
              <Calendar className="w-3.5 h-3.5 text-pine-300" />
              <span className="text-slate-300">Target JFT:</span>
              <input
                id="ssw-target-jft"
                name="ssw-target-jft"
                type="date"
                value={ssw.targetJftDate || ''}
                onChange={(e) => onUpdateSsw({ targetJftDate: e.target.value })}
                className="bg-transparent text-white font-bold text-xs outline-none [color-scheme:dark]"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-slate-300">Target SSW:</span>
              <input
                id="ssw-target-skill"
                name="ssw-target-skill"
                type="date"
                value={ssw.targetSkillDate || ''}
                onChange={(e) => onUpdateSsw({ targetSkillDate: e.target.value })}
                className="bg-transparent text-white font-bold text-xs outline-none [color-scheme:dark]"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Sub Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'checklist', label: 'Roadmap & Checklist', icon: CheckCircle2 },
          { id: 'agri', label: 'Kosakata Pertanian (20)', icon: Sprout },
          { id: 'food', label: 'Makanan (20)', icon: UtensilsCrossed },
          { id: 'extra', label: 'Kaigo/Hotel/Resto (30)', icon: Briefcase },
          { id: 'phrases', label: 'Hou-Ren-So & Wawancara', icon: MessageSquareQuote },
          { id: 'links', label: 'Buku Teks Resmi', icon: ExternalLink },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              tab === id
                ? 'bg-pine-600 text-white'
                : 'bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* ==================== TAB 1: ROADMAP & CHECKLIST ==================== */}
      {tab === 'checklist' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SSW_ROADMAP.map((r) => (
              <div
                key={r.step}
                className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="w-6 h-6 rounded-full bg-pine-600 text-white text-xs font-extrabold inline-flex items-center justify-center">
                    {r.step}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300">
                    {r.target}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-sumi dark:text-slate-100">{r.title}</div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {visibleGroups.map((g) => (
              <section
                key={g.id}
                className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-5 shadow-soft space-y-3"
              >
                <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">{g.title}</h2>
                <div className="space-y-2">
                  {g.items.map((item) => {
                    const isAutoDone = Boolean(item.autoKey && autoStatus[item.autoKey]);
                    const checked = Boolean(ssw.checks?.[item.id]) || isAutoDone;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleSswCheck(item.id)}
                        className={`w-full rounded-xl border p-3 flex items-center justify-between gap-3 text-left transition-colors ${
                          checked
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                            : 'bg-slate-50/70 dark:bg-paper-darkElev border-slate-200/80 dark:border-slate-700 hover:border-pine-500'
                        }`}
                      >
                        <span className="flex items-start gap-2.5">
                          {checked ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-sm font-semibold ${
                              checked
                                ? 'text-emerald-900 dark:text-emerald-100'
                                : 'text-sumi dark:text-slate-100'
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        {isAutoDone && (
                          <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">
                            Otomatis ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 2 & 3: KOSAKATA BIDANG ==================== */}
      {(tab === 'agri' || tab === 'food' || tab === 'phrases') && (
        <SpeechSpeedBar
          compact
          rate={data.settings?.speechRate || 0.9}
          onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })}
          onTestSpeak={tts.speak}
          showRomaji={showRomaji}
          onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
        />
      )}
      {tab === 'agri' && renderVocabGrid(SSW_VOCAB_AGRI, 'agri')}
      {tab === 'food' && renderVocabGrid(SSW_VOCAB_FOOD, 'food')}
      {tab === 'extra' && (
        <div className="space-y-5">
          {SSW_VOCAB_EXTRA_SECTORS.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">{sec.label}</h2>
              {renderVocabGrid(sec.items, sec.id)}
            </section>
          ))}
        </div>
      )}

      {/* ==================== TAB 4: HOU-REN-SO & WAWANCARA ==================== */}
      {tab === 'phrases' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-navy-900 text-white p-5 space-y-3 shadow-soft-dark">
            <div className="text-xs font-bold text-pine-300">
              Latihan Aktif ({activePhraseIdx + 1}/{SSW_WORK_PHRASES.length}) •{' '}
              {SSW_WORK_PHRASES[activePhraseIdx].category}
            </div>
            <div className="jp text-xl sm:text-2xl font-extrabold leading-snug">
              {SSW_WORK_PHRASES[activePhraseIdx].jp}
            </div>
            <div className="jp text-xs text-pine-200">
              {SSW_WORK_PHRASES[activePhraseIdx].reading}
            </div>
            {showRomaji && (
              <div className="text-xs font-semibold text-amber-200 italic">
                {kanaToRomaji(SSW_WORK_PHRASES[activePhraseIdx].reading)}
              </div>
            )}
            <div className="text-sm text-slate-200">
              {SSW_WORK_PHRASES[activePhraseIdx].meaning}
            </div>
            <SpeakAndCheck
              targetJp={SSW_WORK_PHRASES[activePhraseIdx].jp}
              targetReading={SSW_WORK_PHRASES[activePhraseIdx].reading}
              speechRate={data.settings?.speechRate || 0.9}
              soundEnabled={data.settings?.soundEnabled !== false}
              onSpeak={tts.speak}
              onSuccess={onRecordVoice}
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {SSW_WORK_PHRASES.map((p, idx) => (
              <button
                key={p.jp}
                type="button"
                onClick={() => setActivePhraseIdx(idx)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  activePhraseIdx === idx
                    ? 'bg-pine-50 dark:bg-pine-950/40 border-pine-500'
                    : 'bg-white dark:bg-paper-darkCard border-slate-200 dark:border-slate-800 hover:border-pine-400'
                }`}
              >
                <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                  {p.category}
                </div>
                <div className="jp text-sm font-bold text-sumi dark:text-slate-100 mt-1">{p.jp}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{p.meaning}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 5: SUMBER RESMI ==================== */}
      {tab === 'links' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {SSW_OFFICIAL_LINKS.map((lk) => (
            <a
              key={lk.url}
              href={lk.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft hover:border-pine-500 transition-colors flex items-start justify-between gap-3"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300 text-[10.5px] font-bold">
                  {lk.badge}
                </span>
                <div className="text-sm font-extrabold text-sumi dark:text-slate-100 mt-1.5">
                  {lk.title}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {lk.desc}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-pine-600 shrink-0 mt-1" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
