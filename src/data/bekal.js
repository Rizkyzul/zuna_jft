// Data halaman Bekal (hlm. 222–226 PDF Belajar_Jepang_Dari_Bab_1.pdf)
// + Jadwal 13 pekan & jembatan dari zuna HiraKata ke JFT-Basic A2.

export const SCHEDULE_WEEKS = [
  { week: 1, dateRange: '21–25 Des', level: 'pemula', levelLabel: 'Pemula', days: [1, 2, 3, 4, 5], testId: 'tes-1', testDay: 5 },
  { week: 2, dateRange: '28 Des–1 Jan', level: 'pemula', levelLabel: 'Pemula', days: [6, 7, 8, 9, 10], testId: 'tes-2', testDay: 10 },
  { week: 3, dateRange: '4–8 Jan', level: 'pemula', levelLabel: 'Pemula', days: [11, 12, 13, 14, 15], testId: 'tes-3', testDay: 15 },
  { week: 4, dateRange: '11–15 Jan', level: 'pemula', levelLabel: 'Pemula', days: [16, 17, 18, 19, 20], testId: 'tes-4', testDay: 20 },
  { week: 5, dateRange: '18–22 Jan', level: 'dasar1', levelLabel: 'Dasar 1', days: [21, 22, 23, 24, 25], testId: 'tes-5', testDay: 25 },
  { week: 6, dateRange: '25–29 Jan', level: 'dasar1', levelLabel: 'Dasar 1', days: [26, 27, 28, 29, 30], testId: 'tes-6', testDay: 30 },
  { week: 7, dateRange: '1–5 Feb', level: 'dasar1', levelLabel: 'Dasar 1', days: [31, 32, 33, 34, 35], testId: 'tes-7', testDay: 35 },
  { week: 8, dateRange: '8–12 Feb', level: 'dasar1', levelLabel: 'Dasar 1', days: [36, 37, 38, 39, 40], testId: 'tes-8', testDay: 40 },
  { week: 9, dateRange: '15–19 Feb', level: 'dasar2', levelLabel: 'Dasar 2', days: [41, 42, 43, 44, 45], testId: 'tes-9', testDay: 45 },
  { week: 10, dateRange: '22–26 Feb', level: 'dasar2', levelLabel: 'Dasar 2', days: [46, 47, 48, 49, 50], testId: 'tes-10', testDay: 50 },
  { week: 11, dateRange: '1–5 Mar', level: 'dasar2', levelLabel: 'Dasar 2', days: [51, 52, 53, 54, 55], testId: 'tes-11', testDay: 55 },
  { week: 12, dateRange: '8–12 Mar', level: 'dasar2', levelLabel: 'Dasar 2', days: [56, 57, 58, 59, 60], testId: 'simulasi-1', testDay: 60 },
  { week: 13, dateRange: '15–19 Mar', level: 'ulasan', levelLabel: 'Ulasan', days: [61, 62, 63, 64, 65], testId: 'simulasi-2', testDay: 65 },
];

export const KATAKANA_4DAYS = [
  {
    day: 'Sen',
    row: 'A',
    pairs: [
      { kata: 'ア', hira: 'あ', romaji: 'a' },
      { kata: 'イ', hira: 'い', romaji: 'i' },
      { kata: 'ウ', hira: 'う', romaji: 'u' },
      { kata: 'エ', hira: 'え', romaji: 'e' },
      { kata: 'オ', hira: 'お', romaji: 'o' },
    ],
  },
  {
    day: 'Sen',
    row: 'KA',
    pairs: [
      { kata: 'カ', hira: 'か', romaji: 'ka' },
      { kata: 'キ', hira: 'き', romaji: 'ki' },
      { kata: 'ク', hira: 'く', romaji: 'ku' },
      { kata: 'ケ', hira: 'け', romaji: 'ke' },
      { kata: 'コ', hira: 'こ', romaji: 'ko' },
    ],
  },
  {
    day: 'Sel',
    row: 'SA',
    pairs: [
      { kata: 'サ', hira: 'さ', romaji: 'sa' },
      { kata: 'シ', hira: 'し', romaji: 'shi' },
      { kata: 'ス', hira: 'す', romaji: 'su' },
      { kata: 'セ', hira: 'せ', romaji: 'se' },
      { kata: 'ソ', hira: 'そ', romaji: 'so' },
    ],
  },
  {
    day: 'Sel',
    row: 'TA',
    pairs: [
      { kata: 'タ', hira: 'た', romaji: 'ta' },
      { kata: 'チ', hira: 'ち', romaji: 'chi' },
      { kata: 'ツ', hira: 'つ', romaji: 'tsu' },
      { kata: 'テ', hira: 'て', romaji: 'te' },
      { kata: 'ト', hira: 'と', romaji: 'to' },
    ],
  },
  {
    day: 'Sel',
    row: 'NA',
    pairs: [
      { kata: 'ナ', hira: 'な', romaji: 'na' },
      { kata: 'ニ', hira: 'に', romaji: 'ni' },
      { kata: 'ヌ', hira: 'ぬ', romaji: 'nu' },
      { kata: 'ネ', hira: 'ね', romaji: 'ne' },
      { kata: 'ノ', hira: 'の', romaji: 'no' },
    ],
  },
  {
    day: 'Rab',
    row: 'HA',
    pairs: [
      { kata: 'ハ', hira: 'は', romaji: 'ha' },
      { kata: 'ヒ', hira: 'ひ', romaji: 'hi' },
      { kata: 'フ', hira: 'ふ', romaji: 'fu' },
      { kata: 'ヘ', hira: 'へ', romaji: 'he' },
      { kata: 'ホ', hira: 'ほ', romaji: 'ho' },
    ],
  },
  {
    day: 'Rab',
    row: 'MA',
    pairs: [
      { kata: 'マ', hira: 'ま', romaji: 'ma' },
      { kata: 'ミ', hira: 'み', romaji: 'mi' },
      { kata: 'ム', hira: 'む', romaji: 'mu' },
      { kata: 'メ', hira: 'め', romaji: 'me' },
      { kata: 'モ', hira: 'も', romaji: 'mo' },
    ],
  },
  {
    day: 'Rab',
    row: 'YA',
    pairs: [
      { kata: 'ヤ', hira: 'や', romaji: 'ya' },
      { kata: 'ユ', hira: 'ゆ', romaji: 'yu' },
      { kata: 'ヨ', hira: 'よ', romaji: 'yo' },
    ],
  },
  {
    day: 'Kam',
    row: 'RA',
    pairs: [
      { kata: 'ラ', hira: 'ら', romaji: 'ra' },
      { kata: 'リ', hira: 'り', romaji: 'ri' },
      { kata: 'ル', hira: 'る', romaji: 'ru' },
      { kata: 'レ', hira: 'れ', romaji: 're' },
      { kata: 'ロ', hira: 'ろ', romaji: 'ro' },
    ],
  },
  {
    day: 'Kam',
    row: 'WA/N',
    pairs: [
      { kata: 'ワ', hira: 'わ', romaji: 'wa' },
      { kata: 'ヲ', hira: 'を', romaji: 'wo' },
      { kata: 'ン', hira: 'ん', romaji: 'n' },
    ],
  },
];

export const KATAKANA_TIPS = [
  {
    title: 'シ・ツ dan ソ・ン',
    desc: 'Pada シ dan ン, goresan panjang naik dari kiri bawah. Pada ツ dan ソ, goresan panjang turun dari kanan atas.',
    examples: ['アイス', 'パン', 'コンビニ', 'パソコン'],
  },
  {
    title: 'ー dan ッ serta huruf kecil',
    desc: 'ー memperpanjang vokal (コーヒー). ッ memberi jeda kecil sebelum konsonan (チケット). ャ・ュ・ョ kecil menyatu dengan huruf sebelumnya (シャワー).',
    examples: ['コーヒー', 'ケーキ', 'チケット', 'シャワー'],
  },
  {
    title: '゛ dan ゜ (Dakuten & Handakuten)',
    desc: 'Latih カ→ガ, サ→ザ, タ→ダ, ハ→バ→パ lewat kosakata sehari-hari yang sering muncul di JFT.',
    examples: ['バス', 'パン', 'ピザ', 'ベッド', 'スーパー', 'ジュース'],
  },
];

export const NUMBERS_DATA = {
  basic: [
    ['0', 'ゼロ／れい'],
    ['1', 'いち'],
    ['2', 'に'],
    ['3', 'さん'],
    ['4', 'よん／し'],
    ['5', 'ご'],
    ['6', 'ろく'],
    ['7', 'なな／しち'],
    ['8', 'はち'],
    ['9', 'きゅう／く'],
    ['10', 'じゅう'],
    ['11', 'じゅういち'],
    ['20', 'にじゅう'],
    ['100', 'ひゃく'],
    ['1.000', 'せん'],
    ['10.000', 'いちまん'],
  ],
  irregular: [
    ['300', 'さんびゃく'],
    ['600', 'ろっぴゃく'],
    ['800', 'はっぴゃく'],
    ['3.000', 'さんぜん'],
    ['8.000', 'はっせん'],
    ['1.500円', 'せんごひゃくえん'],
    ['3.800円', 'さんぜんはっぴゃくえん'],
  ],
  time: [
    ['４時', 'よじ', '04.00 (khusus)'],
    ['７時', 'しちじ', '07.00 (khusus)'],
    ['９時', 'くじ', '09.00 (khusus)'],
    ['１２時', 'じゅうにじ', '12.00'],
    ['７時半', 'しちじはん', '07.30'],
    ['午前', 'ごぜん', 'pagi / AM'],
    ['午後', 'ごご', 'siang–malam / PM'],
    ['１分', 'いっぷん', '1 menit'],
    ['３分', 'さんぷん', '3 menit'],
    ['４分', 'よんぷん', '4 menit'],
    ['５分', 'ごふん', '5 menit'],
    ['６分', 'ろっぷん', '6 menit'],
    ['８分', 'はっぷん', '8 menit'],
    ['１０分', 'じゅっぷん／じっぷん', '10 menit'],
  ],
  weekdays: [
    ['月曜日', 'げつようび', 'Senin'],
    ['火曜日', 'かようび', 'Selasa'],
    ['水曜日', 'すいようび', 'Rabu'],
    ['木曜日', 'もくようび', 'Kamis'],
    ['金曜日', 'きんようび', 'Jumat'],
    ['土曜日', 'どようび', 'Sabtu'],
    ['日曜日', 'にちようび', 'Minggu'],
  ],
  drills: [
    { jp: '７時半', reading: 'しちじはん', answer: '07.30' },
    { jp: '３,８００円', reading: 'さんぜんはっぴゃくえん', answer: '3.800 yen' },
    { jp: '午後４時１５分', reading: 'ごごよじじゅうごふん', answer: '16.15' },
    { jp: '午前９時', reading: 'ごぜんくじ', answer: '09.00' },
    { jp: '６００円', reading: 'ろっぴゃくえん', answer: '600 yen' },
    { jp: '８,０００円', reading: 'はっせんえん', answer: '8.000 yen' },
    { jp: '１０分', reading: 'じゅっぷん', answer: '10 menit' },
    { jp: '１２時半', reading: 'じゅうにじはん', answer: '12.30' },
  ],
};

export const PARTICLES_DATA = [
  { form: 'は', fn: 'topik, dibaca wa', ex: '私は 学生です。', tr: 'Saya pelajar.' },
  { form: 'が', fn: 'hal yang disukai / subjek baru', ex: '魚が 好きです。', tr: 'Saya suka ikan.' },
  { form: 'を', fn: 'objek tindakan, dibaca o', ex: '水を 飲みます。', tr: 'Saya minum air.' },
  { form: 'に', fn: 'waktu, tujuan, letak', ex: '７時に 起きます。', tr: 'Saya bangun pukul 7.' },
  { form: 'で', fn: 'tempat kegiatan atau alat', ex: '駅で 会います。', tr: 'Bertemu di stasiun.' },
  { form: 'へ', fn: 'arah, dibaca e', ex: '日本へ 行きます。', tr: 'Pergi ke Jepang.' },
  { form: 'と', fn: 'bersama atau dan', ex: '友達と 行きます。', tr: 'Pergi bersama teman.' },
  { form: 'の', fn: 'hubungan dua benda', ex: '私の 本です。', tr: 'Buku saya.' },
  { form: 'も', fn: 'juga', ex: '私も 行きます。', tr: 'Saya juga pergi.' },
  { form: 'か', fn: 'pertanyaan', ex: '何時ですか。', tr: 'Jam berapa?' },
  { form: 'から／まで', fn: 'awal dan akhir', ex: '９時から ５時まで。', tr: 'Dari jam 9 sampai jam 5.' },
  { form: 'までに', fn: 'tenggat waktu', ex: '金曜日までに 出します。', tr: 'Kumpulkan paling lambat Jumat.' },
  { form: 'だけ／しか', fn: 'hanya (しか perlu negatif)', ex: '一つしか ありません。', tr: 'Hanya ada satu.' },
];

export const PRE_SIMULATION_PATTERNS = [
  {
    title: '行く前に / 帰ったあとで',
    desc: 'Gunakan bentuk kamus sebelum 前に (sebelum). Untuk sesudah, gunakan bentuk た sebelum あとで.',
    example: '会議が始まる前に、資料を配ってください。',
  },
  {
    title: '聞きながら (Sambil)',
    desc: 'Gabungkan pangkal ます dengan ながら untuk menyatakan dua kegiatan bersamaan.',
    example: '音楽を聞きながら勉強します。',
  },
  {
    title: '読める (Bentuk Potensial)',
    desc: 'Kelompok 1: ubah bunyi akhir ke baris -e lalu + る. Kelompok 2: lepas る + られる. Hafalkan できる dan 来られる (こられる).',
    example: '最近、漢字が読めるようになりました。',
  },
  {
    title: 'こちらのほうが安いです',
    desc: 'Bandingkan dua pilihan dengan のほうが, lalu sebutkan kata sifat yang menjadi pembeda.',
    example: '電車よりバスのほうが安いです。',
  },
];

export const VERB_RULES = [
  {
    group: 'Kelompok 1 (Lihat huruf terakhir)',
    note: 'Khusus いく (pergi) → いって / いった. Untuk bentuk た, ganti て→た dan で→だ.',
    rules: [
      { end: 'う・つ・る', to: 'って', ex: 'まつ → まって (menunggu)' },
      { end: 'む・ぶ・ぬ', to: 'んで', ex: 'やすむ → やすんで (beristirahat)' },
      { end: 'く', to: 'いて', ex: 'かく → かいて (menulis)' },
      { end: 'ぐ', to: 'いで', ex: 'およぐ → およいで (berenang)' },
      { end: 'す', to: 'して', ex: 'はなす → はなして (berbicara)' },
    ],
  },
  {
    group: 'Kelompok 2 (Lepas る, tambah て)',
    note: 'Kata berakhiran -iru / -eru perlu dicek di kamus. はいる dan かえる (pulang) masuk Kelompok 1.',
    rules: [
      { end: '〜る', to: '〜て', ex: 'たべる → たべて (makan), みる → みて (melihat)' },
    ],
  },
  {
    group: 'Kelompok 3 (Tidak beraturan)',
    note: 'Hafalkan dua kata kerja inti ini (juga dipakai pada kata kerja gabungan seperti べんきょうする).',
    rules: [
      { end: 'する', to: 'して', ex: 'べんきょうする → べんきょうして' },
      { end: 'くる', to: 'きて', ex: 'くる → きて (datang)' },
    ],
  },
];

export const VERB_TABLE = [
  { dict: 'かう', meaning: 'membeli', polite: 'かいます', te: 'かって', ta: 'かった', nai: 'かわない', group: 1 },
  { dict: 'まつ', meaning: 'menunggu', polite: 'まちます', te: 'まって', ta: 'まった', nai: 'またない', group: 1 },
  { dict: 'とる', meaning: 'mengambil', polite: 'とります', te: 'とって', ta: 'とった', nai: 'とらない', group: 1 },
  { dict: 'よむ', meaning: 'membaca', polite: 'よみます', te: 'よんで', ta: 'よんだ', nai: 'よまない', group: 1 },
  { dict: 'あそぶ', meaning: 'bermain', polite: 'あそびます', te: 'あそんで', ta: 'あそんだ', nai: 'あそばない', group: 1 },
  { dict: 'かく', meaning: 'menulis', polite: 'かきます', te: 'かいて', ta: 'かいた', nai: 'かかない', group: 1 },
  { dict: 'およぐ', meaning: 'berenang', polite: 'およぎます', te: 'およいで', ta: 'およいだ', nai: 'およがない', group: 1 },
  { dict: 'はなす', meaning: 'berbicara', polite: 'はなします', te: 'はなして', ta: 'はなした', nai: 'はなさない', group: 1 },
  { dict: 'いく', meaning: 'pergi', polite: 'いきます', te: 'いって', ta: 'いった', nai: 'いかない', group: 1 },
  { dict: 'たべる', meaning: 'makan', polite: 'たべます', te: 'たべて', ta: 'たべた', nai: 'たべない', group: 2 },
  { dict: 'みる', meaning: 'melihat', polite: 'みます', te: 'みて', ta: 'みた', nai: 'みない', group: 2 },
  { dict: 'する', meaning: 'melakukan', polite: 'します', te: 'して', ta: 'した', nai: 'しない', group: 3 },
  { dict: 'くる', meaning: 'datang', polite: 'きます', te: 'きて', ta: 'きた', nai: 'こない', group: 3 },
];

export const VERB_HOMOPHONE_NOTE =
  '着る (きる, memakai) → 着て (きて, kelompok 2). 切る (きる, memotong) → 切って (きって, kelompok 1). Bentuk sopan 着ます dan 来ます sama-sama berbunyi きます — selalu baca arti seluruh kalimat.';

export const PARTICLE_QUIZ = [
  {
    sentence: 'わたし ＿＿ がくせいです。',
    full: 'わたしは がくせいです。',
    meaning: 'Saya pelajar.',
    choices: ['は', 'を', 'で'],
    answer: 'は',
    note: 'は menandai topik kalimat (dibaca "wa").',
  },
  {
    sentence: 'わたしは さかな ＿＿ すきです。',
    full: 'わたしは さかなが すきです。',
    meaning: 'Saya suka ikan.',
    choices: ['を', 'が', 'に'],
    answer: 'が',
    note: 'Hal yang disukai / bisa diikuti が.',
  },
  {
    sentence: 'みず ＿＿ のみます。',
    full: 'みずを のみます。',
    meaning: 'Saya minum air.',
    choices: ['が', 'を', 'で'],
    answer: 'を',
    note: 'を menandai objek tindakan (dibaca "o").',
  },
  {
    sentence: 'しちじ ＿＿ おきます。',
    full: 'しちじに おきます。',
    meaning: 'Saya bangun pukul 7.',
    choices: ['に', 'で', 'から'],
    answer: 'に',
    note: 'に menandai satu titik waktu spesifik.',
  },
  {
    sentence: 'えき ＿＿ ともだちに あいます。',
    full: 'えきで ともだちに あいます。',
    meaning: 'Bertemu teman di stasiun.',
    choices: ['に', 'で', 'へ'],
    answer: 'で',
    note: 'で menandai tempat terjadinya kegiatan.',
  },
  {
    sentence: 'バス ＿＿ こうじょうに いきます。',
    full: 'バスで こうじょうに いきます。',
    meaning: 'Pergi ke pabrik naik bus.',
    choices: ['に', 'で', 'と'],
    answer: 'で',
    note: 'で setelah kendaraan menunjukkan alat/sarana.',
  },
  {
    sentence: 'いま、とうきょう ＿＿ すんでいます。',
    full: 'いま、とうきょうに すんでいます。',
    meaning: 'Sekarang tinggal di Tokyo.',
    choices: ['を', 'に', 'で'],
    answer: 'に',
    note: 'Tempat menetap (すんでいます) memakai に.',
  },
  {
    sentence: 'しごとは くじ ＿＿ ごじまでです。',
    full: 'しごとは くじから ごじまでです。',
    meaning: 'Kerja dari jam 9 sampai jam 5.',
    choices: ['から', 'まで', 'に'],
    answer: 'から',
    note: 'から menandai batas awal, まで batas akhir.',
  },
  {
    sentence: 'この しょるいは きんようび ＿＿ だしてください。',
    full: 'この しょるいは きんようびまでに だしてください。',
    meaning: 'Dokumen ini kumpulkan paling lambat Jumat.',
    choices: ['まで', 'までに', 'から'],
    answer: 'までに',
    note: 'までに berarti tenggat waktu (paling lambat).',
  },
  {
    sentence: 'これは わたし ＿＿ ほんです。',
    full: 'これは わたしの ほんです。',
    meaning: 'Ini buku saya.',
    choices: ['は', 'の', 'と'],
    answer: 'の',
    note: 'の menghubungkan dua kata benda (kepemilikan).',
  },
];

export const NUMBER_QUIZ = [
  { reading: 'しちじはん', jp: '７時半', choices: ['07.30', '04.30', '09.30'], answer: '07.30', note: '７時 dibaca しちじ, 半 = 30 menit.' },
  { reading: 'よじ', jp: '４時', choices: ['04.00', '07.00', '08.00'], answer: '04.00', note: 'Hati-hati: 4時 dibaca よじ (bukan よんじ).' },
  { reading: 'くじ', jp: '９時', choices: ['06.00', '09.00', '10.00'], answer: '09.00', note: 'Hati-hati: 9時 dibaca くじ (bukan きゅうじ).' },
  { reading: 'さんびゃく', jp: '３００', choices: ['300', '600', '800'], answer: '300', note: 'Perubahan bunyi khusus: さん + ひゃく → さんびゃく.' },
  { reading: 'ろっぴゃくえん', jp: '６００円', choices: ['300 yen', '600 yen', '800 yen'], answer: '600 yen', note: 'ろく + ひゃく → ろっぴゃく.' },
  { reading: 'はっせんえん', jp: '８,０００円', choices: ['3.000 yen', '8.000 yen', '1.800 yen'], answer: '8.000 yen', note: 'はち + せん → はっせん.' },
  { reading: 'さんぜんはっぴゃくえん', jp: '３,８００円', choices: ['3.800 yen', '3.600 yen', '8.300 yen'], answer: '3.800 yen', note: 'Gabungan さんぜん (3.000) + はっぴゃく (800).' },
  { reading: 'ごごよじじゅうごふん', jp: '午後４時１５分', choices: ['04.15', '16.15', '16.50'], answer: '16.15', note: '午後 = PM/sore, よじ = 4, じゅうごふん = 15 menit.' },
  { reading: 'いっぷん', jp: '１分', choices: ['1 menit', '5 menit', '10 menit'], answer: '1 menit', note: 'いち + ふん berubah menjadi いっぷん.' },
  { reading: 'じゅっぷん', jp: '１０分', choices: ['6 menit', '8 menit', '10 menit'], answer: '10 menit', note: 'じゅう + ふん → じゅっぷん (atau じっぷん).' },
];

export const ADJECTIVE_RULES = [
  {
    type: 'Kata Sifat い (i-adjective)',
    note: 'Hati-hati pengecualian: いい (bagus/enak) berubah dari bentuk よい → よくない / よかった / よくなかった / よくて!',
    items: [
      { label: 'Negatif (tidak...)', rule: 'lepas い → くない', ex: '高い → 高くない (tidak mahal)' },
      { label: 'Lampau (tadi...)', rule: 'lepas い → かった', ex: '暑い → 暑かった (tadi panas)' },
      { label: 'Negatif lampau', rule: 'lepas い → くなかった', ex: '安い → 安くなかった (tadi tidak murah)' },
      { label: 'Menghubungkan 2 sifat', rule: 'lepas い → くて', ex: '安くて おいしい (murah dan enak)' },
      { label: 'Menjadi / Tolong buat', rule: 'lepas い → く + なります / してください', ex: '短く してください (tolong pendekkan)' },
    ],
  },
  {
    type: 'Kata Sifat な (na-adjective)',
    note: 'Jangan tertukar: きれい (cantik/bersih) dan 有名 (terkenal) berakhiran い tapi masuk kelompok な!',
    items: [
      { label: 'Sebelum kata benda', rule: 'tambah な', ex: '静かな 部屋 (kamar yang tenang)' },
      { label: 'Negatif sopan', rule: 'じゃありません / ではないです', ex: '暇じゃありません (tidak senggang)' },
      { label: 'Lampau sopan', rule: 'でした', ex: '便利でした (tadi praktis)' },
      { label: 'Menghubungkan 2 sifat', rule: 'tambah で', ex: 'きれいで 広い (bersih dan luas)' },
      { label: 'Menjadi / Tolong buat', rule: 'に + なります / してください', ex: '静かに してください (tolong tenang)' },
    ],
  },
];

export const ADJECTIVE_TABLE = [
  { base: '高い', reading: 'たかい', meaning: 'mahal / tinggi', type: 'い', neg: '高くない', past: '高かった', te: '高くて' },
  { base: '安い', reading: 'やすい', meaning: 'murah', type: 'い', neg: '安くない', past: '安かった', te: '安くて' },
  { base: '暑い', reading: 'あつい', meaning: 'panas (cuaca)', type: 'い', neg: '暑くない', past: '暑かった', te: '暑くて' },
  { base: '寒い', reading: 'さむい', meaning: 'dingin (cuaca)', type: 'い', neg: '寒くない', past: '寒かった', te: '寒くて' },
  { base: '忙しい', reading: 'いそがしい', meaning: 'sibuk', type: 'い', neg: '忙しくない', past: '忙しかった', te: '忙しくて' },
  { base: '短い', reading: 'みじかい', meaning: 'pendek', type: 'い', neg: '短くない', past: '短かった', te: '短くて' },
  { base: 'いい', reading: 'いい', meaning: 'bagus / baik (khusus)', type: 'い', neg: 'よくない', past: 'よかった', te: 'よくて' },
  { base: '静か', reading: 'しずか', meaning: 'tenang / sepi', type: 'な', neg: '静かじゃない', past: '静かでした', te: '静かで' },
  { base: '便利', reading: 'べんり', meaning: 'praktis', type: 'な', neg: '便利じゃない', past: '便利でした', te: '便利で' },
  { base: 'きれい', reading: 'きれい', meaning: 'bersih / cantik (khusus な)', type: 'な', neg: 'きれいじゃない', past: 'きれいでした', te: 'きれいで' },
  { base: '有名', reading: 'ゆうめい', meaning: 'terkenal (khusus な)', type: 'な', neg: '有名じゃない', past: '有名でした', te: '有名で' },
  { base: '暇', reading: 'ひま', meaning: 'senggang / luang', type: 'な', neg: '暇じゃない', past: '暇でした', te: '暇で' },
];

export const ADJECTIVE_QUIZ = [
  { prompt: 'Ubah 高い (mahal) ke bentuk negatif (tidak mahal):', choices: ['高くない', '高いじゃない', '高くなかった'], answer: '高くない', note: 'Kata sifat い → lepas い tambah くない.' },
  { prompt: 'Ubah 暑い (panas) ke bentuk lampau (tadi panas):', choices: ['暑いでした', '暑かった', '暑くて'], answer: '暑かった', note: 'Kata sifat い → lepas い tambah かった.' },
  { prompt: 'Bentuk negatif dari いい (bagus/baik) adalah:', choices: ['いくない', 'いいじゃない', 'よくない'], answer: 'よくない', note: 'いい adalah pengecualian! Berubah dari よい → よくない.' },
  { prompt: 'Gabungkan: 安い (murah) + おいしい (enak):', choices: ['安いでおいしい', '安くておいしい', '安くおいしい'], answer: '安くておいしい', note: 'Penghubung kata sifat い memakai くて.' },
  { prompt: '前髪を もう少し ＿＿ してください。(pendekkan)', choices: ['短い', '短いに', '短く'], answer: '短く', note: 'Kata sifat い menjadi く sebelum する / なる.' },
  { prompt: 'ここは ＿＿ ところです。(tenang - 静か)', choices: ['静かい', '静かな', '静かだ'], answer: '静かな', note: 'Sebelum kata benda, kata sifat な butuh な.' },
  { prompt: 'Gabungkan: きれい (bersih) + ひろい (luas):', choices: ['きれくてひろい', 'きれいでひろい', 'きれいだとひろい'], answer: 'きれいでひろい', note: 'きれい adalah kata sifat な! Penghubungnya memakai で.' },
  { prompt: 'Ubah 便利 (praktis) ke bentuk negatif:', choices: ['便利くない', '便利じゃない', '便利かった'], answer: '便利じゃない', note: 'Kata sifat な → tambah じゃない / じゃありません.' },
  { prompt: 'きのうは とても ＿＿ です。(sibuk - 忙しい)', choices: ['忙しかった', '忙しいでした', '忙しく'], answer: '忙しかった', note: 'きのう (kemarin) butuh bentuk lampau かった.' },
  { prompt: '部屋を ＿＿ してください。(bersihkan - きれい)', choices: ['きれく', 'きれいに', 'きれいで'], answer: 'きれいに', note: 'Kata sifat な memakai に sebelum してください.' },
];
