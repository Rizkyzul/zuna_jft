// Data Kesiapan Sertifikat JFT-Basic A2 & 16 Bidang SSW (Tokutei Ginou 1)
import { SECTOR_BY_ID } from './sswAllSectors.js';
import { WORK_DIALOG_PHRASES } from './ssw/workDialogs.js';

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
    desc: 'Pilih bidang kerjamu dari 16 sektor resmi Tokutei Ginou 1, pelajari 25–30 istilah & soal CBT bidang.',
    target: 'Sertifikat Bidang',
  },
  {
    step: 4,
    title: 'Wawancara, K3 & Siap Kerja Jepang',
    desc: 'Latih Jikoshoukai, 10 tanya-jawab Mensetsu, Hou-Ren-So, rambu K3, & pahami slip gaji Jepang.',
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
      { id: 'jft-kanji', label: 'Kuasai Kanji Inti & Rambu Umum JFT-Basic (menu Bekal → Kanji)' },
      { id: 'jft-exam', label: 'Daftar & lulus ujian resmi JFT-Basic A2 (skor ≥ 200/250)' },
    ],
  },
  {
    id: 'work',
    track: 'all',
    title: 'D. Bahasa Kerja (Hou-Ren-So), Wawancara & Kesiapan Hidup Jepang',
    items: [
      { id: 'work-intro', label: 'Latih perkenalan diri 1 menit (Jikoshoukai) & 10 tanya-jawab wawancara Mensetsu' },
      { id: 'work-horenso', label: 'Hafal kalimat lapor (報告), hubungi (連絡), diskusi (相談) & dialog kerja' },
      { id: 'work-k3', label: 'Hafal 12 rambu K3 pabrik/proyek (立入禁止, 火気厳禁, 頭上注意, dll) & prinsip 5S' },
      { id: 'work-emergency', label: 'Mampu melapor saat sakit, terlambat, mesin rusak, atau produk cacat' },
      { id: 'work-life', label: 'Pahami komponen slip gaji (手取り), aturan pilah sampah, Zairyu Card & nomor 110/119' },
      { id: 'work-docs', label: 'Siapkan paspor, sertifikat JFT-Basic, sertifikat SSW, & dokumen MCU' },
    ],
  },
];

export const SSW_WORK_PHRASES = WORK_DIALOG_PHRASES;

export const SSW_OFFICIAL_LINKS = [
  {
    badge: 'Portal Utama • ID',
    title: 'Immigration Services Agency — Portal SSW Resmi (Bahasa Indonesia)',
    desc: 'Informasi resmi sistem visa Tokutei Ginou, alur penempatan, serta syarat 16 sektor kerja Jepang.',
    url: 'https://www.sswm.go.jp/id/',
  },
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
    badge: 'Restoran • ID / OTAFF',
    title: 'Portal Resmi OTAFF Restoran (Gaishoku)',
    desc: 'Buku teks resmi pelayanan tamu, masak, & manajemen higiene restoran SSW.',
    url: 'https://otaff1.jp/gaisyoku/',
  },
  {
    badge: 'Pertanian • ASAT-NCA',
    title: 'Portal Resmi ASAT (Buku Teks, Audio MP3 & Info Ujian)',
    desc: 'Buku teks resmi Pertanian Tanaman & Peternakan + materi Bahasa Jepang kerja gratis (tersedia Bahasa Indonesia).',
    url: 'https://asat-nca.jp/',
  },
  {
    badge: 'Ujian CBT • Prometric',
    title: 'Jadwal & Pendaftaran Ujian Prometric Indonesia (JFT & SSW)',
    desc: 'Cek jadwal kursi CBT resmi JFT-Basic & ujian keterampilan SSW (Kaigo, Hotel, Manufaktur, dll).',
    url: 'https://www.prometric-jp.com/en/ssw/',
  },
  {
    badge: 'Bahasa • JFT-Basic',
    title: 'Contoh Soal Resmi CBT JFT-Basic (The Japan Foundation)',
    desc: 'Kenali tampilan asli, navigasi soal, dan tombol audio ujian resmi JFT-Basic A2.',
    url: 'https://www.jpf.go.jp/jft-basic/sample/q01.html',
  },
];
