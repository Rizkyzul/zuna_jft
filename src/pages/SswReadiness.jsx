import { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, ExternalLink, Sprout, UtensilsCrossed, MessageSquareQuote, Award, Calendar } from 'lucide-react';
import { SSW_TRACKS, SSW_CHECKLIST_GROUPS, SSW_VOCAB_AGRI, SSW_VOCAB_FOOD, SSW_VOCAB_EXTRA_SECTORS, SSW_OFFICIAL_LINKS } from '../data/ssw.js';
import { getLevelStats } from '../data/curriculum.js';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { SswChecklistTab } from '../components/ssw/SswChecklistTab.jsx';
import { SswVocabGrid } from '../components/ssw/SswVocabGrid.jsx';
import { SswPhrasesTab } from '../components/ssw/SswPhrasesTab.jsx';

export function SswReadiness({ data, tts, onUpdateSettings, onUpdateSsw, onToggleSswCheck, onRecordVoice }) {
  const [tab, setTab] = useState('checklist');
  const ssw = data.ssw || { track: 'both', checks: {}, targetJftDate: '', targetSkillDate: '' };
  const track = ssw.track || 'both';
  const showRomaji = Boolean(data.settings?.showRomaji);
  const levelStats = useMemo(() => getLevelStats(data.completedDays), [data.completedDays]);

  const autoStatus = useMemo(() => ({
    katakana: (data.katakanaBest?.score || 0) >= 42,
    pemula: levelStats.pemula.done >= levelStats.pemula.total,
    dasar1: levelStats.dasar1.done >= levelStats.dasar1.total,
    dasar2: levelStats.dasar2.done >= levelStats.dasar2.total,
    ulasan: levelStats.ulasan.done >= levelStats.ulasan.total,
  }), [data.katakanaBest, levelStats]);

  const visibleGroups = useMemo(() => SSW_CHECKLIST_GROUPS.filter((g) => g.track === 'all' || track === 'both' || g.track === track), [track]);
  const { doneCount, totalCount } = useMemo(() => {
    let done = 0, total = 0;
    for (const g of visibleGroups) for (const item of g.items) { total += 1; if (Boolean(ssw.checks?.[item.id]) || (item.autoKey && autoStatus[item.autoKey])) done += 1; }
    return { doneCount: done, totalCount: total };
  }, [visibleGroups, ssw.checks, autoStatus]);
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <section className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark border border-navy-800 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pine-500/30 border border-pine-300/30 text-pine-200 text-xs font-bold"><Briefcase className="w-3.5 h-3.5" /> Jalur Sertifikat JFT-Basic A2 &amp; SSW (Tokutei Ginou)</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">Kesiapan Pertanian, Makanan &amp; Bidang Lainnya</h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">Pantau langkah lengkap dari HiraKata → JFT-Basic A2 → Ujian Keterampilan SSW → Siap Kerja Jepang.</p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/10 p-3.5 min-w-[160px] text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-pine-200">Checklist Siap SSW</div>
            <div className="text-2xl font-extrabold tabular-nums mt-0.5">{doneCount} / {totalCount}</div>
            <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden"><div className="h-full bg-pine-400 rounded-full" style={{ width: `${pct}%` }} /></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white/10">
            {SSW_TRACKS.map((tr) => (
              <button key={tr.id} type="button" onClick={() => onUpdateSsw({ track: tr.id })} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${track === tr.id ? 'bg-white text-navy-900' : 'text-slate-200 hover:bg-white/10'}`}>{tr.label}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <label className="inline-flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5"><Calendar className="w-3.5 h-3.5 text-pine-300" /><span className="text-slate-300">Target JFT:</span><input id="ssw-target-jft" name="ssw-target-jft" type="date" value={ssw.targetJftDate || ''} onChange={(e) => onUpdateSsw({ targetJftDate: e.target.value })} className="bg-transparent text-white font-bold text-xs outline-none [color-scheme:dark]" /></label>
            <label className="inline-flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5"><Award className="w-3.5 h-3.5 text-amber-300" /><span className="text-slate-300">Target SSW:</span><input id="ssw-target-skill" name="ssw-target-skill" type="date" value={ssw.targetSkillDate || ''} onChange={(e) => onUpdateSsw({ targetSkillDate: e.target.value })} className="bg-transparent text-white font-bold text-xs outline-none [color-scheme:dark]" /></label>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'checklist', label: 'Roadmap & Checklist', icon: CheckCircle2 },
          { id: 'agri', label: 'Pertanian (20)', icon: Sprout },
          { id: 'food', label: 'Makanan (20)', icon: UtensilsCrossed },
          { id: 'extra', label: 'Kaigo/Hotel/Resto (30)', icon: Briefcase },
          { id: 'phrases', label: 'Hou-Ren-So & Wawancara', icon: MessageSquareQuote },
          { id: 'links', label: 'Buku Teks Resmi', icon: ExternalLink },
        ].map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" onClick={() => setTab(id)} className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold ${tab === id ? 'bg-pine-600 text-white' : 'bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'}`}>
            <Icon className="w-3.5 h-3.5" />{label}
          </button>
        ))}
      </div>

      {tab === 'checklist' && <SswChecklistTab visibleGroups={visibleGroups} checks={ssw.checks} autoStatus={autoStatus} onToggleCheck={onToggleSswCheck} />}
      {(tab === 'agri' || tab === 'food' || tab === 'extra' || tab === 'phrases') && (
        <SpeechSpeedBar compact rate={data.settings?.speechRate || 0.9} onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })} onTestSpeak={tts.speak} showRomaji={showRomaji} onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })} />
      )}
      {tab === 'agri' && <SswVocabGrid items={SSW_VOCAB_AGRI} prefix="agri" showRomaji={showRomaji} tts={tts} />}
      {tab === 'food' && <SswVocabGrid items={SSW_VOCAB_FOOD} prefix="food" showRomaji={showRomaji} tts={tts} />}
      {tab === 'extra' && (
        <div className="space-y-5">
          {SSW_VOCAB_EXTRA_SECTORS.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">{sec.label}</h2>
              <SswVocabGrid items={sec.items} prefix={sec.id} showRomaji={showRomaji} tts={tts} />
            </section>
          ))}
        </div>
      )}
      {tab === 'phrases' && <SswPhrasesTab showRomaji={showRomaji} speechRate={data.settings?.speechRate || 0.9} soundEnabled={data.settings?.soundEnabled !== false} tts={tts} onRecordVoice={onRecordVoice} />}
      {tab === 'links' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {SSW_OFFICIAL_LINKS.map((lk) => (
            <a key={lk.url} href={lk.url} target="_blank" rel="noreferrer" className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft hover:border-pine-500 flex items-start justify-between gap-3">
              <div><span className="inline-block px-2 py-0.5 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300 text-[10.5px] font-bold">{lk.badge}</span><div className="text-sm font-extrabold text-sumi dark:text-slate-100 mt-1.5">{lk.title}</div><p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{lk.desc}</p></div>
              <ExternalLink className="w-4 h-4 text-pine-600 shrink-0 mt-1" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
