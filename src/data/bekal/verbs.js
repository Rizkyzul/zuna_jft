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
    note: 'Kata berakhiran -iru / -eru perlu dicek di kamus. はいる dan かえる (pulang) masuk Kelompok 1!',
    rules: [
      { end: '〜る', to: '〜て', ex: 'たべる → たべて (makan), みる → みて (melihat)' },
      { end: 'あける・しめる', to: 'あけて・しめて', ex: 'いれる → いれて (memasukkan)' },
    ],
  },
  {
    group: 'Kelompok 3 (Tidak beraturan)',
    note: 'Hafalkan dua kata kerja inti ini (juga dipakai pada kata kerja gabungan seperti べんきょうする・かくにんする).',
    rules: [
      { end: 'する', to: 'して', ex: 'かくにんする → かくにんして (memastikan)' },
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
  { dict: 'はたらく', meaning: 'bekerja', polite: 'はたらきます', te: 'はたらいて', ta: 'はたらいた', nai: 'はたらかない', group: 1 },
  { dict: 'つかう', meaning: 'memakai / menggunakan', polite: 'つかいます', te: 'つかって', ta: 'つかった', nai: 'つかわない', group: 1 },
  { dict: 'なおす', meaning: 'memperbaiki', polite: 'なおします', te: 'なおして', ta: 'なおした', nai: 'なおさない', group: 1 },
  { dict: 'はこぶ', meaning: 'mengangkut / membawa', polite: 'はこびます', te: 'はこんで', ta: 'はこんだ', nai: 'はこばない', group: 1 },
  { dict: 'だす', meaning: 'mengeluarkan / kumpulkan', polite: 'だします', te: 'だして', ta: 'だした', nai: 'ださない', group: 1 },
  { dict: 'てつだう', meaning: 'membantu', polite: 'てつだいます', te: 'てつだって', ta: 'てつだった', nai: 'てつだわない', group: 1 },
  { dict: 'かえる', meaning: 'pulang (Pengecualian Gr 1!)', polite: 'かえります', te: 'かえって', ta: 'かえった', nai: 'かえらない', group: 1 },
  { dict: 'たべる', meaning: 'makan', polite: 'たべます', te: 'たべて', ta: 'たべた', nai: 'たべない', group: 2 },
  { dict: 'みる', meaning: 'melihat', polite: 'みます', te: 'みて', ta: 'みた', nai: 'みない', group: 2 },
  { dict: 'あける', meaning: 'membuka', polite: 'あけます', te: 'あけて', ta: 'あけた', nai: 'あけない', group: 2 },
  { dict: 'しめる', meaning: 'menutup', polite: 'しめます', te: 'しめて', ta: 'しめた', nai: 'しめない', group: 2 },
  { dict: 'いれる', meaning: 'memasukkan', polite: 'いれます', te: 'いれて', ta: 'いれた', nai: 'いれない', group: 2 },
  { dict: 'わすれる', meaning: 'lupa / melupakan', polite: 'わすれます', te: 'わすれて', ta: 'わすれた', nai: 'わすれない', group: 2 },
  { dict: 'おぼえる', meaning: 'menghafal / mengingat', polite: 'おぼえます', te: 'おぼえて', ta: 'おぼえた', nai: 'おぼえない', group: 2 },
  { dict: 'する', meaning: 'melakukan', polite: 'します', te: 'して', ta: 'した', nai: 'しない', group: 3 },
  { dict: 'くる', meaning: 'datang', polite: 'きます', te: 'きて', ta: 'きた', nai: 'こない', group: 3 },
];

export const VERB_HOMOPHONE_NOTE =
  '着る (きる, memakai) → 着て (きて, kelompok 2). 切る (きる, memotong) → 切って (きって, kelompok 1). Bentuk sopan 着ます dan 来ます sama-sama berbunyi きます — selalu baca arti seluruh kalimat. Perhatikan juga かえる (pulang) masuk Kelompok 1 → かえって (bukan かえて).';
