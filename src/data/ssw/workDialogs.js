// Bank Kalimat Kerja Lengkap & Simulasi Dialog 2 Arah Dunia Kerja Jepang

export const WORK_DIALOG_PHRASES = [
  // 1. Salam & Etika Shift
  {
    group: 'salam',
    category: 'Salam Pagi Kerja',
    jp: 'おはようございます。本日もよろしくお願いします。',
    reading: 'おはようございます。ほんじつもよろしくおねがいします。',
    meaning: 'Selamat pagi. Mohon bimbingannya juga untuk hari ini.',
  },
  {
    group: 'salam',
    category: 'Selesai Kerja',
    jp: 'お先に失礼します。お疲れさまでした。',
    reading: 'おさきにしつれいします。おつかれさまでした。',
    meaning: 'Permisi pulang duluan. Terima kasih atas kerja kerasnya hari ini.',
  },
  {
    group: 'salam',
    category: 'Masuk Ruangan Atasan',
    jp: '失礼します。今よろしいでしょうか。',
    reading: 'しつれいします。いまよろしいでしょうか。',
    meaning: 'Permisi (masuk). Apakah sekarang Anda punya waktu sebentar?',
  },
  {
    group: 'salam',
    category: 'Terima Kasih Bantuan',
    jp: '助かりました。ありがとうございます。',
    reading: 'たすかりました。ありがとうございます。',
    meaning: 'Sangat terbantu! Terima kasih banyak.',
  },
  {
    group: 'salam',
    category: 'Minta Maaf Kesalahan',
    jp: 'すみません、気をつけます。以後注意します。',
    reading: 'すみません、きをつけます。いごちゅういします。',
    meaning: 'Maaf, saya akan lebih berhati-hati ke depannya.',
  },

  // 2. Hou-Ren-So (Lapor - Hubungi - Konsultasi)
  {
    group: 'horenso',
    category: 'Konfirmasi (報連相)',
    jp: 'すみません、確認してもいいですか。',
    reading: 'すみません、かくにんしてもいいですか。',
    meaning: 'Permisi, boleh saya memastikan dulu?',
  },
  {
    group: 'horenso',
    category: 'Lapor Selesai (報告)',
    jp: '作業が終わりました。次は何をすればいいですか。',
    reading: 'さぎょうがおわりました。つぎはなにをすればいいですか。',
    meaning: 'Pekerjaan sudah selesai. Berikutnya apa yang harus saya kerjakan?',
  },
  {
    group: 'horenso',
    category: 'Lapor Progres (報告)',
    jp: '今、半分くらい終わりました。夕方までに終わります。',
    reading: 'いま、はんぶんくらいおわりました。ゆうがたまでにおわります。',
    meaning: 'Sekarang baru selesai sekitar setengahnya. Akan selesai sebelum sore.',
  },
  {
    group: 'horenso',
    category: 'Konsultasi Kesulitan (相談)',
    jp: 'ちょっと相談したいことがあります。',
    reading: 'ちょっとそうだんしたいことがあります。',
    meaning: 'Ada hal yang ingin saya konsultasikan sebentar.',
  },
  {
    group: 'horenso',
    category: 'Hubungi Terlambat (連絡)',
    jp: '電車が遅れています。１０分ほど遅刻します。',
    reading: 'でんしゃがおくれています。じゅっぷんほどちこくします。',
    meaning: 'Kereta terlambat. Saya akan telat sekitar 10 menit.',
  },

  // 3. Instruksi & Minta Penjelasan Ulang
  {
    group: 'instruksi',
    category: 'Minta Ulang Pelan',
    jp: 'すみません、もう少しゆっくり話してください。',
    reading: 'すみません、もうすこしゆっくりはなしてください。',
    meaning: 'Maaf, tolong berbicara sedikit lebih pelan.',
  },
  {
    group: 'instruksi',
    category: 'Tidak Paham Kosakata',
    jp: 'その言葉の意味が分かりません。見せていただけますか。',
    reading: 'そのことばのいみがわかりません。みせていただけますか。',
    meaning: 'Saya belum paham arti kata itu. Boleh tolong tunjukkan contohnya?',
  },
  {
    group: 'instruksi',
    category: 'Ulangi Instruksi Kerja',
    jp: 'もう一度言っていただけますか。メモを取ります。',
    reading: 'もういちどいっていただけますか。めもをとります。',
    meaning: 'Bisa tolong diulangi sekali lagi? Saya catat di buku catatan.',
  },
  {
    group: 'instruksi',
    category: 'Serah Terima Shift',
    jp: '午前の作業はここまで終わりました。お願いします。',
    reading: 'ごぜんのさぎょうはここまでおわりました。おねがいします。',
    meaning: 'Pekerjaan shift pagi sudah selesai sampai bagian ini. Mohon diteruskan.',
  },

  // 4. Masalah Mesin, Produk Cacat & K3
  {
    group: 'safety',
    category: 'Lapor Mesin Macet (連絡)',
    jp: '機械が止まりました。見てもらえますか。',
    reading: 'きかいがとまりました。みてもらえますか。',
    meaning: 'Mesinnya berhenti. Bisakah tolong diperiksa?',
  },
  {
    group: 'safety',
    category: 'Bunyi/Bau Aneh',
    jp: '機械から変な音がします。電源を切りました。',
    reading: 'きかいからへんなおとがします。でんげんをきりました。',
    meaning: 'Terdengar suara aneh dari mesin. Listriknya sudah saya matikan.',
  },
  {
    group: 'safety',
    category: 'Produk Cacat / Rusak',
    jp: 'この袋は破れています。不良品の箱に入れますか。',
    reading: 'このふくろはやぶれています。ふりょうひんのはこにいれますか。',
    meaning: 'Kantong ini robek. Apakah saya masukkan ke kotak produk cacat?',
  },
  {
    group: 'safety',
    category: 'Stok Hampir Habis',
    jp: '材料がもうすぐなくなります。補充しましょうか。',
    reading: 'ざいりょうがもうすぐなくなります。ほじゅうしましょうか。',
    meaning: 'Bahannya sebentar lagi habis. Apakah saya isi ulang / ambil stoknya?',
  },
  {
    group: 'safety',
    category: 'Awas Bahaya Lapangan',
    jp: '足元が濡れて滑りやすいです。気をつけてください。',
    reading: 'あしもとがぬれてすべりやすいです。きをつけてください。',
    meaning: 'Lantai di bawah basah dan licin. Harap berhati-hati.',
  },
  {
    group: 'safety',
    category: 'Kejadian Nyaris Celaka',
    jp: 'さっき危ないことがありました。報告します。',
    reading: 'さっきあぶないことがありました。ほうこくします。',
    meaning: 'Tadi ada kejadian hampir celaka (Hiyari-Hatto). Saya laporkan.',
  },

  // 5. Kesehatan, Izin, Cuti & Asrama
  {
    group: 'kesehatan',
    category: 'Kurang Enak Badan',
    jp: '少し気分が悪いです。休んでもいいですか。',
    reading: 'すこしきぶんがわるいです。やすんでもいいですか。',
    meaning: 'Saya merasa agak kurang enak badan. Bolehkah saya istirahat sebentar?',
  },
  {
    group: 'kesehatan',
    category: 'Lapor Luka Kerja',
    jp: '作業中に指を切りました。消毒したいです。',
    reading: 'さぎょうちゅうにゆびをきりました。しょうどくしたいです。',
    meaning: 'Saat bekerja jari saya tersayat. Saya ingin mendisinfeksi & mengobatinya.',
  },
  {
    group: 'kesehatan',
    category: 'Izin Sakit (Pagi)',
    jp: '今朝から熱があります。本日お休みさせてください。',
    reading: 'けさからねつがあります。ほんじつおやすみさせてください。',
    meaning: 'Sejak pagi saya demam. Mohon izin tidak masuk hari ini.',
  },
  {
    group: 'kesehatan',
    category: 'Tanya Jadwal & Lembur',
    jp: '今日は残業がありますか。何時までですか。',
    reading: 'きょうはざんぎょうがありますか。なんじまでですか。',
    meaning: 'Hari ini apakah ada lembur? Sampai jam berapa?',
  },
  {
    group: 'kesehatan',
    category: 'Pengajuan Cuti (有給)',
    jp: '来週の木曜日に有給休暇を取りたいです。',
    reading: 'らいしゅうのもくようびにゆうきゅうきゅうかをとりたいです。',
    meaning: 'Saya ingin mengajukan cuti berbayar pada hari Kamis minggu depan.',
  },
  {
    group: 'kesehatan',
    category: 'Masalah Asrama',
    jp: '寮のエアコンが壊れています。直してもらえますか。',
    reading: 'りょうのえあこんがこわれています。なおしてもらえますか。',
    meaning: 'AC di asrama rusak. Bisakah minta tolong diperbaiki?',
  },
];

export const WORK_CONVERSATIONS = [
  {
    id: 'conv-machine',
    title: '1. Mesin Berhenti Mendadak di Jalur Kerja',
    context: 'Situasi wajib cepat melapor (連絡) tanpa membongkar mesin menyala sendiri.',
    lines: [
      {
        speaker: 'Pekerja SSW',
        jp: '班長、すみません。機械が急に止まりました。',
        reading: 'はんちょう、すみません。きかいがきゅうにとまりました。',
        id: 'Kepala tim, permisi. Mesinnya tiba-tiba berhenti.',
      },
      {
        speaker: 'Atasan',
        jp: 'わかりました。エラー番号は出ていますか。',
        reading: 'わかりました。えらーばんごうはでていますか。',
        id: 'Mengerti. Apakah muncul nomor error di layar?',
      },
      {
        speaker: 'Pekerja SSW',
        jp: 'はい、「E-04」と出ています。触らずに電源を切りましたか？と聞かれる前に非常停止を押しました。',
        reading: 'はい、「いーぜろよん」とでています。ひじょうていしをおしました。',
        id: 'Ya, muncul "E-04". Saya sudah menekan tombol henti darurat.',
      },
      {
        speaker: 'Atasan',
        jp: '対応が早いですね。今から見に行きますから、そこで待っていてください。',
        reading: 'たいおうがはやいですね。いまからみにいきますから、そこでまっていてください。',
        id: 'Responsnya cepat dan tepat. Saya ke sana sekarang, tunggu di situ ya.',
      },
    ],
  },
  {
    id: 'conv-instruction',
    title: '2. Instruksi Kurang Jelas Saat Shift Sibuk',
    context: 'Jangan asal menebak ("はい" padahal belum paham). Konfirmasi ulang secara sopan.',
    lines: [
      {
        speaker: 'Atasan',
        jp: 'この箱を倉庫の棚に運んで、ラベルを貼っておいて。',
        reading: 'このはこをそうこのたなにはこんで、らべるをはっておいて。',
        id: 'Bawa kotak ini ke rak gudang lalu tempelkan labelnya ya.',
      },
      {
        speaker: 'Pekerja SSW',
        jp: 'すみません、ラベルは赤い方ですか、白い方ですか。',
        reading: 'すみません、らべるはあかいほうですか、しろいほうですか。',
        id: 'Permisi, labelnya yang warna merah atau yang warna putih?',
      },
      {
        speaker: 'Atasan',
        jp: '今日出荷する分なので、赤い方を貼ってください。',
        reading: 'きょうしゅっかするぶんなので、あかいほうをはってください。',
        id: 'Karena bagian yang dikirim hari ini, tempelkan yang merah.',
      },
      {
        speaker: 'Pekerja SSW',
        jp: '承知しました。赤いラベルを貼って、倉庫に運びます。',
        reading: 'しょうちしました。あかいらべるをはって、そうこにはこびます。',
        id: 'Baik, dimengerti. Saya tempel label merah lalu bawa ke gudang.',
      },
    ],
  },
  {
    id: 'conv-sick',
    title: '3. Lapor Demam & Izin Ke Klinik Sebelum Masuk Kerja',
    context: 'Wajib menghubungi atasan sebelum jam masuk kerja (jangan menghilang tanpa kabar).',
    lines: [
      {
        speaker: 'Pekerja SSW',
        jp: 'おはようございます。今朝から３８度の熱があります。',
        reading: 'おはようございます。けさからさんじゅうはちどのねつがあります。',
        id: 'Selamat pagi. Sejak pagi tadi saya demam 38 derajat.',
      },
      {
        speaker: 'Atasan',
        jp: 'そうですか。今日は無理をしないで休んで、病院へ行ってください。',
        reading: 'そうですか。きょうはむりをしないでやすんで、びょういんへいってください。',
        id: 'Begitu ya. Hari ini jangan memaksakan diri, istirahat dan pergi ke rumah sakit ya.',
      },
      {
        speaker: 'Pekerja SSW',
        jp: 'ありがとうございます。病院が終わったら、結果を連絡します。',
        reading: 'ありがとうございます。びょういんがおわったら、けっかをれんらくします。',
        id: 'Terima kasih. Setelah selesai periksa di rumah sakit, saya kabari hasilnya.',
      },
    ],
  },
  {
    id: 'conv-ng',
    title: '4. Menemukan Produk Cacat / Kemasan Sobek (QC)',
    context: 'Di Jepang kejujuran melaporkan barang cacat sangat dihargai daripada meloloskannya.',
    lines: [
      {
        speaker: 'Pekerja SSW',
        jp: 'すみません、この製品に少し傷があります。出荷していいですか。',
        reading: 'すみません、このせいひんにすこしきずがあります。しゅっかしていいですか。',
        id: 'Permisi, di produk ini ada sedikit goresan. Bolehkah dikirim?',
      },
      {
        speaker: 'Atasan',
        jp: '見せてください。…これは基準外ですね。不良品ボックスに入れてください。',
        reading: 'みせてください。これはきじゅんがいですね。ふりょうひんぼっくすにいれてください。',
        id: 'Coba saya lihat… Ini di luar standar. Masukkan ke kotak barang cacat ya.',
      },
      {
        speaker: 'Pekerja SSW',
        jp: 'わかりました。よく確認して作業を続けます。',
        reading: 'わかりました。よくかくにんしてさぎょうをつづけます。',
        id: 'Mengerti. Saya akan periksa dengan teliti dan lanjut bekerja.',
      },
    ],
  },
];
