import { useCallback, useEffect, useRef, useState } from 'react';

const getRecognitionCtor = () => {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
};

const ERROR_MESSAGES = {
  'not-allowed': 'Izin mikrofon ditolak. Aktifkan izin mikrofon di pengaturan browser.',
  'service-not-allowed': 'Layanan pengenalan suara diblokir di browser ini.',
  'no-speech': 'Tidak terdengar, coba ucapkan sedikit lebih jelas atau dekat ke mikrofon.',
  'audio-capture': 'Mikrofon tidak ditemukan atau sedang dipakai aplikasi lain.',
  network: 'Gangguan jaringan saat memproses suara.',
  aborted: 'Rekaman dibatalkan.',
};

export function useSpeechRecognition({ lang = 'ja-JP', onResult } = {}) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const [liveTranscript, setLiveTranscript] = useState('');
  const isSupported = Boolean(getRecognitionCtor());
  const recRef = useRef(null);
  const onResultRef = useRef(onResult);
  const submittedRef = useRef(false);
  const interimRef = useRef([]);

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  const stop = useCallback(() => {
    const rec = recRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {
        // ignore
      }
    }
  }, []);

  const abort = useCallback(() => {
    const rec = recRef.current;
    recRef.current = null;
    if (rec) {
      try {
        rec.abort();
      } catch {
        // ignore
      }
    }
    setIsListening(false);
  }, []);

  const start = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      setError('Browser ini belum mendukung pengenalan suara. Gunakan ketik atau baca keras-keras.');
      return false;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    abort();
    setError(null);
    setLiveTranscript('');
    submittedRef.current = false;
    interimRef.current = [];

    const rec = new Ctor();
    rec.lang = lang;
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 4;

    rec.onstart = () => setIsListening(true);
    rec.onresult = (e) => {
      const finals = [];
      const interims = [];
      for (let i = 0; i < e.results.length; i += 1) {
        const res = e.results[i];
        for (let j = 0; j < res.length; j += 1) {
          const t = res[j]?.transcript?.trim();
          if (!t) continue;
          if (res.isFinal) {
            if (!finals.includes(t)) finals.push(t);
          } else if (!interims.includes(t)) {
            interims.push(t);
          }
        }
      }
      if (interims.length) {
        interimRef.current = interims;
        setLiveTranscript(interims[0]);
      }
      if (finals.length && !submittedRef.current) {
        submittedRef.current = true;
        setLiveTranscript(finals[0]);
        onResultRef.current?.([...finals, ...interims]);
      }
    };
    rec.onerror = (e) => {
      if (e.error === 'no-speech' && interimRef.current.length && !submittedRef.current) {
        submittedRef.current = true;
        onResultRef.current?.(interimRef.current);
        return;
      }
      if (e.error !== 'aborted') {
        setError(ERROR_MESSAGES[e.error] || 'Gagal memproses suara, coba lagi.');
      }
    };
    rec.onend = () => {
      if (recRef.current === rec) recRef.current = null;
      setIsListening(false);
      if (!submittedRef.current && interimRef.current.length) {
        submittedRef.current = true;
        onResultRef.current?.(interimRef.current);
      }
    };

    recRef.current = rec;
    try {
      rec.start();
      return true;
    } catch {
      recRef.current = null;
      setIsListening(false);
      setError('Mikrofon belum siap. Silakan coba lagi.');
      return false;
    }
  }, [lang, abort]);

  useEffect(() => abort, [abort]);

  return { isSupported, isListening, error, liveTranscript, start, stop, abort, clearError: () => setError(null) };
}
