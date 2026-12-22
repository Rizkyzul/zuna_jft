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
