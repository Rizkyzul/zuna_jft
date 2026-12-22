// Konverter ringan Hiragana & Katakana → Romaji (Hepburn sederhana) untuk bantuan pemula.

const DIGRAPHS = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  じゃ: 'ja',  じゅ: 'ju',  じょ: 'jo',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ふぁ: 'fa',  ふぃ: 'fi',  ふぇ: 'fe',  ふぉ: 'fo',
  てぃ: 'ti',  でぃ: 'di',  うぃ: 'wi',  うぇ: 'we',  うぉ: 'wo',
  ちぇ: 'che', しぇ: 'she', じぇ: 'je',
};

const MONOGRAPHS = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo',
  '。': '. ', '、': ', ', '？': '?', '！': '!', '・': ' ',
  '　': ' ', '「': '"', '」': '"', '『': '"', '』': '"',
};

function katakanaToHiragana(str) {
  return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

/**
 * Ubah teks kana (hiragana/katakana) menjadi romaji yang mudah dibaca pemula.
 * Jika masih ada kanji tak terbaca, kanji dipertahankan apa adanya.
 */
export function kanaToRomaji(input = '') {
  if (!input) return '';
  const hira = katakanaToHiragana(String(input));
  let out = '';
  let i = 0;

  while (i < hira.length) {
    const ch = hira[i];
    const next = hira[i + 1] || '';

    // Sokuon (っ) -> gandakan konsonan berikutnya
    if (ch === 'っ') {
      const pair = hira.slice(i + 1, i + 3);
      const nextRom = DIGRAPHS[pair] || MONOGRAPHS[next] || '';
      if (nextRom) {
        const firstCons = nextRom.startsWith('ch') ? 't' : nextRom[0];
        if (/[a-z]/.test(firstCons) && !'aeiou'.includes(firstCons)) {
          out += firstCons;
        }
      }
      i += 1;
      continue;
    }

    // Long vowel mark (ー) -> ulangi vokal terakhir
    if (ch === 'ー') {
      const lastVowel = out.match(/[aeiou](?!.*[aeiou])/i)?.[0];
      if (lastVowel) out += lastVowel;
      i += 1;
      continue;
    }

    // Digraph (2 kana)
    const two = ch + next;
    if (DIGRAPHS[two]) {
      out += DIGRAPHS[two];
      i += 2;
      continue;
    }

    // Partikel umum は di akhir kata yang dipisah spasi (mis. "わたしは ") -> dibaca "wa"
    if (
      ch === 'は' &&
      i > 0 &&
      (next === ' ' || next === '　') &&
      hira[i - 1] !== ' ' &&
      hira[i - 1] !== '　' &&
      !/^(おはよう|こんにち|こんばん)/.test(hira.slice(Math.max(0, i - 5), i + 1))
    ) {
      out += 'wa';
      i += 1;
      continue;
    }
    if ((ch === 'こ' && hira.slice(i, i + 5) === 'こんにちは') || (ch === 'こ' && hira.slice(i, i + 5) === 'こんばんは')) {
      out += ch === 'こ' && hira.slice(i, i + 5) === 'こんにちは' ? 'konnichiwa' : 'konbanwa';
      i += 5;
      continue;
    }

    if (MONOGRAPHS[ch] !== undefined) {
      out += MONOGRAPHS[ch];
    } else {
      out += ch;
    }
    i += 1;
  }

  return out.replace(/\s+/g, ' ').trim();
}
