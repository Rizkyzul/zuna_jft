import { kanaToRomaji } from './romaji.js';

const hasJp = (s = '') => /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(s);

function cleanCore(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[\s\u3000。、！？!?・….,'"「」『』（）()〜~ー\-]/g, '')
    .trim();
}

function tokenizeId(str = '') {
  const stop = new Set(['atau', 'dan', 'yang', 'di', 'ke', 'dari', 'pada', 'saat', 'dengan', 'untuk', 'adalah', 'ialah', 'yaitu', 'bisa', 'sudah', 'akan', 'juga', 'lagi', 'nya', 'tolong', 'beri', 'saya', 'kamu', 'dia', 'ia', 'mereka', 'dalam', 'sebagai', 'sedang', 'masih', 'lebih', 'itu', 'ini', 'bila', 'jika']);
  const tokens = String(str)
    .toLowerCase()
    .replace(/[^a-z0-9\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
  const meaningful = tokens.filter((t) => !stop.has(t));
  return meaningful.length > 0 ? meaningful : tokens;
}

/**
 * Pisahkan kunci jawaban PDF menjadi { coreAnswer, reason }.
 * Contoh:
 *   "おはようございます。 Bentuk lengkap lebih sopan kepada atasan."
 *   -> { coreAnswer: "おはようございます。", reason: "Bentuk lengkap lebih sopan kepada atasan." }
 *
 *   "すみません。ゆっくり おねがいします。ゆっくり berarti pelan-pelan."
 *   -> { coreAnswer: "すみません。ゆっくり おねがいします。", reason: "ゆっくり berarti pelan-pelan." }
 */
export function splitAnswerAndReason(rawKey = '') {
  const text = String(rawKey || '').trim();
  if (!text) return { coreAnswer: '', reason: '' };

  // Jika ada kalimat Jepang di awal diikuti kalimat penjelasan berbahasa Indonesia:
  // Cari titik Jepang/Latin terakhir sebelum kata penjelasan huruf Latin muncul.
  const sentences = text.match(/[^。.!?]+[。.!?…]*|.+$/g)?.map((s) => s.trim()).filter(Boolean) || [text];

  if (sentences.length <= 1) {
    return { coreAnswer: text, reason: '' };
  }

  // Untuk kunci yang dimulai dengan kalimat Jepang (Soal A/B dan sebagian C):
  // Gabungkan semua kalimat Jepang berturut-turut sebagai jawaban inti,
  // lalu sisanya sebagai alasan.
  if (hasJp(sentences[0]) && !/^[A-Za-z]/.test(sentences[0])) {
    // Cek kasus "たまご atau telur. たべません adalah bentuk negatif."
    if (/\s+atau\s+/i.test(sentences[0])) {
      return {
        coreAnswer: sentences[0],
        reason: sentences.slice(1).join(' '),
      };
    }
    let splitIdx = 1;
    while (splitIdx < sentences.length) {
      const s = sentences[splitIdx];
      // Kalimat dianggap bagian dari jawaban inti jika dominan Jepang & tidak ada kata Indonesia panjang
      const latinWords = s.match(/[a-zA-Z]{4,}/g) || [];
      if (hasJp(s) && latinWords.length === 0) {
        splitIdx += 1;
      } else {
        break;
      }
    }
    return {
      coreAnswer: sentences.slice(0, splitIdx).join(''),
      reason: sentences.slice(splitIdx).join(' '),
    };
  }

  // Kunci berbahasa Indonesia (umumnya Soal C & D):
  return {
    coreAnswer: sentences[0],
    reason: sentences.slice(1).join(' '),
  };
}

/**
 * Ekstrak bagian yang hilang bila pertanyaan mengandung "＿＿".
 * Mis. Q: "わたし ＿＿ リズキです。" & A: "わたしは リズキです。" -> ["は"]
 */
function extractBlankTargets(questionText = '', coreAnswer = '') {
  if (!questionText.includes('＿')) return [];
  const cleanQ = questionText
    .replace(/^[A-D]\s*\.\s*/i, '')
    .replace(/.*?(?=[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff])/s, '')
    .trim();
  const matchBlank = cleanQ.match(/([\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\s]{0,12})＿+([\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\s]{0,12})/);
  if (!matchBlank) return [];
  const before = cleanCore(matchBlank[1]);
  const after = cleanCore(matchBlank[2]);
  const ansNorm = cleanCore(coreAnswer);

  if (before && after) {
    const bIdx = ansNorm.indexOf(before);
    const aIdx = ansNorm.indexOf(after, bIdx + before.length);
    if (bIdx !== -1 && aIdx > bIdx + before.length) {
      return [ansNorm.slice(bIdx + before.length, aIdx)];
    }
  } else if (before) {
    const bIdx = ansNorm.indexOf(before);
    if (bIdx !== -1) {
      const tail = ansNorm.slice(bIdx + before.length);
      if (tail) return [tail];
    }
  }
  return [];
}

export function evaluateEssayAnswer({ keyLetter = 'A', userInput = '', rawKey = '', questionText = '' }) {
  const trimmed = String(userInput || '').trim();
  const { coreAnswer, reason } = splitAnswerAndReason(rawKey);
  const fallbackReason =
    reason ||
    (keyLetter === 'D'
      ? `Arti yang tepat untuk kalimat ini adalah: "${coreAnswer}".`
      : keyLetter === 'C'
      ? `Jawaban utama berdasarkan bukti di teks bacaan: "${coreAnswer}".`
      : `Bentuk ungkapan/pola yang paling sesuai untuk situasi ini adalah: "${coreAnswer}".`);

  if (!trimmed) {
    return {
      status: 'empty',
      coreAnswer,
      reason: fallbackReason,
      feedback: 'Tulis jawabanmu terlebih dahulu, lalu tekan tombol Periksa.',
    };
  }

  const userNorm = cleanCore(trimmed);
  const ansNorm = cleanCore(coreAnswer);
  const ansRomaji = cleanCore(kanaToRomaji(coreAnswer));

  // Pecah alternatif bila mengandung "atau" (contoh: "たまご atau telur" / "森さん atau Mori")
  const altParts = coreAnswer
    .replace(/[。.!?]+$/g, '')
    .split(/\s+atau\s+|,\s*|\s*\/\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);

  // 1. Cek kecocokan penuh (JP / Latin / Romaji)
  const exactMatch =
    userNorm === ansNorm ||
    (ansRomaji && userNorm === ansRomaji) ||
    altParts.some((p) => {
      const pNorm = cleanCore(p);
      const pRom = cleanCore(kanaToRomaji(p));
      return userNorm === pNorm || (pRom && userNorm === pRom);
    });

  if (exactMatch) {
    return {
      status: 'correct',
      coreAnswer,
      reason: fallbackReason,
      feedback: 'Benar! Jawabanmu sudah tepat.',
    };
  }

  // 2. Cek kecocokan bagian rumpang ("＿＿") untuk Soal A
  const blankTargets = extractBlankTargets(questionText, coreAnswer);
  if (
    blankTargets.some((bt) => {
      const btRom = cleanCore(kanaToRomaji(bt));
      return userNorm === bt || (btRom && userNorm === btRom);
    })
  ) {
    return {
      status: 'correct',
      coreAnswer,
      reason: fallbackReason,
      feedback: 'Benar! Kata/partikel pengisi bagian kosongnya tepat.',
    };
  }

  // 3. Cek kecocokan substring yang cukup kuat (untuk JP pendek / salah satu alternatif)
  if (
    (ansNorm.length >= 2 && userNorm.length >= 2 && (userNorm.includes(ansNorm) || (ansNorm.includes(userNorm) && userNorm.length >= Math.max(2, Math.floor(ansNorm.length * 0.7))))) ||
    altParts.some((p) => {
      const pNorm = cleanCore(p);
      return pNorm.length >= 2 && (userNorm.includes(pNorm) || (pNorm.includes(userNorm) && userNorm.length >= Math.max(3, Math.floor(pNorm.length * 0.7))));
    })
  ) {
    return {
      status: 'correct',
      coreAnswer,
      reason: fallbackReason,
      feedback: 'Benar! Inti jawabanmu sudah sesuai dengan kunci.',
    };
  }

  // 4. Cek kesamaan kata kunci bahasa Indonesia (Soal C & D)
  const expectedTokens = tokenizeId(coreAnswer);
  const userTokens = tokenizeId(trimmed);
  if (expectedTokens.length > 0 && userTokens.length > 0 && !hasJp(coreAnswer)) {
    let matched = 0;
    for (const et of expectedTokens) {
      if (userTokens.some((ut) => ut === et || ut.includes(et) || (ut.length >= 4 && et.includes(ut)))) {
        matched += 1;
      }
    }
    const ratio = matched / expectedTokens.length;
    if (ratio >= 0.75) {
      return {
        status: 'correct',
        coreAnswer,
        reason: fallbackReason,
        feedback: 'Benar! Arti jawabanmu sudah sesuai.',
      };
    }
    if (ratio >= 0.4) {
      return {
        status: 'partial',
        coreAnswer,
        reason: fallbackReason,
        feedback: 'Hampir benar — sebagian maksudmu sudah tepat, tapi masih perlu dilengkapi.',
      };
    }
  }

  // 5. Jika mirip secara romaji (mis. beda 1-2 karakter atau ada spasi/partikel beda)
  if (ansRomaji.length >= 4 && userNorm.length >= 3) {
    const overlap =
      ansRomaji.includes(userNorm) || userNorm.includes(ansRomaji);
    if (overlap) {
      return {
        status: 'partial',
        coreAnswer,
        reason: fallbackReason,
        feedback: 'Hampir benar — bacaan/bagiannya sudah mendekati kunci.',
      };
    }
  }

  return {
    status: 'wrong',
    coreAnswer,
    reason: fallbackReason,
    feedback: 'Belum tepat — cek jawaban yang benar dan alasannya di bawah.',
  };
}
