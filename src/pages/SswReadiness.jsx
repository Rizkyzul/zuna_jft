import { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, ExternalLink, MessageSquareQuote, Award, Calendar, BookOpen, Search } from 'lucide-react';
import { ALL_16_SSW_SECTORS, SECTOR_BY_ID } from '../data/sswAllSectors.js';
import { SSW_CHECKLIST_GROUPS, SSW_OFFICIAL_LINKS } from '../data/ssw.js';
import { getLevelStats } from '../data/curriculum.js';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { SswChecklistTab } from '../components/ssw/SswChecklistTab.jsx';
import { SswVocabGrid } from '../components/ssw/SswVocabGrid.jsx';
import { SswPhrasesTab } from '../components/ssw/SswPhrasesTab.jsx';

export function SswReadiness({ data, tts, onUpdateSettings, onUpdateSsw, onToggleSswCheck, onRecordVoice }) {
  const [tab, setTab] = useState('sectors'); // sectors | checklist | phrases | links
  const [groupFilter, setGroupFilter] = useState('ALL');
  const [vocabSearch, setVocabSearch] = useState('');

  const ssw = data.ssw || { track: 'agriculture', checks: {}, targetJftDate: '', targetSkillDate: '' };
  // Backwards compatibility: map legacy 'both' or 'food'/'agriculture' cleanly
  const activeSectorId = SECTOR_BY_ID[ssw.track] ? ssw.track : 'agriculture';
  const activeSector = SECTOR_BY_ID[activeSectorId] || ALL_16_SSW_SECTORS[0];

  const showRomaji = Boolean(data.settings?.showRomaji);
  const levelStats = useMemo(() => getLevelStats(data.completedDays), [data.completedDays]);

  const autoStatus = useMemo(() => ({
    katakana: (data.katakanaBest?.score || 0) >= 42,
    pemula: levelStats.pemula.done >= levelStats.pemula.total,
    dasar1: levelStats.dasar1.done >= levelStats.dasar1.total,
    dasar2: levelStats.dasar2.done >= levelStats.dasar2.total,
    ulasan: levelStats.ulasan.done >= levelStats.ulasan.total,
  }), [data.katakanaBest, levelStats]);

  // Checklist: Global JFT + Global Kerja + Bidang Pilihan User
  const visibleGroups = useMemo(() => {
    const base = SSW_CHECKLIST_GROUPS.filter((g) => g.track === 'all');
    const secGroup = {
      id: `sec-${activeSector.id}`,
      title: `C. Ujian Keterampilan SSW: ${activeSector.name} (${activeSector.jp} · ${activeSector.examBody})`,
      items: activeSector.checklist.map((label, i) => ({ id: `${activeSector.id}-chk-${i}`, label })),
    };
    return [base[0], secGroup, base[1]];
  }, [activeSector]);

  const { doneCount, totalCount } = useMemo(() => {
    let done = 0, total = 0;
    for (const g of visibleGroups) for (const item of g.items) { total += 1; if (Boolean(ssw.checks?.[item.id]) || (item.autoKey && autoStatus[item.autoKey])) done += 1; }
    return { doneCount: done, totalCount: total };
  }, [visibleGroups, ssw.checks, autoStatus]);
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const filteredSectors = useMemo(
    () => (groupFilter === 'ALL' ? ALL_16_SSW_SECTORS : ALL_16_SSW_SECTORS.filter((s) => s.group === groupFilter)),
    [groupFilter]
  );

  const sectorVocab = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    if (!q) return activeSector.vocab;
    return ALL_16_SSW_SECTORS.flatMap((s) => s.vocab.map((v) => ({ ...v, sectorName: s.name }))).filter(
      (v) => v.jp.toLowerCase().includes(q) || v.reading.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
    );
  }, [activeSector, vocabSearch]);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <section className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark border border-navy-800 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pine-500/30 border border-pine-300/30 text-pine-200 text-xs font-bold">
              <Briefcase className="w-3.5 h-3.5" /> Lengkap 16 Bidang Resmi SSW 1 (特定技能1号)
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Jalur Kerja SSW: <span className="text-amber-300">{activeSector.name}</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pilih bidang kerjamu dari <strong>seluruh 16 sektor SSW resmi Jepang</strong> (180 istilah lapangan + checklist ujian keterampilan + <em>Hou-Ren-So</em>).
            </p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/10 p-3.5 w-full sm:w-auto sm:min-w-[160px] text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-pine-200">Checklist {activeSector.name}</div>
            <div className="text-2xl font-extrabold tabular-nums mt-0.5">{doneCount} / {totalCount}</div>
            <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden"><div className="h-full bg-pine-400 rounded-full" style={{ width: `${pct}%` }} /></div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-xs font-bold text-slate-200">
            Bidang Aktif: <strong className="text-white jp">{activeSector.name} ({activeSector.jp})</strong> · Penguji: <strong>{activeSector.examBody}</strong>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <label className="inline-flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
              <Calendar className="w-3.5 h-3.5 text-pine-300" /><span className="text-slate-300">Target JFT:</span>
              <input id="ssw-target-jft" name="ssw-target-jft" type="date" value={ssw.targetJftDate || ''} onChange={(e) => onUpdateSsw({ targetJftDate: e.target.value })} className="bg-transparent text-white font-bold text-xs outline-none [color-scheme:dark]" />
            </label>
            <label className="inline-flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
              <Award className="w-3.5 h-3.5 text-amber-300" /><span className="text-slate-300">Target SSW:</span>
              <input id="ssw-target-skill" name="ssw-target-skill" type="date" value={ssw.targetSkillDate || ''} onChange={(e) => onUpdateSsw({ targetSkillDate: e.target.value })} className="bg-transparent text-white font-bold text-xs outline-none [color-scheme:dark]" />
            </label>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'sectors', label: '16 Bidang & Kosakata (180)', icon: BookOpen },
          { id: 'checklist', label: `Roadmap & Checklist (${activeSector.name})`, icon: CheckCircle2 },
          { id: 'phrases', label: 'Hou-Ren-So & Wawancara', icon: MessageSquareQuote },
          { id: 'links', label: 'Portal & Buku Teks Resmi', icon: ExternalLink },
        ].map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" onClick={() => setTab(id)} className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold ${tab === id ? 'bg-pine-600 text-white' : 'bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'}`}>
            <Icon className="w-3.5 h-3.5" />{label}
          </button>
        ))}
      </div>

      {tab === 'sectors' && (
        <div className="space-y-5">
          {/* Group Filter + 16 Sector Selector */}
          <div className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Pilih Salah Satu dari 16 Bidang Resmi SSW</div>
              <div className="flex flex-wrap gap-1">
                {['ALL', 'Pangan & Alam', 'Layanan & Medis', 'Teknik & Industri', 'Transportasi & Maritim'].map((g) => (
                  <button key={g} type="button" onClick={() => setGroupFilter(g)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${groupFilter === g ? 'bg-[#C9352B] text-white border-[#C9352B]' : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}>
                    {g === 'ALL' ? 'Semua (16)' : g}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {filteredSectors.map((sec) => {
                const active = sec.id === activeSector.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => { onUpdateSsw({ track: sec.id }); setVocabSearch(''); }}
                    className={`rounded-xl border p-3 text-left transition-all ${active ? 'bg-pine-600 text-white border-pine-600 shadow-sm' : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 hover:border-pine-500'
                      }`}
                  >
                    <div className="text-xs font-extrabold leading-tight">{sec.name}</div>
                    <div className={`jp text-[11px] mt-0.5 truncate ${active ? 'text-pine-100' : 'text-slate-500 dark:text-slate-400'}`}>{sec.jp}</div>
                    <div className={`text-[9.5px] font-bold mt-1 ${active ? 'text-amber-200' : 'text-slate-400'}`}>{sec.vocab.length} kata · {sec.examBody}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <SpeechSpeedBar compact rate={data.settings?.speechRate || 0.9} onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })} onTestSpeak={tts.speak} showRomaji={showRomaji} onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })} />

          {/* Search across all 180 terms OR browse active sector */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
              {vocabSearch ? `Hasil Pencarian Semua Bidang (${sectorVocab.length})` : `Kosakata Bidang ${activeSector.name} (${activeSector.vocab.length})`}
            </h2>
            <div className="relative w-full sm:w-auto sm:min-w-[240px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input id="ssw-vocab-search" name="ssw-vocab-search" type="text" value={vocabSearch} onChange={(e) => setVocabSearch(e.target.value)} placeholder="Cari di seluruh 180 istilah SSW…" className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs" />
            </div>
          </div>

          <SswVocabGrid items={sectorVocab} prefix={activeSector.id} showRomaji={showRomaji} tts={tts} />
        </div>
      )}

      {tab === 'checklist' && <SswChecklistTab visibleGroups={visibleGroups} checks={ssw.checks} autoStatus={autoStatus} onToggleCheck={onToggleSswCheck} />}

      {tab === 'phrases' && (
        <>
          <SpeechSpeedBar compact rate={data.settings?.speechRate || 0.9} onChangeRate={(speechRate) => onUpdateSettings?.({ speechRate })} onTestSpeak={tts.speak} showRomaji={showRomaji} onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })} />
          <SswPhrasesTab showRomaji={showRomaji} speechRate={data.settings?.speechRate || 0.9} soundEnabled={data.settings?.soundEnabled !== false} tts={tts} onRecordVoice={onRecordVoice} />
        </>
      )}

      {tab === 'links' && (
        <div className="grid gap-3 sm:grid-cols-2">
          <a href={activeSector.url} target="_blank" rel="noreferrer" className="rounded-2xl bg-pine-50 dark:bg-pine-950/40 border border-pine-300 dark:border-pine-700 p-4 flex items-start justify-between gap-3">
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-pine-600 text-white text-[10.5px] font-bold">Bidang Aktif • {activeSector.examBody}</span>
              <div className="text-sm font-extrabold text-sumi dark:text-slate-100 mt-1.5">Portal Resmi SSW {activeSector.name} ({activeSector.jp})</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Akses informasi ujian, jadwal, &amp; buku teks resmi bidang pilihanmu.</p>
            </div>
            <ExternalLink className="w-4 h-4 text-pine-600 shrink-0 mt-1" />
          </a>
          <a href="https://www.sswm.go.jp/" target="_blank" rel="noreferrer" className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft hover:border-pine-500 flex items-start justify-between gap-3">
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300 text-[10.5px] font-bold">Portal Resmi Pemerintah Jepang</span>
              <div className="text-sm font-extrabold text-sumi dark:text-slate-100 mt-1.5">Immigration Services Agency — Portal Resmi SSW (16 Bidang)</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Informasi resmi lowongan &amp; syarat visa Tokutei Ginou (tersedia Bahasa Indonesia).</p>
            </div>
            <ExternalLink className="w-4 h-4 text-pine-600 shrink-0 mt-1" />
          </a>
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
