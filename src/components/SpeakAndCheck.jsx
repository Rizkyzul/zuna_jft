import { useState } from 'react';
import { Volume2, Mic, Square, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition.js';
import { checkSpeechOrTypedAnswer } from '../lib/srs.js';
import { playDing, playWrongTone } from '../lib/soundEffects.js';

export function SpeakAndCheck({
  targetJp,
  targetReading,
  speechRate = 0.9,
  soundEnabled = true,
  onSpeak,
  onSuccess,
}) {
  const [status, setStatus] = useState(null); // null | { ok, heard }
  const expected = [targetJp, targetReading].filter(Boolean);

  const rec = useSpeechRecognition({
    lang: 'ja-JP',
    onResult: (alts) => {
      const matched = alts.some((a) => checkSpeechOrTypedAnswer(a, expected));
      setStatus({ ok: matched, heard: alts[0] || '' });
      if (matched) {
        if (soundEnabled) playDing();
        onSuccess?.();
      } else if (soundEnabled) {
        playWrongTone();
      }
    },
  });

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onSpeak?.(targetReading || targetJp, speechRate)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-xs font-bold text-pine-700 dark:text-pine-300 hover:bg-pine-50 dark:hover:bg-pine-950/50 transition-colors"
        >
          <Volume2 className="w-4 h-4" />
          Dengar ({Number(speechRate).toFixed(2).replace(/\.00$/, '.0')}×)
        </button>

        <button
          type="button"
          onClick={() => onSpeak?.(targetReading || targetJp, 0.55)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-pine-50 dark:bg-pine-950/60 border border-pine-200 dark:border-pine-800 text-xs font-bold text-pine-800 dark:text-pine-200 hover:bg-pine-100 transition-colors"
          title="Putar jauh lebih lambat agar jelas per suku kata"
        >
          <Volume2 className="w-3.5 h-3.5" />
          Pelan (0.55×)
        </button>

        <button
          type="button"
          onClick={() => {
            setStatus(null);
            if (rec.isListening) rec.stop();
            else rec.start();
          }}
          className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white transition-all ${
            rec.isListening
              ? 'bg-vermilion-500 shadow-md shadow-vermilion-500/30'
              : 'bg-pine-600 hover:bg-pine-700'
          }`}
        >
          {rec.isListening ? <Square className="w-3.5 h-3.5 fill-current" /> : <Mic className="w-4 h-4" />}
          <span>{rec.isListening ? 'Berhenti' : 'Latih Ucap (Mic)'}</span>
        </button>

        {rec.isListening && (
          <span className="text-xs font-semibold text-vermilion-600 dark:text-vermilion-300 animate-pulse">
            {rec.liveTranscript ? `Terdengar: "${rec.liveTranscript}"` : 'Mendengarkan… ucapkan sekarang'}
          </span>
        )}
      </div>

      {rec.error && (
        <p className="text-xs font-medium text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {rec.error}
        </p>
      )}

      {status && (
        <div
          className={`rounded-xl px-3 py-2 text-xs font-semibold flex items-start gap-2 ${
            status.ok
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
              : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800'
          }`}
        >
          {status.ok ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          )}
          <span>
            {status.ok
              ? `Mantap! Terdengar: "${status.heard}"`
              : `Terdengar "${status.heard}". Coba ulangi perlahan, atau bandingkan dengan tombol Dengar Contoh (dikte browser kadang menulis kanji berbeda).`}
          </span>
        </div>
      )}
    </div>
  );
}
