// Buku Saku Siap Kerja & Hidup di Jepang: Rambu K3, Slip Gaji, Aturan Asrama/Zairyu, & Darurat

export const SAFETY_SIGNS = [
  { kanji: '安全第一', reading: 'あんぜんだいいち', arti: 'Keselamatan Nomor Satu', color: 'emerald', desc: 'Slogan utama proyek & pabrik: keselamatan kerja lebih penting dari kecepatan.' },
  { kanji: '立入禁止', reading: 'たちいりきんし', arti: 'Dilarang Masuk', color: 'rose', desc: 'Area berbahaya (mesin aktif, crane, tegangan tinggi). Dilarang masuk tanpa izin.' },
  { kanji: '頭上注意', reading: 'ずじょうちゅうい', arti: 'Awas Kepala / Benda Jatuh', color: 'amber', desc: 'Ada pekerjaan di atas atau palet crane melintas — wajib pakai helm.' },
  { kanji: '足元注意', reading: 'あしもとちゅうい', arti: 'Perhatikan Pijakan Kaki', color: 'amber', desc: 'Lantai licin, tangga curam, kabel melintang, atau lubang konstruksi.' },
  { kanji: '火気厳禁', reading: 'かきげんきん', arti: 'Dilarang Keras Api & Rokok', color: 'rose', desc: 'Terdapat bahan mudah terbakar (gas, tiner, bensin, debu kayu).' },
  { kanji: '感電注意', reading: 'かんでんちゅうい', arti: 'Bahaya Sengatan Listrik', color: 'amber', desc: 'Panel listrik tegangan tinggi — jangan menyentuh dengan tangan basah.' },
  { kanji: '保護具着用', reading: 'ほごぐちゃくよう', arti: 'Wajib Pakai APD Lengkap', color: 'sky', desc: 'Wajib memakai helm, kacamata, masker, penyumbat telinga, atau sepatu safety.' },
  { kanji: '回転物注意', reading: 'かいてんぶつちゅうい', arti: 'Awas Mesin Berputar / Terlilit', color: 'amber', desc: 'Hati-hati roller, gergaji, atau bor — jangan memakai sarung tangan kain longgar.' },
  { kanji: '整理整頓', reading: 'せいりせいとん', arti: 'Pilah & Tata Rapi (2S)', color: 'emerald', desc: 'Kembalikan alat ke tempatnya, jangan biarkan lorong atau pintu darurat terhalang.' },
  { kanji: '非常口', reading: 'ひじょうぐち', arti: 'Pintu Keluar Darurat', color: 'emerald', desc: 'Rute evakuasi saat kebakaran atau gempa. Dilarang menaruh barang di depannya.' },
  { kanji: '指差喚呼', reading: 'しさかんこ', arti: 'Tunjuk & Sebut Konfirmasi', color: 'sky', desc: 'Tunjuk objek/saklar dengan jari sambil ucapkan "Yoshi!" untuk nol kesalahan.' },
  { kanji: '高圧ガス', reading: 'こうあつがす', arti: 'Tabung Gas Tekanan Tinggi', color: 'rose', desc: 'Ikat rantai tabung tegak agar tidak jatuh dan jauhkan dari sumber panas.' },
];

export const PAYSLIP_TERMS = [
  { jp: '基本給', reading: 'きほんきゅう', group: 'Pendapatan', arti: 'Gaji Pokok bulanan sebelum lembur & tunjangan.' },
  { jp: '残業手当', reading: 'ざんぎょうてあて', group: 'Pendapatan', arti: 'Upah Lembur (di atas 8 jam/hari atau 40 jam/minggu, tarif +25% atau lebih).' },
  { jp: '深夜手当', reading: 'しんやてあて', group: 'Pendapatan', arti: 'Tunjangan Kerja Malam (pukul 22.00–05.00, tambahan +25%).' },
  { jp: '交通費', reading: 'こうつうひ', group: 'Pendapatan', arti: 'Penggantian ongkos transport kereta/bus menuju tempat kerja.' },
  { jp: '総支給額', reading: 'そうしきゅうがく', group: 'Total Kotor', arti: 'Total Gaji Kotor (Gaji pokok + semua lembur & tunjangan sebelum potongan).' },
  { jp: '健康保険', reading: 'けんこうほけん', group: 'Potongan', arti: 'Asuransi Kesehatan Nasional/Perusahaan (pasien hanya bayar 30% biaya berobat!).' },
  { jp: '厚生年金', reading: 'こうせいねんきん', group: 'Potongan', arti: 'Tabungan Pensiun Jepang (sebagian besar bisa diklaim balik/Lump-sum saat pulang permanen!).' },
  { jp: '雇用保険', reading: 'こようほけん', group: 'Potongan', arti: 'Asuransi Ketenagakerjaan (perlindungan bila berhenti bekerja).' },
  { jp: '所得税', reading: 'しょとくぜい', group: 'Potongan', arti: 'Pajak Penghasilan Nasional (otomatis dipotong bulanan sesuai tabel).' },
  { jp: '住民税', reading: 'じゅうみんぜい', group: 'Potongan', arti: 'Pajak Penduduk Daerah (biasanya mulai ditagih di tahun ke-2 tinggal di Jepang).' },
  { jp: '寮費・光熱費', reading: 'りょうひ・こうねつひ', group: 'Potongan', arti: 'Sewa kamar asrama & tagihan listrik/air/gas (bila dipotong langsung dari gaji).' },
  { jp: '差引支給額 (手取り)', reading: 'さしひきしきゅうがく・てどり', group: 'Diterima', arti: 'Gaji Bersih (Take-Home Pay) yang benar-benar masuk ke rekening bank Anda.' },
];

export const LIFE_SURVIVAL_GUIDES = [
  {
    id: 'zairyu',
    title: '1. Dokumen Wajib & 14 Hari Pertama di Jepang',
    points: [
      'Selalu bawa Kartu Tinggal (在留カード / Zairyu Card) setiap keluar rumah! Polisi berhak memeriksa sewaktu-waktu.',
      'Maksimal 14 hari setelah menempati asrama/apartemen, wajib lapor alamat ke Balai Kota (市役所 / 区役所) untuk daftar 住民票 (Juminhyo).',
      'Buka rekening bank Jepang (misal Japan Post Bank / ゆうちょ銀行) bersama pendamping SSW untuk terima transfer gaji resmi.',
      'Simpan foto/salinan paspor, kartu Zairyu, dan nomor konsulat/KBRI Tokyo atau KJRI Osaka di ponsel.',
    ],
  },
  {
    id: 'gomi',
    title: '2. Aturan Pilah Sampah Ketat (ゴミの分別)',
    points: [
      '燃えるゴミ (Moeru Gomi): sisa makanan, tisu kotor, kayu kecil — dibuang di hari jadwal tertentu memakai kantong plastik kota.',
      '燃えないゴミ (Moenai Gomi): keramik pecah, kaca, payung rusak, panci kecil — dibungkus aman agar petugas tidak terluka.',
      '資源ゴミ (Shigen Gomi): botol PET (cuci, lepas label & tutup), kaleng aluminium/baja, kardus/koran diikat rapi.',
      'Jangan membuang sampah malam terlalu dini atau di hari yang salah; kantong bisa ditolak & diberi stiker peringatan oleh pengurus asrama!',
    ],
  },
  {
    id: 'dorm',
    title: '3. Etika Asrama (寮), Sepeda & Tetangga',
    points: [
      'Jangan berisik setelah pukul 22.00 malam (menelepon keras, menyetel musik, mesin cuci larut malam — dinding bangunan Jepang tipis).',
      'Sepeda di Jepang WAJIB punya registrasi anti-pencurian (防犯登録) dan lampu nyala di malam hari. Dilarang berboncengan orang dewasa atau memakai HP/payung sambil bersepeda!',
      'Kamar mandi Jepang harus sering dibuka ventilasinya agar tidak berjamur (denda perbaikan saat keluar asrama bisa mahal).',
      'Jangan pernah meminjam atau menggunakan fasilitas apartemen/asrama teman tanpa izin.',
    ],
  },
  {
    id: 'emergency',
    title: '4. Nomor Darurat, Gempa & Sakit di Jepang',
    points: [
      'Polisi (Kecelakaan/Kehilangan/Kejahatan): tekan 110 (gratis dari semua telepon/telepon umum).',
      'Pemadam Kebakaran & Ambulans Gawat Darurat: tekan 119. Sebutkan: 「火事です」(kebakaran) atau 「救急です」(butuh ambulans) + alamat/landmark.',
      'Gempa Kuat (地震): berlindung di bawah meja kuat, lindungi kepala, JANGAN pakai lift, buka pintu keluar agar tidak macet, tunggu info evakuasi (避難所).',
      'Sakit Biasa: ke klinik terdekat bawa Kartu Asuransi (健康保険証 / マイナ保険証) agar cukup bayar 30% biaya berobat.',
    ],
  },
];
