import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { makeVocabKey } from '../../lib/srs.js';
import { kanaToRomaji } from '../../lib/romaji.js';
import { EssayFeedback } from '../EssayFeedback.jsx';
import { VocabIllustration } from '../VocabIllustration.jsx';

export function LessonSiangPhase({
  lesson,
  sched,
  checks,
  draft,
  vocabStats,
  dueSrsCount,
  hideMode,
  revealVocab,
  showReadingDefault,
  showRomaji,
  checkedEssay,
  tts,
  onToggleStep,
  onSetHideMode,
  onToggleRevealVocab,
  onReviewVocab,
  onDraftChange,
  onCheckEssay,
  onNextPhase,
}) {
  return (
    <div className="space-y-4">
      {/* Step 1: Ulang dari ingatan */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleStep('step1')}
            className="flex items-start gap-2.5 text-left"
          >
            {checks.step1 ? (
              <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
            ) : (
              <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            )}
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                Langkah 1 • {sched?.step1 || '13.00–13.20 WIB'}
              </span>
              <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                Ulang dari Ingatan
              </h2>
            </div>
          </button>
          {dueSrsCount > 0 && (
            <Link
              to="/kosakata?filter=due"
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amberwarm-100 text-amberwarm-700 text-[11px] font-bold hover:underline"
            >
              <Sparkles className="w-3 h-3" />
              {dueSrsCount} jatuh tempo
            </Link>
          )}
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-7">
          {lesson.step1Review}
        </p>
      </section>

      {/* Step 2: 10 Kosakata & Ungkapan */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleStep('step2')}
            className="flex items-start gap-2.5 text-left"
          >
            {checks.step2 ? (
              <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
            ) : (
              <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            )}
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
                Langkah 2 • {sched?.step2 || '13.20–14.00 WIB'}
              </span>
              <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
                Hafalkan 10 Kata &amp; Ungkapan
              </h2>
            </div>
          </button>

          <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-paper-darkElev">
            {[
              { id: 'none', label: 'Semua' },
              { id: 'meaning', label: 'Tutup Arti' },
              { id: 'jp', label: 'Tutup JP' },
              { id: 'reading', label: 'Tutup Kana' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onSetHideMode(m.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  hideMode === m.id
                    ? 'bg-white dark:bg-paper-darkCard text-pine-700 dark:text-pine-300 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {lesson.vocab.map((v, idx) => {
            const vKey = makeVocabKey(lesson.day, v.jp);
            const st = vocabStats?.[vKey];
            const isHard = Boolean(st?.hardFlag);
            const isOpen = Boolean(revealVocab[idx]);
            const hideMeaning = hideMode === 'meaning' && !isOpen;
            const hideJp = hideMode === 'jp' && !isOpen;
            const hideReading = (hideMode === 'reading' || !showReadingDefault) && !isOpen;

            return (
              <div
                key={`${lesson.day}-${idx}`}
                onClick={() => {
                  if (hideMode !== 'none') onToggleRevealVocab(idx);
                }}
                className={`rounded-xl border p-3 flex items-center justify-between gap-2.5 transition-colors ${
                  hideMode !== 'none' ? 'cursor-pointer' : ''
                } ${
                  isHard
                    ? 'bg-amberwarm-50/70 dark:bg-amber-950/25 border-amberwarm-200 dark:border-amber-800/70'
                    : 'bg-slate-50/70 dark:bg-paper-darkElev/80 border-slate-200/80 dark:border-slate-700/80'
                }`}
              >
                <VocabIllustration item={v} size="sm" hideMotif={hideJp} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="jp text-base font-bold text-sumi dark:text-slate-50">
                      {hideJp ? '•••••' : v.jp}
                    </span>
                    {v.hasKanji && !hideJp && (
                      <span className="jp text-xs font-medium text-pine-700 dark:text-pine-300">
                        {hideReading ? '•••' : v.reading}
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                    {hideMeaning ? 'Ketuk untuk lihat arti' : v.meaning}
                  </div>
                  {showRomaji && !hideJp && !hideMeaning && (
                    <div className="text-[11px] font-semibold text-amberwarm-700 dark:text-amber-300 mt-0.5 italic">
                      {kanaToRomaji(v.reading || v.jp)}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      tts.speak(v.reading || v.jp);
                    }}
                    className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-pine-700 dark:text-pine-300 hover:bg-pine-50"
                    aria-label={`Putar pelafalan ${v.jp}`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onReviewVocab(vKey, isHard ? 'good' : 'hard');
                    }}
                    className={`px-2 h-8 rounded-lg text-[10.5px] font-bold border transition-colors ${
                      isHard
                        ? 'bg-amberwarm-600 text-white border-amberwarm-600'
                        : 'bg-white dark:bg-paper-darkCard text-slate-500 border-slate-200 dark:border-slate-700 hover:text-amberwarm-700'
                    }`}
                    title="Tandai sulit agar diulang besok"
                  >
                    {isHard ? 'Sulit ★' : 'Sulit'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-between items-center gap-2 text-xs pt-1">
          <span className="text-slate-500 dark:text-slate-400">
            {sched?.breakSiang || '14.00–14.10 WIB'}: Istirahat sejenak sebelum masuk pola kalimat.
          </span>
          <Link
            to={`/kosakata?day=${lesson.day}`}
            className="font-bold text-pine-700 dark:text-pine-300 hover:underline"
          >
            Latih 10 kata ini di Flashcard / Suara →
          </Link>
        </div>
      </section>

      {/* Step 3: Pola Kalimat + Soal A & B */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <button
          type="button"
          onClick={() => onToggleStep('step3')}
          className="flex items-start gap-2.5 text-left"
        >
          {checks.step3 ? (
            <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
          ) : (
            <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
              Langkah 3 • {sched?.step3 || '14.10–14.55 WIB'}
            </span>
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100 jp">
              {lesson.grammar.heading}
            </h2>
          </div>
        </button>

        <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {lesson.grammar.exampleJp && (
            <div className="rounded-xl bg-pine-50 dark:bg-pine-950/40 border border-pine-200 dark:border-pine-800 p-4 flex items-start justify-between gap-3">
              <div>
                <div className="jp text-lg font-bold text-pine-900 dark:text-pine-100">
                  {lesson.grammar.exampleJp}
                </div>
                <div className="text-xs sm:text-sm text-pine-800/80 dark:text-pine-200/80 mt-1">
                  {lesson.grammar.exampleId}
                </div>
              </div>
              <button
                type="button"
                onClick={() => tts.speak(lesson.grammar.exampleJp)}
                className="shrink-0 h-9 w-9 rounded-xl bg-white dark:bg-paper-darkCard border border-pine-200 dark:border-pine-700 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center"
                aria-label="Dengar contoh kalimat"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {lesson.grammar.bodyLines
            .filter((ln) => ln !== lesson.grammar.exampleJp && ln !== lesson.grammar.exampleId)
            .map((ln, i) => (
              <p key={i} className="jp">
                {ln}
              </p>
            ))}
        </div>

        {/* Pintasan Step Bekal Terkait */}
        <div className="rounded-xl bg-amberwarm-50 dark:bg-amber-950/25 border border-amberwarm-200 dark:border-amber-900/60 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-amberwarm-700 dark:text-amber-300">
            Butuh step dasar pendamping? Buka latihan terpandu:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {lesson.day <= 9 && (
              <Link to="/bekal?tab=katakana" className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100">
                Step Katakana →
              </Link>
            )}
            <Link to="/bekal?tab=partikel" className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100">
              Step &amp; Kuis Partikel →
            </Link>
            {(lesson.day >= 7 || lesson.pattern?.includes('jumlah') || lesson.pattern?.includes('から')) && (
              <Link to="/bekal?tab=angka" className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100">
                Step Angka &amp; Jam →
              </Link>
            )}
            {lesson.day >= 12 && (
              <Link to="/bekal?tab=katakerja" className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100">
                Step Kata Kerja て/た/ない →
              </Link>
            )}
            {lesson.day >= 23 && (
              <Link to="/bekal?tab=katasifat" className="px-2.5 py-1 rounded-lg bg-white dark:bg-paper-darkCard border border-amberwarm-200 dark:border-amber-800 font-bold text-amberwarm-700 dark:text-amber-300 hover:bg-amberwarm-100">
                Step Kata Sifat い/な →
              </Link>
            )}
          </div>
        </div>

        {/* Soal A & B */}
        <div className="grid gap-3 sm:grid-cols-2 pt-2">
          {[
            { key: 'a', label: 'Soal A', text: lesson.grammar.questionA },
            { key: 'b', label: 'Soal B', text: lesson.grammar.questionB },
          ].map((q) => (
            <div
              key={q.key}
              className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-3.5 space-y-2"
            >
              <div className="text-xs font-extrabold text-pine-700 dark:text-pine-300">
                {q.label}
              </div>
              <p className="jp text-sm font-medium text-sumi dark:text-slate-100">{q.text}</p>
              <textarea
                id={`day-${lesson.day}-draft-${q.key}`}
                name={`day-${lesson.day}-draft-${q.key}`}
                rows={2}
                value={draft[q.key] || ''}
                onChange={(e) => onDraftChange(q.key, e.target.value)}
                placeholder="Tulis jawabanmu (Jepang atau romaji)…"
                className="jp w-full rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onCheckEssay(q.key)}
                  className="px-3 py-1.5 rounded-lg bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
                >
                  Periksa Jawaban {q.label.slice(-1)}
                </button>
              </div>
              <EssayFeedback result={checkedEssay[q.key]} showRomaji={showRomaji} onSpeak={tts.speak} />
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onNextPhase}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white font-bold text-sm"
          >
            <span>Lanjut Sesi {sched?.s2Period || 'Malam'} <ArrowRight className="w-4 h-4" /></span>
          </button>
        </div>
      </section>
    </div>
  );
}
