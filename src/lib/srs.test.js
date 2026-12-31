import { describe, expect, it } from 'vitest';
import {
  ALL_VOCAB,
  LESSONS,
  TESTS,
  REVIEWS,
  getDayEntry,
  getNextIncompleteDay,
} from '../data/curriculum.js';
import {
  checkSpeechOrTypedAnswer,
  formatTimer,
  getStudyDateForDay,
  getWeekRangeLabel,
  updateDailyStreak,
  updateVocabSrs,
} from './srs.js';
import { kanaToRomaji } from './romaji.js';
import { splitAnswerAndReason, evaluateEssayAnswer } from './essayValidator.js';

import {
  SSW_VOCAB_AGRI,
  SSW_VOCAB_FOOD,
  SSW_WORK_PHRASES,
  SSW_OFFICIAL_LINKS,
} from '../data/ssw.js';
import { ALL_16_SSW_SECTORS, TOTAL_SSW_VOCAB } from '../data/sswAllSectors.js';
import { GENERAL_SSW_QUIZZES } from '../data/ssw/generalSkillQuizzes.js';
import { WORK_CONVERSATIONS } from '../data/ssw/workDialogs.js';
import { INTERVIEW_QUESTIONS, buildJikoshoukai } from '../data/ssw/interviewData.js';
import { SAFETY_SIGNS, PAYSLIP_TERMS, LIFE_SURVIVAL_GUIDES } from '../data/ssw/workGuide.js';
import { buildStudySchedule } from './studySchedule.js';
import { PARTICLE_QUIZ, NUMBER_QUIZ, ADJECTIVE_TABLE, ADJECTIVE_QUIZ, VERB_TABLE } from '../data/bekal.js';
import { JFT_CORE_KANJI, JFT_PUBLIC_SIGNS, JFT_KANJI_QUIZ } from '../data/bekal/kanji.js';
import { DAILY_PHRASES_CATEGORIES } from '../data/bekal/phrases.js';
import { resolveVocabTheme } from './vocabIllustrationMap.js';

describe('zuna JFT curriculum integrity', () => {
  it('contains all 48 lessons, 13 tests/simulations, and 4 week-13 reviews (65 days total)', () => {
    expect(LESSONS).toHaveLength(48);
    expect(TESTS).toHaveLength(13);
    expect(REVIEWS).toHaveLength(4);
    for (let d = 1; d <= 65; d += 1) {
      expect(getDayEntry(d)).not.toBeNull();
    }
  });

  it('has 480 vocab entries and 5 quick-test items per lesson', () => {
    expect(ALL_VOCAB).toHaveLength(480);
    for (const l of LESSONS) {
      expect(l.vocab).toHaveLength(10);
      expect(l.quickTest).toHaveLength(5);
      expect(l.writing.sentenceJp.length).toBeGreaterThan(0);
    }
  });

  it('has complete questions, choices, answers, and audio URLs for all 13 tests', () => {
    for (const t of TESTS) {
      const expected = t.isSimulation ? 48 : 16;
      expect(t.questions).toHaveLength(expected);
      for (const q of t.questions) {
        expect(['A', 'B', 'C']).toContain(q.answer);
        expect(q.choices.A).toBeTruthy();
        expect(q.choices.B).toBeTruthy();
        expect(q.choices.C).toBeTruthy();
        if (q.section === 'C') {
          expect(q.audioUrl).toMatch(/^https?:\/\//);
        }
        expect(`${q.prompt} ${q.explanation} ${q.choices.A} ${q.choices.B} ${q.choices.C}`).not.toMatch(/Belajar mandiri\s+\d+/i);
      }
    }
  });
});

describe('SRS & answer helpers', () => {
  it('schedules intervals (+1, +3, +7...) correctly', () => {
    const base = new Date('2026-12-22T00:00:00Z');
    const again = updateVocabSrs(null, 'again', base);
    expect(again.box).toBe(1);
    expect(again.hardFlag).toBe(true);

    const good1 = updateVocabSrs(again, 'good', base);
    expect(good1.box).toBe(2);

    const good2 = updateVocabSrs(good1, 'good', base);
    expect(good2.box).toBe(3);
    expect(good2.hardFlag).toBe(false);
  });

  it('checks Japanese typed/speech answers ignoring spaces and punctuation', () => {
    expect(checkSpeechOrTypedAnswer('おはようございます。', ['おはよう', 'おはようございます'])).toBe(true);
    expect(checkSpeechOrTypedAnswer('これはパンです', ['これは パンです。'])).toBe(true);
    expect(checkSpeechOrTypedAnswer('こんばんは', ['おはよう'])).toBe(false);
  });

  it('formats countdown timers and computes next incomplete day', () => {
    expect(formatTimer(125)).toBe('02:05');
    expect(getNextIncompleteDay({ 1: {}, 2: {} })).toBe(3);
  });

  it('includes complete SSW work-ready content across all 16 sectors and verified URLs', () => {
    expect(SSW_VOCAB_AGRI.length).toBeGreaterThanOrEqual(25);
    expect(SSW_VOCAB_FOOD.length).toBeGreaterThanOrEqual(25);
    expect(SSW_WORK_PHRASES.length).toBeGreaterThanOrEqual(25);
    expect(WORK_CONVERSATIONS).toHaveLength(4);
    expect(SSW_OFFICIAL_LINKS.length).toBeGreaterThanOrEqual(6);
    for (const lk of SSW_OFFICIAL_LINKS) {
      expect(lk.url).toMatch(/^https?:\/\//);
    }

    expect(ALL_16_SSW_SECTORS).toHaveLength(16);
    expect(TOTAL_SSW_VOCAB).toBe(430);
    for (const sec of ALL_16_SSW_SECTORS) {
      expect(sec.vocab.length).toBeGreaterThanOrEqual(25);
      expect(sec.checklist.length).toBeGreaterThanOrEqual(4);
      expect(sec.workPhrases.length).toBeGreaterThanOrEqual(5);
      expect(sec.skillQuiz).toHaveLength(4);
      expect(new Set(sec.vocab.map((v) => v.jp)).size).toBe(sec.vocab.length);
      for (const q of sec.skillQuiz) {
        expect(q.choices).toContain(q.answer);
        expect(q.note.length).toBeGreaterThan(10);
      }
      expect(sec.url).toMatch(/^https?:\/\//);
    }

    expect(GENERAL_SSW_QUIZZES).toHaveLength(20);
    for (const gq of GENERAL_SSW_QUIZZES) {
      expect(gq.choices).toContain(gq.answer);
      expect(gq.note.length).toBeGreaterThan(10);
    }

    expect(INTERVIEW_QUESTIONS).toHaveLength(10);
    const intro = buildJikoshoukai({ name: 'リズキ', age: 24, sector: ALL_16_SSW_SECTORS[0] });
    expect(intro.jp).toContain('リズキ');
    expect(intro.jp).toContain('24');
    expect(intro.jp).toContain('農業');

    expect(SAFETY_SIGNS).toHaveLength(12);
    expect(PAYSLIP_TERMS).toHaveLength(12);
    expect(LIFE_SURVIVAL_GUIDES).toHaveLength(4);
  });

  it('builds dynamic study schedule blocks from user hours', () => {
    const custom = buildStudySchedule({ s1Start: '07:00', s1Minutes: 120, s2Start: '20:00', s2Minutes: 120, tz: 'WITA' });
    expect(custom.s1Period).toBe('Pagi');
    expect(custom.s2Period).toBe('Malam');
    expect(custom.s1Full).toBe('07.00–09.00 WITA');
    expect(custom.step1).toBe('07.00–07.20 WITA');
    expect(custom.step6).toBe('21.30–22.00 WITA');
  });

  it('includes expanded JFT Bekal kanji, particle, verb, number, phrase, and adjective materials', () => {
    expect(JFT_CORE_KANJI).toHaveLength(80);
    expect(JFT_PUBLIC_SIGNS).toHaveLength(12);
    expect(JFT_KANJI_QUIZ).toHaveLength(16);
    for (const kq of JFT_KANJI_QUIZ) {
      expect(kq.choices).toContain(kq.answer);
    }

    expect(PARTICLE_QUIZ).toHaveLength(20);
    for (const q of PARTICLE_QUIZ) {
      expect(q.choices).toContain(q.answer);
      expect(q.full).toBeTruthy();
    }
    expect(NUMBER_QUIZ).toHaveLength(18);
    for (const q of NUMBER_QUIZ) {
      expect(q.choices).toContain(q.answer);
      expect(q.reading).toBeTruthy();
    }
    expect(VERB_TABLE).toHaveLength(25);
    expect(ADJECTIVE_TABLE).toHaveLength(20);
    expect(ADJECTIVE_QUIZ).toHaveLength(16);
    for (const q of ADJECTIVE_QUIZ) {
      expect(q.choices).toContain(q.answer);
    }
    expect(DAILY_PHRASES_CATEGORIES).toHaveLength(6);
  });

  it('converts hiragana and katakana to readable romaji', () => {
    expect(kanaToRomaji('おはよう')).toBe('ohayou');
    expect(kanaToRomaji('こんにちは')).toBe('konnichiwa');
    expect(kanaToRomaji('コーヒー')).toBe('koohii');
    expect(kanaToRomaji('チケット')).toBe('chiketto');
    expect(kanaToRomaji('まってください')).toBe('mattekudasai');
  });

  it('preserves streak across Saturday and Sunday and shifts calendar dates skipping weekends', () => {
    // 2026-12-25 = Friday, 2026-12-28 = Monday -> NO missed weekday!
    const friStreak = { current: 5, best: 5, lastDate: '2026-12-25' };
    expect(updateDailyStreak(friStreak, '2026-12-28').current).toBe(6);

    // 2026-12-24 = Thursday, 2026-12-28 = Monday -> missed Friday -> resets to 1
    const thuStreak = { current: 5, best: 5, lastDate: '2026-12-24' };
    expect(updateDailyStreak(thuStreak, '2026-12-28').current).toBe(1);

    // Start date Mon 2026-12-21 -> Day 6 is Mon 2026-12-28 (skips Sat/Sun)
    expect(getStudyDateForDay('2026-12-21', 6).shortLabel).toBe('28 Des');
    expect(getWeekRangeLabel('2026-12-21', 1)).toBe('21 Des–25 Des');
  });

  it('validates essay A-D answers (JP, romaji, blanks, Indonesian) and extracts reasons', () => {
    const split1 = splitAnswerAndReason('おはようございます。 Bentuk lengkap lebih sopan kepada atasan.');
    expect(split1.coreAnswer).toBe('おはようございます。');
    expect(split1.reason).toContain('lebih sopan');

    const split2 = splitAnswerAndReason('すみません。ゆっくり おねがいします。ゆっくり berarti pelan-pelan.');
    expect(split2.coreAnswer).toBe('すみません。ゆっくり おねがいします。');
    expect(split2.reason).toContain('pelan-pelan');

    // Romaji & Japanese exact
    expect(
      evaluateEssayAnswer({
        keyLetter: 'A',
        userInput: 'ohayou gozaimasu',
        rawKey: 'おはようございます。 Bentuk lengkap lebih sopan kepada atasan.',
      }).status
    ).toBe('correct');

    // Fill-in-the-blank particle answer
    expect(
      evaluateEssayAnswer({
        keyLetter: 'A',
        userInput: 'は',
        rawKey: 'わたしは リズキです。は menandai topik.',
        questionText: 'Lengkapi perkenalan. わたし ＿＿ リズキです。 Pilih は atau を.',
      }).status
    ).toBe('correct');

    // Wrong answer still includes expected reason
    const wrong = evaluateEssayAnswer({
      keyLetter: 'A',
      userInput: 'こんばんは',
      rawKey: 'おはようございます。 Bentuk lengkap lebih sopan kepada atasan.',
    });
    expect(wrong.status).toBe('wrong');
    expect(wrong.reason).toContain('lebih sopan');

    // Indonesian synonym match for C/D
    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'telur',
        rawKey: 'たまご atau telur. たべません adalah bentuk negatif.',
      }).status
    ).toBe('correct');

    expect(
      evaluateEssayAnswer({
        keyLetter: 'D',
        userInput: 'ini roti',
        rawKey: 'Ini roti. これ artinya ini.',
      }).status
    ).toBe('correct');

    // Regression: mixed JP + Indonesian keys (Hari 3 C screenshot case & others!)
    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'rina dari thailand',
        rawKey: 'リナ berasal dari タイ, yaitu Thailand.',
      }).status
    ).toBe('correct');

    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'kakak laki-laki',
        rawKey: 'Kakak laki-laki penutur, あに.',
      }).status
    ).toBe('correct');

    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'ani',
        rawKey: 'Kakak laki-laki penutur, あに.',
      }).status
    ).toBe('correct');

    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: '1500 yen',
        rawKey: '1.500 yen. ２まいで menunjukkan harga untuk dua potong.',
      }).status
    ).toBe('correct');

    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'pintu utara',
        rawKey: 'Pintu utara, 北口. Pintu selatan adalah pintu keluar.',
      }).status
    ).toBe('correct');

    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'b',
        rawKey: 'B. Ringan dan mudah dibawa, 軽くて持ち運びやすい.',
      }).status
    ).toBe('correct');

    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'bulan depan',
        rawKey: 'Bulan depan, 来月. Minggu depan ia ingin bersantai di rumah.',
      }).status
    ).toBe('correct');

    // Still catches wrong answer on Hari 3 C
    expect(
      evaluateEssayAnswer({
        keyLetter: 'C',
        userInput: 'ali dari indonesia',
        rawKey: 'リナ berasal dari タイ, yaitu Thailand.',
      }).status
    ).toBe('wrong');
  });

  it('resolves contextual illustration themes across vocab domains without false substrings', () => {
    expect(resolveVocabTheme({ jp: '水', reading: 'みず', meaning: 'Air' }).id).toBe('water_drink');
    expect(resolveVocabTheme({ jp: '電車', reading: 'でんしゃ', meaning: 'Kereta listrik' }).id).toBe('train_bus');
    expect(resolveVocabTheme({ jp: '病院', reading: 'びょういん', meaning: 'Rumah sakit' }).id).toBe('medical_health');
    expect(resolveVocabTheme({ jp: '食べる', reading: 'たべる', meaning: 'Makan' }).id).toBe('food_meal');
    expect(resolveVocabTheme({ jp: '昼', reading: 'ひる', meaning: 'Siang' }).id).toBe('time_clock');
    expect(resolveVocabTheme({ jp: '昼休み', reading: 'ひるやすみ', meaning: 'Istirahat siang' }).id).toBe('sleep_rest');
    expect(resolveVocabTheme({ jp: 'とうきょう', meaning: 'Tokyo' }).id).toBe('home_building');
    expect(resolveVocabTheme({ jp: 'おはよう', meaning: 'selamat pagi' }).id).toBe('speech_comm');
    expect(resolveVocabTheme({ jp: 'こんにちは', meaning: 'halo / selamat siang' }).id).toBe('speech_comm');
    expect(resolveVocabTheme({ jp: 'きょう', meaning: 'hari ini' }).id).toBe('time_clock');
    expect(resolveVocabTheme({ jp: 'ヘルメット', reading: 'へるめっと', meaning: 'Helm keselamatan' }).id).toBe('safety_work');
    expect(resolveVocabTheme({ jp: '雨', reading: 'あめ', meaning: 'Hujan' }).id).toBe('weather_sky');
    expect(resolveVocabTheme({ jp: '車いす', reading: 'くるまいす', meaning: 'Kursi roda' }).id).toBe('medical_health');
    expect(resolveVocabTheme({ jp: '洗剤', reading: 'せんざい', meaning: 'deterjen / cairan pembersih' }).id).toBe('clean_hygiene');
    expect(resolveVocabTheme({ jp: '頭', reading: 'あたま', meaning: 'kepala' }).id).toBe('body_part');
    expect(resolveVocabTheme({ jp: '名前', reading: 'なまえ', meaning: 'nama' }).id).toBe('person_social');
    expect(resolveVocabTheme({ jp: '意味', reading: 'いみ', meaning: 'arti' }).id).toBe('school_book');
    expect(resolveVocabTheme({ jp: '趣味', reading: 'しゅみ', meaning: 'hobi' }).id).toBe('music_art');
    expect(resolveVocabTheme({ jp: '冬', reading: 'ふゆ', meaning: 'musim dingin' }).id).toBe('weather_sky');
    expect(resolveVocabTheme({ jp: '降ります', reading: 'おります', meaning: 'turun kendaraan' }).id).toBe('direction_move');
    expect(resolveVocabTheme({ jp: '空港', reading: 'くうこう', meaning: 'bandara' }).id).toBe('plane_travel');
    expect(resolveVocabTheme({ jp: '電池', reading: 'でんち', meaning: 'baterai' }).id).toBe('factory_tech');
    expect(resolveVocabTheme({ jp: '車', reading: 'くるま', meaning: 'mobil' }).id).toBe('car_bike');
    expect(resolveVocabTheme({ jp: '鍵', reading: 'かぎ', meaning: 'kunci' }).id).toBe('daily_gear');
    expect(resolveVocabTheme({ jp: '飲食料品製造', meaning: 'pengolahan makanan & minuman' }).id).toBe('food_meal');
    expect(resolveVocabTheme({ jp: '魚', reading: 'さかな', meaning: 'Ikan' }).id).toBe('meat_fish');
    expect(resolveVocabTheme({ jp: 'うし', reading: 'うし', meaning: 'sapi' }).id).toBe('animal_pet');
    expect(resolveVocabTheme({ jp: '牛肉', reading: 'ぎゅうにく', meaning: 'daging sapi' }).id).toBe('meat_fish');
    expect(resolveVocabTheme({ jp: 'あれ', reading: 'あれ', meaning: 'Itu' }).id).toBe('concept_seal');
    expect(resolveVocabTheme({ jp: 'パンタグラフ', reading: 'ぱんたぐらふ', meaning: 'pantograf pengambil listrik atas' }).id).toBe('train_bus');
    expect(resolveVocabTheme({ jp: '領収書', reading: 'りょうしゅうしょ', meaning: 'kuitansi resmi' }).id).toBe('money_shop');
    expect(resolveVocabTheme({ jp: '節', reading: 'ふし', meaning: 'mata kayu' }).id).toBe('nature_mountain');
    expect(resolveVocabTheme({ jp: '頭上注意', reading: 'ずじょうちゅうい', meaning: 'awas benda jatuh dari atas' }).id).toBe('safety_work');
    expect(resolveVocabTheme({ jp: '耳栓', reading: 'みみせん', meaning: 'penyumbat telinga anti-bising' }).id).toBe('safety_work');
    expect(resolveVocabTheme({ jp: '冷却水', reading: 'れいきゃくすい', meaning: 'air radiator / coolant' }).id).toBe('car_bike');
    expect(ALL_16_SSW_SECTORS).toHaveLength(16);
    expect(ALL_16_SSW_SECTORS.reduce((n, s) => n + s.vocab.length, 0)).toBe(430);
  });
});
