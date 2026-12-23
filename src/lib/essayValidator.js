import { kanaToRomaji } from './romaji.js';

const hasJp = (s = '') => /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(s);
const hasLatin = (s = '') => /[a-zA-Z]{2,}/.test(s);

const ID_STOPWORDS = new Set([
  'atau', 'dan', 'yang', 'di', 'ke', 'dari', 'pada', 'saat', 'dengan', 'untuk',
  'adalah', 'ialah', 'yaitu', 'bisa', 'sudah', 'akan', 'juga', 'lagi', 'nya',
  'tolong', 'beri', 'saya', 'kamu', 'dia', 'ia', 'mereka', 'dalam', 'sebagai',
  'sedang', 'masih', 'lebih', 'itu', 'ini', 'bila', 'jika', 'berasal', 'penutur',
  'menjadi', 'oleh', 'karena', 'bahwa', 'tersebut', 'nya', 'saja', 'secara',
]);

function normalizeNumbers(str = '') {
  return String(str).replace(/(\d)[.,](\d{3})\b/g, '$1$2');
}

function cleanCore(str = '') {
  return normalizeNumbers(str)
    .toLowerCase()
    .replace(/[\s\u3000。、！？!?・….,'"「」『』（）()〜~ー\-]/g, '')
    .trim();
}

function expandTokenVariants(token = '') {
  const clean = normalizeNumbers(token).toLowerCase().trim();
  if (!clean) return [];
  const variants = new Set([clean]);
  if (hasJp(clean)) {
    const rom = cleanCore(kanaToRomaji(clean));
    if (rom) variants.add(rom);
  }
  return Array.from(variants);
}

function tokenizeMixed(str = '', keepStopwordsIfEmpty = true) {
  const raw = normalizeNumbers(str)
    .toLowerCase()
    .replace(/[^a-z0-9\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 1 && (t.length >= 2 || /\d/.test(t) || hasJp(t)));

  const filtered = raw.filter((t) => !ID_STOPWORDS.has(t));
  if (filtered.length > 0) return filtered;
  return keepStopwordsIfEmpty ? raw : [];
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

  // Jangan memotong angka ribuan (1.500) atau jam (14.15)
  const sentences =
    text
      .split(/(?<=[。.!?…])\s+(?=[A-Z0-9\uFF10-\uFF19\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff])|(?<=。)(?=[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff])/)
      .map((s) => s.trim())
      .filter(Boolean);

  if (sentences.length <= 1) {
    return { coreAnswer: text, reason: '' };
  }

  // Kasus khusus: "たまご atau telur. たべません adalah bentuk negatif."
  if (hasJp(sentences[0]) && /\s+atau\s+/i.test(sentences[0])) {
    return {
      coreAnswer: sentences[0],
      reason: sentences.slice(1).join(' '),
    };
  }

  // Jika kalimat pertama adalah pilihan huruf tunggal seperti "B. Ringan dan mudah dibawa, ..."
  if (/^[ABC]\.$/.test(sentences[0]) && sentences.length >= 2) {
    return {
      coreAnswer: `${sentences[0]} ${sentences[1]}`,
      reason: sentences.slice(2).join(' '),
    };
  }

  // Kunci yang dimulai dengan kalimat Jepang murni (Soal A/B)
  if (hasJp(sentences[0]) && !hasLatin(sentences[0])) {
    let splitIdx = 1;
    while (splitIdx < sentences.length) {
      const s = sentences[splitIdx];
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

  // Kunci berbahasa Indonesia atau campuran JP+ID (umumnya Soal C & D)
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

/**
 * Ubah kunci campuran seperti:
 *   "リナ berasal dari タイ, yaitu Thailand."
 * menjadi grup konsep (setiap grup cukup dipenuhi oleh salah satu aliasnya!):
 *   [ ["リナ", "rina"], ["タイ", "tai", "thailand"] ]
 *
 * Dan kasus gloss seperti:
 *   "Pintu utara, 北口." -> salah satu bagian sudah dianggap benar!
 */
function buildRequiredGroups(coreAnswer = '') {
  const text = coreAnswer.replace(/[。.!?]+$/g, '').trim();

  // Kasus "X, yaitu Y" -> gabungkan token JP sebelum ", yaitu" dengan padanan ID setelahnya
  const yaituMatch = text.match(/^(.*?)(\S+)\s*,\s*yaitu\s+(.+)$/i);
  if (yaituMatch) {
    const beforePart = yaituMatch[1].trim();
    const jpWord = yaituMatch[2].trim();
    const idWord = yaituMatch[3].trim();
    const groups = [];
    for (const tok of tokenizeMixed(beforePart, false)) {
      groups.push(expandTokenVariants(tok));
    }
    const aliasGroup = new Set([
      ...expandTokenVariants(jpWord),
      ...tokenizeMixed(idWord, true).flatMap((t) => expandTokenVariants(t)),
    ]);
    if (aliasGroup.size > 0) groups.push(Array.from(aliasGroup));
    return groups;
  }

  // Kasus "Indonesia, 日本語" (koma yang diikuti gloss Jepang) -> cukup penuhi sisi Indonesianya
  const commaGloss = text.match(/^([^,]+),\s*([\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\s]+)$/);
  if (commaGloss && hasLatin(commaGloss[1])) {
    return tokenizeMixed(commaGloss[1], true).map((t) => expandTokenVariants(t));
  }

  // Default: setiap token bermakna menjadi satu grup varian (JP + romaji)
  return tokenizeMixed(text, true).map((t) => expandTokenVariants(t));
}

function tokenMatchesVariant(userVariants = [], variant = '') {
  return userVariants.some(
    (uv) =>
      uv === variant ||
      (uv.length >= 3 && variant.length >= 3 && (uv.includes(variant) || variant.includes(uv)))
  );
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

  // Pecah alternatif eksplisit bila mengandung "atau", koma gloss, atau "/"
  const altParts = coreAnswer
    .replace(/[。.!?]+$/g, '')
    .split(/\s+atau\s+|,\s*|\s*\/\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);

  // Untuk kunci seperti "B. Ringan dan mudah dibawa, 軽くて持ち運びやすい." -> huruf pilihan di depan juga diterima
  const choiceLetterMatch = coreAnswer.match(/^([ABC])\.\s+/);
  if (choiceLetterMatch && userNorm === choiceLetterMatch[1].toLowerCase()) {
    return {
      status: 'correct',
      coreAnswer,
      reason: fallbackReason,
      feedback: 'Benar! Pilihanmu tepat.',
    };
  }

  // 1. Cek kecocokan penuh (JP / Latin / Romaji)
  const exactMatch =
    userNorm === ansNorm ||
    (ansRomaji && userNorm === ansRomaji) ||
    altParts.some((p) => {
      const pNorm = cleanCore(p);
      const pRom = cleanCore(kanaToRomaji(p));
      return (
        (pNorm.length >= 2 && userNorm === pNorm) ||
        (pRom.length >= 2 && userNorm === pRom)
      );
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

  // 3. Cek kecocokan substring yang kuat (untuk JP pendek / salah satu alternatif)
  if (
    (ansNorm.length >= 2 &&
      userNorm.length >= 2 &&
      (userNorm.includes(ansNorm) ||
        (ansNorm.includes(userNorm) && userNorm.length >= Math.max(2, Math.floor(ansNorm.length * 0.7))))) ||
    altParts.some((p) => {
      const pNorm = cleanCore(p);
      const pRom = cleanCore(kanaToRomaji(p));
      return (
        (pNorm.length >= 2 &&
          (userNorm.includes(pNorm) ||
            (pNorm.includes(userNorm) && userNorm.length >= Math.max(3, Math.floor(pNorm.length * 0.7))))) ||
        (pRom.length >= 3 && userNorm.includes(pRom) && userNorm.length >= pRom.length)
      );
    })
  ) {
    return {
      status: 'correct',
      coreAnswer,
      reason: fallbackReason,
      feedback: 'Benar! Inti jawabanmu sudah sesuai dengan kunci.',
    };
  }

  // 4. Cek kesamaan konsep campuran JP + Romaji + Indonesia (memperbaiki bug "rina dari thailand"!)
  const requiredGroups = buildRequiredGroups(coreAnswer);
  const userTokens = tokenizeMixed(trimmed, true);
  const userVariants = userTokens.flatMap((t) => expandTokenVariants(t));
  if (requiredGroups.length > 0 && userVariants.length > 0) {
    let matched = 0;
    for (const group of requiredGroups) {
      if (group.some((variant) => tokenMatchesVariant(userVariants, variant))) {
        matched += 1;
      }
    }
    const ratio = matched / requiredGroups.length;
    if (ratio >= 0.75) {
      return {
        status: 'correct',
        coreAnswer,
        reason: fallbackReason,
        feedback: 'Benar! Inti jawabanmu sudah tepat.',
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

  // 5. Fallback kemiripan romaji
  if (ansRomaji.length >= 4 && userNorm.length >= 3) {
    if (ansRomaji.includes(userNorm) || userNorm.includes(ansRomaji)) {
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
