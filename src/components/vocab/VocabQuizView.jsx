import { CheckCircle2 } from 'lucide-react';
import { SpeakAndCheck } from '../SpeakAndCheck.jsx';
import { JapaneseKeyboardHelp } from '../JapaneseKeyboardHelp.jsx';
import { VocabIllustration } from '../VocabIllustration.jsx';

export function VocabQuizView({
  activeCard, safeIdx, total, typedAns, setTypedAns, quizFeedback, speechRate, soundEnabled, tts,
  onCheckTyped, onVoiceSuccess, onNext,
}) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-800 shadow-soft p-6 space-y-5">
      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
        <span>Soal {safeIdx + 1} / {total}</span>
        <JapaneseKeyboardHelp compact />
      </div>

      <div className="text-center py-3">
        <VocabIllustration item={activeCard} size="lg" hideMotif={!quizFeedback} className="mx-auto mb-2.5" />
        <div className="text-xs font-bold uppercase tracking-wider text-pine-700 dark:text-pine-300">Ucapkan atau ketik bahasa Jepangnya:</div>
        <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-sumi dark:text-slate-50">{activeCard.meaning}</div>
      </div>

      <div className="flex gap-2">
        <input
          id="vocab-quiz-input"
          name="vocab-quiz-input"
          type="text"
          value={typedAns}
          onChange={(e) => setTypedAns(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !quizFeedback) onCheckTyped(); }}
          placeholder="Ketik hiragana / kanji…"
          className="jp flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 text-base"
        />
        <button type="button" onClick={onCheckTyped} className="px-5 py-3 rounded-xl bg-pine-600 hover:bg-pine-700 text-white font-bold text-sm">Cek</button>
      </div>

      <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
        <SpeakAndCheck
          targetJp={activeCard.jp}
          targetReading={activeCard.reading}
          speechRate={speechRate}
          soundEnabled={soundEnabled}
          onSpeak={tts.speak}
          onSuccess={onVoiceSuccess}
        />
      </div>

      {quizFeedback && (
        <div className={`rounded-xl p-4 flex items-center justify-between gap-3 ${quizFeedback === 'ok' ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800' : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800'}`}>
          <div>
            <div className="text-xs font-extrabold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {quizFeedback === 'ok' ? 'Benar! Lanjut mantap.' : 'Perlu diulang — dijadwalkan besok.'}
            </div>
            <div className="jp text-lg font-bold mt-0.5">{activeCard.jp} {activeCard.hasKanji && <span className="text-sm font-medium opacity-80">({activeCard.reading})</span>}</div>
          </div>
          <button type="button" onClick={onNext} className="px-4 py-2 rounded-xl bg-navy-900 dark:bg-slate-100 text-white dark:text-navy-900 text-xs font-bold">Berikutnya →</button>
        </div>
      )}
    </div>
  );
}
