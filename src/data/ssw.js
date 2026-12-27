// Data Kesiapan Sertifikat JFT-Basic A2 & SSW (Tokutei Ginou)
// Fokus bidang: Pertanian (農業 / ASAT-NCA) & Pengolahan Makanan (飲食料品製造業 / OTAFF)

export const SSW_TRACKS = [
  { id: 'both', label: 'Pertanian & Makanan' },
  { id: 'agriculture', label: 'Pertanian (ASAT)' },
  { id: 'food', label: 'Pengolahan Makanan (OTAFF)' },
];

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
    title: 'Ujian Keterampilan SSW (Ginou Shiken)',
    desc: 'Pelajari buku teks resmi ASAT (Pertanian) dan/atau OTAFF (Pengolahan Makanan), lalu lulus ujian CBT.',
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
    id: 'agri',
    track: 'agriculture',
    title: 'B. Ujian Keterampilan Pertanian (農業 / ASAT — NCA)',
    items: [
      { id: 'agri-sub', label: 'Tentukan sub-bidang: Tanaman (耕種農業) atau Peternakan (畜産農業)' },
      { id: 'agri-pdf', label: 'Pelajari buku teks resmi ASAT (Bahasa Indonesia & istilah Jepang)' },
      { id: 'agri-audio', label: 'Dengarkan audio MP3 instruksi kerja kebun/ternak dari portal ASAT' },
      { id: 'agri-safe', label: 'Pahami keselamatan alat pertanian, panas musim panas, dan pestisida' },
      { id: 'agri-cbt', label: 'Daftar & lulus ujian CBT ASAT (±70 soal / 60 menit)' },
    ],
  },
  {
    id: 'food',
    track: 'food',
    title: 'C. Ujian Keterampilan Pengolahan Makanan (飲食料品製造業 — OTAFF)',
    items: [
      { id: 'food-id', label: 'Baca buku teks resmi OTAFF versi Bahasa Indonesia sampai selesai' },
      { id: 'food-jp', label: 'Cocokkan istilah penting di buku teks OTAFF versi Bahasa Jepang' },
      { id: 'food-haccp', label: 'Kuasai prinsip HACCP, higiene tangan, suhu penyimpanan & kontaminasi silang' },
      { id: 'food-safe', label: 'Pahami keselamatan kerja pabrik makanan (mesin pemotong, licin, luka)' },
      { id: 'food-exam', label: 'Daftar & lulus ujian keterampilan OTAFF Pengolahan Makanan' },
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

export const SSW_VOCAB_AGRI = [
  { jp: '農業', reading: 'のうぎょう', meaning: 'pertanian' },
  { jp: '耕種', reading: 'こうしゅ', meaning: 'budidaya tanaman' },
  { jp: '畜産', reading: 'ちくさん', meaning: 'peternakan' },
  { jp: '畑', reading: 'はたけ', meaning: 'ladang / kebun sayur' },
  { jp: 'ビニールハウス', reading: 'びにーるはうす', meaning: 'rumah kaca plastik' },
  { jp: '種', reading: 'たね', meaning: 'benih / biji' },
  { jp: '苗', reading: 'なえ', meaning: 'bibit' },
  { jp: '土', reading: 'つち', meaning: 'tanah' },
  { jp: '肥料', reading: 'ひりょう', meaning: 'pupuk' },
  { jp: '農薬', reading: 'のうやく', meaning: 'pestisida' },
  { jp: '収穫', reading: 'しゅうかく', meaning: 'panen' },
  { jp: '出荷', reading: 'しゅっか', meaning: 'pengiriman hasil panen' },
  { jp: '選別', reading: 'せんべつ', meaning: 'penyortiran' },
  { jp: '水やり', reading: 'みずやり', meaning: 'menyiram tanaman' },
  { jp: '草取り', reading: 'くさとり', meaning: 'menyiangi rumput liar' },
  { jp: '剪定', reading: 'せんてい', meaning: 'pemangkasan ranting' },
  { jp: '長靴', reading: 'ながぐつ', meaning: 'sepatu bot' },
  { jp: '熱中症', reading: 'ねっちゅうしょう', meaning: 'sengatan panas (heatstroke)' },
  { jp: '飼料', reading: 'しりょう', meaning: 'pakan ternak' },
  { jp: '消毒', reading: 'しょうどく', meaning: 'disinfeksi' },
];

export const SSW_VOCAB_FOOD = [
  { jp: '飲食料品製造', reading: 'いんしょくりょうひんせいぞう', meaning: 'pengolahan makanan & minuman' },
  { jp: '衛生管理', reading: 'えいせいかんり', meaning: 'manajemen kebersihan / higiene' },
  { jp: '食中毒', reading: 'しょくちゅうどく', meaning: 'keracunan makanan' },
  { jp: '手洗い', reading: 'てあらい', meaning: 'cuci tangan' },
  { jp: '殺菌', reading: 'さっきん', meaning: 'sterilisasi / membunuh kuman' },
  { jp: '加熱', reading: 'かねつ', meaning: 'pemanasan / memasak' },
  { jp: '冷却', reading: 'れいきゃく', meaning: 'pendinginan' },
  { jp: '冷凍', reading: 'れいとう', meaning: 'pembekuan' },
  { jp: '冷蔵', reading: 'れいぞう', meaning: 'penyimpanan dingin (kulkas)' },
  { jp: '異物混入', reading: 'いぶつこんにゅう', meaning: 'kontaminasi benda asing' },
  { jp: '原材料', reading: 'げんざいりょう', meaning: 'bahan baku' },
  { jp: '消費期限', reading: 'しょうひきげん', meaning: 'batas waktu konsumsi (use-by)' },
  { jp: '賞味期限', reading: 'しょうみきげん', meaning: 'baik digunakan sebelum (best-before)' },
  { jp: '作業服', reading: 'さぎょうふく', meaning: 'seragam kerja' },
  { jp: '手袋', reading: 'てぶくろ', meaning: 'sarung tangan' },
  { jp: '包装', reading: 'ほうそう', meaning: 'pengemasan / packing' },
  { jp: '検品', reading: 'けんぴん', meaning: 'pemeriksaan produk / QC' },
  { jp: '不良品', reading: 'ふりょうひん', meaning: 'produk cacat' },
  { jp: '清掃', reading: 'せいそう', meaning: 'pembersihan menyeluruh' },
  { jp: '労災', reading: 'ろうさい', meaning: 'kecelakaan kerja' },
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

export const SSW_VOCAB_EXTRA_SECTORS = [
  {
    id: 'kaigo',
    label: 'Perawat Lansia (Kaigo / 介護)',
    items: [
      { jp: '介護', reading: 'かいご', meaning: 'perawatan lansia' },
      { jp: '利用者', reading: 'りようしゃ', meaning: 'penghuni / pasien panti' },
      { jp: '車いす', reading: 'くるまいす', meaning: 'kursi roda' },
      { jp: '入浴', reading: 'にゅうよく', meaning: 'mandi (bantuan mandi)' },
      { jp: '食事介助', reading: 'しょくじかいじょ', meaning: 'bantuan makan' },
      { jp: 'おむつ交換', reading: 'おむつこうかん', meaning: 'ganti popok' },
      { jp: '血圧', reading: 'けつあつ', meaning: 'tekanan darah' },
      { jp: '転倒', reading: 'てんとう', meaning: 'terjatuh' },
      { jp: '夜勤', reading: 'やきん', meaning: 'shift malam' },
      { jp: '声かけ', reading: 'こえかけ', meaning: 'menyapa sebelum membantu' },
    ],
  },
  {
    id: 'restoran',
    label: 'Restoran (Gaishoku / 外食)',
    items: [
      { jp: '接客', reading: 'せっきゃく', meaning: 'melayani tamu' },
      { jp: '注文', reading: 'ちゅうもん', meaning: 'pesanan' },
      { jp: 'お会計', reading: 'おかいけい', meaning: 'pembayaran / bill' },
      { jp: '予約', reading: 'よやく', meaning: 'reservasi' },
      { jp: '満席', reading: 'まんせき', meaning: 'tempat duduk penuh' },
      { jp: 'アレルギー', reading: 'あれるぎー', meaning: 'alergi makanan' },
      { jp: 'お冷や', reading: 'おひや', meaning: 'air putih dingin' },
      { jp: '持ち帰り', reading: 'もちかえり', meaning: 'bungkus / takeaway' },
      { jp: '厨房', reading: 'ちゅうぼう', meaning: 'dapur restoran' },
      { jp: '片付け', reading: 'かたづけ', meaning: 'membereskan meja' },
    ],
  },
  {
    id: 'hotel',
    label: 'Perhotelan (Shukuhaku / 宿泊)',
    items: [
      { jp: '客室', reading: 'きゃくしつ', meaning: 'kamar tamu' },
      { jp: 'フロント', reading: 'ふろんと', meaning: 'resepsionis' },
      { jp: 'ベッドメイキング', reading: 'べっどめいきんぐ', meaning: 'merapikan tempat tidur' },
      { jp: 'アメニティ', reading: 'あめにてぃ', meaning: 'perlengkapan kamar' },
      { jp: 'タオル', reading: 'たおる', meaning: 'handuk' },
      { jp: '忘れ物', reading: 'わすれもの', meaning: 'barang tertinggal' },
      { jp: 'チェックイン', reading: 'ちぇっくいん', meaning: 'check-in' },
      { jp: 'チェックアウト', reading: 'ちぇっくあうと', meaning: 'check-out' },
      { jp: '領収書', reading: 'りょうしゅうしょ', meaning: 'kuitansi resmi' },
      { jp: 'ご案内', reading: 'ごあんない', meaning: 'mengantar / memandu tamu' },
    ],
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
