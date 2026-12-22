import { useCallback, useEffect, useState } from 'react';

export function useSpeechSynthesis({ rate = 0.9 } = {}) {
  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  const [voices, setVoices] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!isSupported) return undefined;
    const loadVoices = () => {
      try {
        setVoices(window.speechSynthesis.getVoices() || []);
      } catch {
        setVoices([]);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
  }, [isSupported]);

  const pickJapaneseVoice = useCallback(() => {
    if (!voices.length) return null;
    const exact = voices.find((v) => v.lang?.toLowerCase() === 'ja-jp');
    if (exact) return exact;
    return voices.find((v) => v.lang?.toLowerCase().startsWith('ja')) || null;
  }, [voices]);

  const cancel = useCallback(() => {
    if (!isSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text, customRate) => {
      if (!isSupported || !text) return false;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ja-JP';
        u.rate = Math.min(1.4, Math.max(0.45, customRate ?? rate));
        const jaVoice = pickJapaneseVoice();
        if (jaVoice) u.voice = jaVoice;
        u.onstart = () => setIsSpeaking(true);
        u.onend = () => setIsSpeaking(false);
        u.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(u);
        return true;
      } catch {
        setIsSpeaking(false);
        return false;
      }
    },
    [isSupported, rate, pickJapaneseVoice]
  );

  useEffect(() => cancel, [cancel]);

  return {
    isSupported,
    isSpeaking,
    hasJapaneseVoice: Boolean(pickJapaneseVoice()),
    speak,
    cancel,
  };
}
