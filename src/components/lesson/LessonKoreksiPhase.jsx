import { BookOpen, CheckCircle2, ExternalLink, Eye, EyeOff } from 'lucide-react';
import { ALL_VOCAB } from '../../data/curriculum.js';
import { evaluateEssayAnswer } from '../../lib/essayValidator.js';
import { EssayFeedback } from '../EssayFeedback.jsx';
import { QuickTestWidget } from '../QuickTestWidget.jsx';

export function LessonKoreksiPhase({
  lesson,
  draft,
  settings,
  showRomaji,
  revealedKeys,
  checkedEssay,
  tts,
  onCheckAllEssays,
  onToggleRevealKey,
  onToggleRevealAll,
  onReviewVocab,
  onCompleteDay,
}) {
  const allOpen = ['a', 'b', 'c', 'd'].every((k) => revealedKeys[k]);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
            Kunci Jawaban Soal A–D
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onCheckAllEssays}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Nilai Semua A–D
            </button>
            <button
              type="button"
              onClick={onToggleRevealAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-paper-darkElev text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              {allOpen ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Tutup Semua
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" /> Buka Semua Kunci
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { key: 'a', label: 'A', ans: lesson.answers.a, q: lesson.grammar.questionA },
            { key: 'b', label: 'B', ans: lesson.answers.b, q: lesson.grammar.questionB },
            { key: 'c', label: 'C', ans: lesson.answers.c, q: lesson.reading.question },
            { key: 'd', label: 'D', ans: lesson.answers.d, q: lesson.writing.instruction },
          ].map((item) => {
            const open = Boolean(revealedKeys[item.key]);
            return (
              <div
                key={item.key}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-paper-darkElev p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-pine-700 dark:text-pine-300">
                    Kunci Soal {item.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleRevealKey(item.key)}
                    className="text-xs font-bold text-slate-500 hover:text-pine-700"
                  >
                    {open ? 'Tutup' : 'Lihat'}
                  </button>
                </div>
                {draft[item.key] && (
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Jawabanmu:{' '}
                    <span className="jp font-semibold text-sumi dark:text-slate-200">
                      {draft[item.key]}
                    </span>
                  </div>
                )}
                {checkedEssay[item.key] ? (
                  <EssayFeedback result={checkedEssay[item.key]} showRomaji={showRomaji} onSpeak={tts.speak} />
                ) : open ? (
                  <EssayFeedback
                    result={evaluateEssayAnswer({
                      keyLetter: item.label,
                      userInput: draft[item.key] || '',
                      rawKey: item.ans,
                      questionText: item.q,
                    })}
                    showRomaji={showRomaji}
                    onSpeak={tts.speak}
                  />
                ) : (
                  <div className="text-xs italic text-slate-400">
                    Ketuk &ldquo;Lihat&rdquo; atau &ldquo;Nilai Semua A–D&rdquo; untuk melihat hasil &amp; alasannya.
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {(lesson.answers.irodoriKeys.length > 0 || lesson.answers.worksheets.length > 0) && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Kunci IRODORI &amp; Latihan Tata Bahasa Tambahan:
            </div>
            <div className="flex flex-wrap gap-2">
              {lesson.answers.irodoriKeys.map((lk, i) => (
                <a
                  key={i}
                  href={lk.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pine-50 dark:bg-pine-950/50 border border-pine-200 dark:border-pine-800 text-xs font-bold text-pine-700 dark:text-pine-300"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {lk.label} {lk.page ? `• ${lk.page}` : ''}
                </a>
              ))}
              {lesson.answers.worksheets.map((lk, i) => (
                <a
                  key={`ws-${i}`}
                  href={lk.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {lk.label} {lk.page ? `• ${lk.page}` : ''}
                </a>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5">
        <QuickTestWidget
          day={lesson.day}
          items={lesson.quickTest}
          allVocab={ALL_VOCAB}
          soundEnabled={settings?.soundEnabled !== false}
          onSpeak={tts.speak}
          onReviewVocab={onReviewVocab}
          onComplete={(score, total) => onCompleteDay(lesson.day, score, total)}
        />
      </section>
    </div>
  );
}
