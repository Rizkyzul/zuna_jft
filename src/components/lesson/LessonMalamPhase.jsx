import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Headphones,
  PenTool,
  Volume2,
} from 'lucide-react';
import { kanaToRomaji } from '../../lib/romaji.js';
import { SpeakAndCheck } from '../SpeakAndCheck.jsx';
import { EssayFeedback } from '../EssayFeedback.jsx';

export function LessonMalamPhase({
  lesson,
  sched,
  checks,
  draft,
  settings,
  showRomaji,
  checkedEssay,
  tts,
  onToggleStep,
  onDraftChange,
  onCheckEssay,
  onRecordVoice,
  onPrevPhase,
  onNextPhase,
}) {
  return (
    <div className="space-y-4">
      {/* Step 4: Menyimak IRODORI */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <button
          type="button"
          onClick={() => onToggleStep('step4')}
          className="flex items-start gap-2.5 text-left"
        >
          {checks.step4 ? (
            <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
          ) : (
            <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
              Langkah 4 • {sched?.step4 || '19.00–19.45 WIB'}
            </span>
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
              Dengarkan &amp; Jawab (IRODORI)
            </h2>
          </div>
        </button>

        {/* Panduan Ramah Pemula Cara Pakai IRODORI */}
        <div className="rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800 p-4 space-y-2.5 text-xs sm:text-sm">
          <div className="font-extrabold text-sky-900 dark:text-sky-200">
            Bingung membuka situs IRODORI? Ikuti 4 langkah mudah ini:
          </div>
          <ol className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
            <li>
              <strong>Apa itu IRODORI?</strong> Buku &amp; audio belajar bahasa Jepang resmi <em>gratis</em> dari The Japan Foundation.
            </li>
            <li>
              Klik <strong>&ldquo;Versi Indonesia&rdquo;</strong> jika butuh terjemahan bahasa Indonesia → pilih tingkat{' '}
              <strong>{lesson.levelLabel}</strong> → cari <strong>Bab {lesson.chapterLabel}</strong>.
            </li>
            <li>
              Klik <strong>&ldquo;Soal Bab&rdquo;</strong> untuk melihat gambar/naskah soal (bila terbuka di halaman 1/sampul, gulir ke nomor halaman yang tertulis di tombol).
            </li>
            <li>
              Klik <strong>&ldquo;Audio Bab&rdquo;</strong> lalu cari tombol <strong>MP3</strong> sesuai kode merah di bawah. Di pemutar audio browser, kamu bisa tekan ikon ⋮ / kecepatan untuk memperlambat audio (mis. 0.75×).
            </li>
          </ol>
          <div className="text-[11px] font-semibold text-sky-800/80 dark:text-sky-300/80 pt-1">
            Arti kode buku: <strong>X</strong> = Pemula (A1) • <strong>Y</strong> = Dasar 1 (A2) • <strong>Z</strong> = Dasar 2 (A2).
            Contoh <code>{lesson.level === 'pemula' ? 'X' : lesson.level === 'dasar1' ? 'Y' : 'Z'} {lesson.listening.blocks[0]?.audioCodes?.split(' ')[0] || '01-01'}</code> = Bab {lesson.listening.blocks[0]?.chapter || 1}, trek rekaman tersebut.
          </div>
        </div>

        <div className="space-y-3">
          {lesson.listening.blocks.map((b, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-sumi dark:text-slate-100">
                  <Headphones className="w-4 h-4 text-vermilion-500" />
                  {lesson.levelLabel} • Bab {b.chapter}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-vermilion-50 dark:bg-vermilion-950/60 border border-vermilion-200 dark:border-vermilion-800 text-xs font-extrabold text-vermilion-700 dark:text-vermilion-300">
                  Audio: {b.audioCodes}
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {b.instruction}
              </p>
              <div className="flex flex-wrap gap-2">
                {b.pdfUrl && (
                  <a href={b.pdfUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-900 dark:bg-slate-100 text-white dark:text-navy-900 text-xs font-bold hover:opacity-90">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Soal Bab {b.pdfPageLabel ? `(${b.pdfPageLabel})` : ''}
                  </a>
                )}
                {b.audioUrl && (
                  <a href={b.audioUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-vermilion-500 hover:bg-vermilion-600 text-white text-xs font-bold">
                    <Headphones className="w-3.5 h-3.5" />
                    Audio Bab {b.chapter}
                  </a>
                )}
                {b.idPortalUrl && (
                  <a href={b.idPortalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-paper-darkCard border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Versi Indonesia
                  </a>
                )}
              </div>
            </div>
          ))}

          {lesson.listening.reserveForFriday?.length > 0 && (
            <div className="rounded-xl bg-amberwarm-50 dark:bg-amber-950/30 border border-amberwarm-200 dark:border-amber-900/60 px-3.5 py-2.5 flex items-start gap-2 text-xs text-amberwarm-700 dark:text-amber-300 font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Sisakan kode ini untuk Tes Jumat (jangan didengar dulu):{' '}
                <strong>{lesson.listening.reserveForFriday.join(', ')}</strong>
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Step 5: Baca & Tandai Bukti (Soal C) */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-3">
        <button
          type="button"
          onClick={() => onToggleStep('step5')}
          className="flex items-start gap-2.5 text-left"
        >
          {checks.step5 ? (
            <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
          ) : (
            <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
              Langkah 5 • {sched?.step5 || '19.55–20.30 WIB'}
            </span>
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
              Baca &amp; Tandai Buktinya (Soal C)
            </h2>
          </div>
        </button>

        <p className="text-sm font-bold text-sumi dark:text-slate-100">C. {lesson.reading.question}</p>

        <div className="rounded-xl bg-pine-50/70 dark:bg-pine-950/35 border border-pine-200 dark:border-pine-800 p-4 space-y-2">
          {lesson.reading.passageLines.map((ln, idx) => (
            <div key={idx} className="flex items-start justify-between gap-2">
              <p className="jp text-base sm:text-lg font-semibold text-sumi dark:text-slate-50 leading-relaxed">
                {ln}
              </p>
              <button
                type="button"
                onClick={() => tts.speak(ln)}
                className="shrink-0 h-8 w-8 rounded-lg bg-white dark:bg-paper-darkCard border border-pine-200 dark:border-pine-700 text-pine-700 dark:text-pine-300 inline-flex items-center justify-center"
                aria-label="Dengar bacaan"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <textarea
            id={`day-${lesson.day}-draft-c`}
            name={`day-${lesson.day}-draft-c`}
            rows={2}
            value={draft.c || ''}
            onChange={(e) => onDraftChange('c', e.target.value)}
            placeholder="Jawabanmu dalam bahasa Indonesia…"
            className="w-full rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm"
          />
          <textarea
            id={`day-${lesson.day}-draft-evidence`}
            name={`day-${lesson.day}-draft-evidence`}
            rows={2}
            value={draft.evidence || ''}
            onChange={(e) => onDraftChange('evidence', e.target.value, false)}
            placeholder="Salin kata bukti dari teks Jepang…"
            className="jp w-full rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onCheckEssay('c')}
            className="px-3.5 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
          >
            Periksa Jawaban C
          </button>
        </div>
        <EssayFeedback result={checkedEssay.c} showRomaji={showRomaji} onSpeak={tts.speak} />
      </section>

      {/* Step 6: Tulis & Rekam Suara (Soal D) */}
      <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 shadow-soft p-5 space-y-4">
        <button
          type="button"
          onClick={() => onToggleStep('step6')}
          className="flex items-start gap-2.5 text-left"
        >
          {checks.step6 ? (
            <CheckCircle2 className="w-5 h-5 text-pine-600 shrink-0 mt-0.5" />
          ) : (
            <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine-700 dark:text-pine-300">
              Langkah 6 • {sched?.step6 || '20.30–21.00 WIB'}
            </span>
            <h2 className="text-base font-extrabold text-sumi dark:text-slate-100">
              Tulis &amp; Rekam Suaramu (Soal D)
            </h2>
          </div>
        </button>

        <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-700 p-3.5 text-sm text-slate-700 dark:text-slate-300 flex gap-2.5">
          <PenTool className="w-4 h-4 text-pine-600 shrink-0 mt-0.5" />
          <span>{lesson.writing.task}</span>
        </div>

        <div className="rounded-xl bg-navy-900 text-white p-4 space-y-3">
          <div className="text-xs font-bold text-pine-300">D. {lesson.writing.instruction}</div>
          <div className="jp text-xl sm:text-2xl font-bold tracking-wide">
            {lesson.writing.sentenceJp}
          </div>
          {showRomaji && (
            <div className="text-xs font-semibold text-amber-200 italic">
              {kanaToRomaji(lesson.writing.sentenceJp)}
            </div>
          )}
          <SpeakAndCheck
            targetJp={lesson.writing.sentenceJp}
            targetReading={lesson.writing.sentenceJp}
            speechRate={settings?.speechRate || 0.9}
            soundEnabled={settings?.soundEnabled !== false}
            onSpeak={tts.speak}
            onSuccess={onRecordVoice}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            id={`day-${lesson.day}-draft-d`}
            name={`day-${lesson.day}-draft-d`}
            type="text"
            value={draft.d || ''}
            onChange={(e) => onDraftChange('d', e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onCheckEssay('d');
            }}
            placeholder="Arti kalimat D menurutmu…"
            className="w-full sm:flex-1 sm:min-w-[200px] rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => onCheckEssay('d')}
            className="px-4 py-2 rounded-xl bg-pine-600 hover:bg-pine-700 text-white text-xs font-bold"
          >
            Periksa Jawaban D
          </button>
        </div>
        <EssayFeedback result={checkedEssay.d} showRomaji={showRomaji} onSpeak={tts.speak} />

        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={onPrevPhase}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Sesi {sched?.s1Period || 'Siang'}
          </button>
          <button
            type="button"
            onClick={onNextPhase}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pine-600 hover:bg-pine-700 text-white font-bold text-sm"
          >
            Periksa A–D &amp; Tes Singkat <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
