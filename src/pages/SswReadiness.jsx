import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  MessageSquareQuote,
  Award,
  Calendar,
  BookOpen,
  Search,
  UserCheck,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import { ALL_16_SSW_SECTORS, SECTOR_BY_ID, TOTAL_SSW_VOCAB } from '../data/sswAllSectors.js';
import { SSW_CHECKLIST_GROUPS, SSW_OFFICIAL_LINKS } from '../data/ssw.js';
import { getLevelStats } from '../data/curriculum.js';
import { SpeechSpeedBar } from '../components/SpeechSpeedBar.jsx';
import { SswChecklistTab } from '../components/ssw/SswChecklistTab.jsx';
import { SswVocabGrid } from '../components/ssw/SswVocabGrid.jsx';
import { SswPhrasesTab } from '../components/ssw/SswPhrasesTab.jsx';
import { SswSkillQuizTab } from '../components/ssw/SswSkillQuizTab.jsx';
import { SswInterviewTab } from '../components/ssw/SswInterviewTab.jsx';
import { SswWorkGuideTab } from '../components/ssw/SswWorkGuideTab.jsx';

export function SswReadiness({
  data,
  tts,
  onUpdateSettings,
  onUpdateSsw,
  onToggleSswCheck,
  onSaveSswSkillBest,
  onRecordVoice,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const validTabs = ['sectors', 'skilltest', 'phrases', 'interview', 'guide', 'checklist'];
  const [tabState, setTabState] = useState(validTabs.includes(rawTab) ? rawTab : 'sectors');
  const tab = validTabs.includes(rawTab) ? rawTab : tabState;
  const setTab = (nextTab) => {
    setTabState(nextTab);
    setSearchParams({ tab: nextTab });
  };
  const [groupFilter, setGroupFilter] = useState('ALL');
  const [vocabSearch, setVocabSearch] = useState('');

  const ssw = data.ssw || { track: 'agriculture', checks: {}, targetJftDate: '', targetSkillDate: '', skillBest: {} };
  const activeSectorId = SECTOR_BY_ID[ssw.track] ? ssw.track : 'agriculture';
  const activeSector = SECTOR_BY_ID[activeSectorId] || ALL_16_SSW_SECTORS[0];

  const showRomaji = Boolean(data.settings?.showRomaji);
  const soundEnabled = data.settings?.soundEnabled !== false;
  const speechRate = data.settings?.speechRate || 0.9;
  const levelStats = useMemo(() => getLevelStats(data.completedDays), [data.completedDays]);

  const autoStatus = useMemo(() => ({
    katakana: (data.katakanaBest?.score || 0) >= 42,
    pemula: levelStats.pemula.done >= levelStats.pemula.total,
    dasar1: levelStats.dasar1.done >= levelStats.dasar1.total,
    dasar2: levelStats.dasar2.done >= levelStats.dasar2.total,
    ulasan: levelStats.ulasan.done >= levelStats.ulasan.total,
  }), [data.katakanaBest, levelStats]);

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
    let done = 0;
    let total = 0;
    for (const g of visibleGroups) {
      for (const item of g.items) {
        total += 1;
        if (Boolean(ssw.checks?.[item.id]) || (item.autoKey && autoStatus[item.autoKey])) done += 1;
      }
    }
    return { doneCount: done, totalCount: total };
  }, [visibleGroups, ssw.checks, autoStatus]);
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const filteredSectors = useMemo(
    () => (groupFilter === 'ALL' ? ALL_16_SSW_SECTORS : ALL_16_SSW_SECTORS.filter((s) => s.group === groupFilter)),
    [groupFilter]
  );

  const allSswVocab = useMemo(
    () =>
      ALL_16_SSW_SECTORS.flatMap((s) =>
        s.vocab.map((v, i) => ({ ...v, id: `${s.id}:${v.jp}:${i}`, sectorName: s.name }))
      ),
    []
  );

  const sectorVocab = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    if (!q) return activeSector.vocab;
    return allSswVocab.filter(
      (v) => v.jp.toLowerCase().includes(q) || v.reading.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
    );
  }, [activeSector, allSswVocab, vocabSearch]);

  const activeBestSkill = ssw.skillBest?.[`${activeSector.id}:all`] || ssw.skillBest?.[`${activeSector.id}:sector`];

  const tabs = [
    { id: 'sectors', label: `16 Bidang & Kosakata (${TOTAL_SSW_VOCAB})`, icon: BookOpen },
    { id: 'skilltest', label: 'Latihan Ujian Skill CBT', icon: HelpCircle },
    { id: 'phrases', label: 'Hou-Ren-So & Dialog Kerja', icon: MessageSquareQuote },
    { id: 'interview', label: 'Wawancara SSW (面接)', icon: UserCheck },
    { id: 'guide', label: 'Panduan K3, Gaji & Hidup', icon: ShieldCheck },
    { id: 'checklist', label: 'Checklist & Portal Resmi', icon: CheckCircle2 },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-5 animate-fade-up">
      <section className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 shadow-soft-dark border border-navy-800 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pine-500/30 border border-pine-300/30 text-pine-200 text-xs font-bold">
              <Briefcase className="w-3.5 h-3.5" /> Lengkap 16 Bidang Resmi SSW 1 (特定技能1号) • Siap Kerja
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Jalur Kerja SSW: <span className="text-amber-300">{activeSector.name}</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeSector.workRole || `Pelajari seluruh 16 sektor resmi Jepang (${TOTAL_SSW_VOCAB} istilah lapangan, 84 soal CBT SSW, wawancara Mensetsu, dialog kerja & panduan K3).`}
            </p>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-2.5 w-full sm:w-auto">
            <div className="rounded-xl bg-white/10 border border-white/10 p-3 flex-1 sm:min-w-[148px] text-center">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-pine-200">Checklist Bidang</div>
              <div className="text-xl font-extrabold tabular-nums mt-0.5">{doneCount} / {totalCount}</div>
              <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden"><div className="h-full bg-pine-400 rounded-full" style={{ width: `${pct}%` }} /></div>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 p-3 flex-1 sm:min-w-[148px] text-center">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-amber-200">Skor CBT SSW</div>
              <div className="text-xl font-extrabold tabular-nums mt-0.5">
                {activeBestSkill ? `${activeBestSkill.score}/${activeBestSkill.total}` : 'Belum'}
              </div>
              <div className="text-[10.5px] text-slate-300 mt-1">{activeSector.vocab.length} kata bidang ini</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-white/10">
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

      {/* Responsive Tab Bar */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              tab === id
                ? 'bg-pine-600 text-white shadow-sm'
                : 'bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-pine-500'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{label}</span>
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
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGroupFilter(g)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                      groupFilter === g
                        ? 'bg-[#C9352B] text-white border-[#C9352B]'
                        : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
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
                    className={`rounded-xl border p-3 text-left transition-all ${
                      active
                        ? 'bg-pine-600 text-white border-pine-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-paper-darkElev border-slate-200 dark:border-slate-700 hover:border-pine-500'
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

          <SpeechSpeedBar
            compact
            rate={speechRate}
            onChangeRate={(r) => onUpdateSettings?.({ speechRate: r })}
            onTestSpeak={tts.speak}
            showRomaji={showRomaji}
            onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
              {vocabSearch ? `Hasil Pencarian Semua Bidang (${sectorVocab.length})` : `Kosakata Bidang ${activeSector.name} (${activeSector.vocab.length})`}
            </h2>
            <div className="relative w-full sm:w-auto sm:min-w-[260px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="ssw-vocab-search"
                name="ssw-vocab-search"
                type="text"
                value={vocabSearch}
                onChange={(e) => setVocabSearch(e.target.value)}
                placeholder={`Cari di seluruh ${TOTAL_SSW_VOCAB} istilah SSW…`}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs"
              />
            </div>
          </div>

          <SswVocabGrid
            items={sectorVocab}
            allSswVocab={allSswVocab}
            prefix={activeSector.id}
            sectorName={vocabSearch ? 'Hasil Pencarian' : activeSector.name}
            soundEnabled={soundEnabled}
            showRomaji={showRomaji}
            tts={tts}
          />
        </div>
      )}

      {tab === 'skilltest' && (
        <SswSkillQuizTab
          activeSector={activeSector}
          skillBest={ssw.skillBest}
          soundEnabled={soundEnabled}
          tts={tts}
          onSaveBest={onSaveSswSkillBest}
        />
      )}

      {tab === 'phrases' && (
        <div className="space-y-4">
          <SpeechSpeedBar
            compact
            rate={speechRate}
            onChangeRate={(r) => onUpdateSettings?.({ speechRate: r })}
            onTestSpeak={tts.speak}
            showRomaji={showRomaji}
            onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
          />
          <SswPhrasesTab
            activeSector={activeSector}
            showRomaji={showRomaji}
            speechRate={speechRate}
            soundEnabled={soundEnabled}
            tts={tts}
            onRecordVoice={onRecordVoice}
          />
        </div>
      )}

      {tab === 'interview' && (
        <div className="space-y-4">
          <SpeechSpeedBar
            compact
            rate={speechRate}
            onChangeRate={(r) => onUpdateSettings?.({ speechRate: r })}
            onTestSpeak={tts.speak}
            showRomaji={showRomaji}
            onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
          />
          <SswInterviewTab
            activeSector={activeSector}
            showRomaji={showRomaji}
            speechRate={speechRate}
            soundEnabled={soundEnabled}
            tts={tts}
            onRecordVoice={onRecordVoice}
          />
        </div>
      )}

      {tab === 'guide' && (
        <div className="space-y-4">
          <SpeechSpeedBar
            compact
            rate={speechRate}
            onChangeRate={(r) => onUpdateSettings?.({ speechRate: r })}
            onTestSpeak={tts.speak}
            showRomaji={showRomaji}
            onToggleRomaji={(val) => onUpdateSettings?.({ showRomaji: val })}
          />
          <SswWorkGuideTab tts={tts} />
        </div>
      )}

      {tab === 'checklist' && (
        <div className="space-y-6">
          <SswChecklistTab visibleGroups={visibleGroups} checks={ssw.checks} autoStatus={autoStatus} onToggleCheck={onToggleSswCheck} />

          <section className="space-y-3">
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-pine-600" /> Portal Resmi Ujian &amp; Buku Teks SSW
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <a href={activeSector.url} target="_blank" rel="noreferrer" className="rounded-2xl bg-pine-50 dark:bg-pine-950/40 border border-pine-300 dark:border-pine-700 p-4 flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-pine-600 text-white text-[10.5px] font-bold">Bidang Aktif • {activeSector.examBody}</span>
                  <div className="text-sm font-extrabold text-sumi dark:text-slate-100 mt-1.5">Portal Resmi SSW {activeSector.name} ({activeSector.jp})</div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Akses informasi ujian, jadwal, &amp; buku teks resmi bidang pilihanmu.</p>
                </div>
                <ExternalLink className="w-4 h-4 text-pine-600 shrink-0 mt-1" />
              </a>
              {SSW_OFFICIAL_LINKS.map((lk) => (
                <a key={lk.url} href={lk.url} target="_blank" rel="noreferrer" className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 p-4 shadow-soft hover:border-pine-500 flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded bg-pine-50 dark:bg-pine-950/60 text-pine-700 dark:text-pine-300 text-[10.5px] font-bold">{lk.badge}</span>
                    <div className="text-sm font-extrabold text-sumi dark:text-slate-100 mt-1.5">{lk.title}</div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{lk.desc}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-pine-600 shrink-0 mt-1" />
                </a>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
