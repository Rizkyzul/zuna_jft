// Data Kesiapan Sertifikat JFT-Basic A2 & 16 Bidang SSW (Tokutei Ginou 1)
import { SECTOR_BY_ID } from './sswAllSectors.js';

export const SSW_VOCAB_AGRI = SECTOR_BY_ID.agriculture.vocab;
export const SSW_VOCAB_FOOD = SECTOR_BY_ID.food.vocab;

export const SSW_ROADMAP = [
  {
    step: 1,
    title: 'Fondasi Aksara & Dasar (HiraKata → Pekan 4)',
    desc: 'Kuasai Hiragana, Katakana (target ≥42/46), dan Pemula A1 Bab 1–18.',
    target: 'Selesai H01–H20',
  },
  {
    step: 2,
    title: 'Level A2 & Sertifikat JFT-Basic',
    desc: 'Tuntaskan Dasar 1 & 2 (H21–H60), Simulasi 1 & 2, lalu ikuti ujian resmi JFT-Basic (target ≥200/250).',
    target: 'Sertifikat Bahasa',
  },
  {
    step: 3,
    title: 'Ujian Keterampilan SSW (16 Bidang)',
    desc: 'Pilih bidang kerjamu dari 16 sektor resmi Tokutei Ginou 1, pelajari istilah lapangan & lulus ujian keterampilan.',
    target: 'Sertifikat Bidang',
  },
  {
    step: 4,
    title: 'Wawancara & Siap Kerja Jepang',
    desc: 'Latih salam kerja (aisatsu), lapor-hubungi-diskusi (hou-ren-so), dan kosakata keselamatan/higiene kerja.',
    target: 'Penempatan SSW',
  },
];

export const SSW_CHECKLIST_GROUPS = [
  {
    id: 'jft',
    track: 'all',
    title: 'A. Bahasa & Sertifikat JFT-Basic A2',
    items: [
      { id: 'jft-kata', label: 'Katakana acak ≥ 42/46 (Bekal → Katakana 4 Hari)', autoKey: 'katakana' },
      { id: 'jft-p1', label: 'Tuntaskan Pemula A1 (Hari 1–20 + Tes 1–4)', autoKey: 'pemula' },
      { id: 'jft-p2', label: 'Tuntaskan Dasar 1 A2 (Hari 21–40 + Tes 5–8)', autoKey: 'dasar1' },
      { id: 'jft-p3', label: 'Tuntaskan Dasar 2 A2 (Hari 41–60 + Simulasi 1)', autoKey: 'dasar2' },
      { id: 'jft-p4', label: 'Tuntaskan Ulasan Pekan 13 & Simulasi 2 (Hari 61–65)', autoKey: 'ulasan' },
      { id: 'jft-sample', label: 'Coba tampilan & pemutar audio di Contoh Resmi CBT JFT-Basic' },
      { id: 'jft-kanji', label: 'Latihan Kanji & Lembar Kerja Tata Bahasa tambahan dari tautan IRODORI' },
      { id: 'jft-exam', label: 'Daftar & lulus ujian resmi JFT-Basic A2 (skor ≥ 200/250)' },
    ],
  },
  {
    id: 'work',
    track: 'all',
    title: 'D. Bahasa Kerja (Hou-Ren-So) & Persiapan Wawancara SSW',
    items: [
      { id: 'work-intro', label: 'Latih perkenalan diri 1 menit (nama, asal, pengalaman, alasan ke Jepang)' },
      { id: 'work-horenso', label: 'Hafal kalimat lapor (報告), hubungi (連絡), dan diskusi (相談)' },
      { id: 'work-emergency', label: 'Mampu melapor saat sakit, terlambat, mesin rusak, atau produk cacat' },
      { id: 'work-docs', label: 'Siapkan paspor, sertifikat JFT-Basic, sertifikat SSW, & dokumen MCU' },
    ],
  },
];

export const SSW_WORK_PHRASES = [
  {
    category: 'Salam Kerja',
    jp: 'おはようございます。本日もよろしくお願いします。',
    reading: 'おはようございます。ほんじつもよろしくおねがいします。',
    meaning: 'Selamat pagi. Mohon bimbingannya juga untuk hari ini.',
  },
  {
    category: 'Selesai Kerja',
    jp: 'お先に失礼します。お疲れさまでした。',
    reading: 'おさきにしつれいします。おつかれさまでした。',
    meaning: 'Permisi pulang duluan. Terima kasih atas kerja kerasnya hari ini.',
  },
  {
    category: 'Konfirmasi (報連相)',
    jp: 'すみません、確認してもいいですか。',
    reading: 'すみません、かくにんしてもいいですか。',
    meaning: 'Permisi, boleh saya memastikan dulu?',
  },
  {
    category: 'Lapor Selesai (報告)',
    jp: '作業が終わりました。次は何をすればいいですか。',
    reading: 'さぎょうがおわりました。つぎはなにをすればいいですか。',
    meaning: 'Pekerjaan sudah selesai. Berikutnya apa yang harus saya kerjakan?',
  },
  {
    category: 'Lapor Masalah (連絡)',
    jp: '機械が止まりました。見てもらえますか。',
    reading: 'きかいがとまりました。みてもらえますか。',
    meaning: 'Mesinnya berhenti. Bisakah tolong diperiksa?',
  },
  {
    category: 'Lapor Produk/Higiene',
    jp: 'この袋は破れています。不良品の箱に入れますか。',
    reading: 'このふくろはやぶれています。ふりょうひんのはこにいれますか。',
    meaning: 'Kantong ini robek. Apakah saya masukkan ke kotak produk cacat?',
  },
  {
    category: 'Keselamatan',
    jp: '少し気分が悪いです。休んでもいいですか。',
    reading: 'すこしきぶんがわるいです。やすんでもいいですか。',
    meaning: 'Saya merasa agak kurang enak badan. Bolehkah saya istirahat sebentar?',
  },
  {
    category: 'Wawancara SSW',
    jp: 'ルールと衛生を守って、真面目に働きたいです。',
    reading: 'るーるとえいせいをまもって、まじめにはたらきたいです。',
    meaning: 'Saya ingin mematuhi aturan dan kebersihan, serta bekerja dengan sungguh-sungguh.',
  },
];

export const SSW_OFFICIAL_LINKS = [
  {
    badge: 'Pengolahan Makanan • ID',
    title: 'Buku Teks Resmi OTAFF (Bahasa Indonesia PDF)',
    desc: 'Materi resmi ujian keterampilan SSW 1 Pengolahan Makanan & Minuman (飲食料品製造業).',
    url: 'https://otaff1.jp/img/file/i_gakusyutext_in.pdf',
  },
  {
    badge: 'Pengolahan Makanan • JP',
    title: 'Buku Teks Resmi OTAFF (Bahasa Jepang PDF)',
    desc: 'Versi Jepang untuk mencocokkan istilah & kanji yang keluar saat ujian.',
    url: 'https://otaff1.jp/img/file/i_gakusyutext_jp.pdf',
  },
  {
    badge: 'Pengolahan Makanan • EN',
    title: 'Buku Teks Resmi OTAFF (English PDF)',
    desc: 'Versi Bahasa Inggris sebagai pembanding istilah teknis makanan.',
    url: 'https://otaff1.jp/img/file/i_gakusyutext_en.pdf',
  },
  {
    badge: 'Portal Resmi OTAFF',
    title: 'Halaman Ujian SSW Industri Makanan (OTAFF)',
    desc: 'Jadwal terbaru, pembaruan buku teks, dan pengumuman resmi ujian.',
    url: 'https://otaff1.jp/insyoku/',
  },
  {
    badge: 'Pertanian • ASAT-NCA',
    title: 'Portal Resmi ASAT (Buku Teks, Audio MP3 & Info Ujian)',
    desc: 'Buku teks resmi Pertanian Tanaman & Peternakan + materi Bahasa Jepang kerja gratis (tersedia Bahasa Indonesia).',
    url: 'https://asat-nca.jp/',
  },
  {
    badge: 'Bahasa • JFT-Basic',
    title: 'Contoh Soal Resmi CBT JFT-Basic (The Japan Foundation)',
    desc: 'Kenali tampilan asli, navigasi soal, dan tombol audio ujian resmi JFT-Basic A2.',
    url: 'https://www.jpf.go.jp/jft-basic/sample/q01.html',
  },
];
