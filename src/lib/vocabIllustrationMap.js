// Semantic matcher assigning accurate, contextual visual scene themes to Japanese + Indonesian vocabulary

export const ILLUST_THEMES = {
  water_drink: { id: 'water_drink', label: 'Minuman & Air', bg: ['#0284C7', '#38BDF8'], ring: '#BAE6FD' },
  coffee_tea: { id: 'coffee_tea', label: 'Kopi, Teh & Susu', bg: ['#92400E', '#D97706'], ring: '#FDE68A' },
  food_meal: { id: 'food_meal', label: 'Makanan & Masakan', bg: ['#EA580C', '#FB923C'], ring: '#FED7AA' },
  fruit_veg: { id: 'fruit_veg', label: 'Tanaman & Pertanian', bg: ['#16A34A', '#4ADE80'], ring: '#BBF7D0' },
  meat_fish: { id: 'meat_fish', label: 'Ikan, Telur & Daging', bg: ['#0EA5E9', '#14B8A6'], ring: '#99F6E4' },
  animal_pet: { id: 'animal_pet', label: 'Hewan & Ternak', bg: ['#B45309', '#F59E0B'], ring: '#FDE68A' },
  train_bus: { id: 'train_bus', label: 'Kereta, Stasiun & Bus', bg: ['#2563EB', '#60A5FA'], ring: '#BFDBFE' },
  car_bike: { id: 'car_bike', label: 'Mobil, Sepeda & Jalan', bg: ['#1D4ED8', '#3B82F6'], ring: '#DBEAFE' },
  plane_travel: { id: 'plane_travel', label: 'Wisata & Perjalanan', bg: ['#0369A1', '#38BDF8'], ring: '#BAE6FD' },
  ship_sea: { id: 'ship_sea', label: 'Laut & Perkapalan', bg: ['#0F766E', '#2DD4BF'], ring: '#99F6E4' },
  home_building: { id: 'home_building', label: 'Rumah & Bangunan', bg: ['#7C3AED', '#A78BFA'], ring: '#DDD6FE' },
  school_book: { id: 'school_book', label: 'Belajar & Membaca', bg: ['#4F46E5', '#818CF8'], ring: '#C7D2FE' },
  medical_health: { id: 'medical_health', label: 'Kesehatan & Medis', bg: ['#DC2626', '#FB7185'], ring: '#FECDD3' },
  clean_hygiene: { id: 'clean_hygiene', label: 'Kebersihan & Cuci', bg: ['#0891B2', '#22D3EE'], ring: '#A5F3FC' },
  body_part: { id: 'body_part', label: 'Tubuh & Wajah', bg: ['#E11D48', '#F472B6'], ring: '#FBCFE8' },
  safety_work: { id: 'safety_work', label: 'Keselamatan & Proyek', bg: ['#D97706', '#FBBF24'], ring: '#FEF08A' },
  factory_tech: { id: 'factory_tech', label: 'Mesin, Listrik & Tech', bg: ['#475569', '#94A3B8'], ring: '#CBD5E1' },
  music_art: { id: 'music_art', label: 'Musik, Film & Warna', bg: ['#A21CAF', '#E879F9'], ring: '#F5D0FE' },
  time_clock: { id: 'time_clock', label: 'Waktu & Kalender', bg: ['#0D9488', '#5EEAD4'], ring: '#99F6E4' },
  weather_sky: { id: 'weather_sky', label: 'Cuaca & Musim', bg: ['#2563EB', '#F59E0B'], ring: '#FDE68A' },
  nature_mountain: { id: 'nature_mountain', label: 'Alam, Gunung & Hutan', bg: ['#15803D', '#34D399'], ring: '#A7F3D0' },
  money_shop: { id: 'money_shop', label: 'Uang & Belanja', bg: ['#CA8A04', '#FACC15'], ring: '#FEF08A' },
  person_social: { id: 'person_social', label: 'Orang & Keluarga', bg: ['#DB2777', '#F472B6'], ring: '#FBCFE8' },
  speech_comm: { id: 'speech_comm', label: 'Sapaan & Komunikasi', bg: ['#9333EA', '#C084FC'], ring: '#E9D5FF' },
  sleep_rest: { id: 'sleep_rest', label: 'Tidur & Istirahat', bg: ['#312E81', '#6366F1'], ring: '#C7D2FE' },
  feeling_heart: { id: 'feeling_heart', label: 'Perasaan & Sifat', bg: ['#E11D48', '#FB7185'], ring: '#FECDD3' },
  wear_cloth: { id: 'wear_cloth', label: 'Pakaian & Topi', bg: ['#6D28D9', '#A855F7'], ring: '#DDD6FE' },
  daily_gear: { id: 'daily_gear', label: 'Sepatu, Tas & Benda', bg: ['#0F766E', '#14B8A6'], ring: '#99F6E4' },
  direction_move: { id: 'direction_move', label: 'Gerak & Arah', bg: ['#059669', '#34D399'], ring: '#A7F3D0' },
  concept_seal: { id: 'concept_seal', label: 'Ungkapan & Konsep', bg: ['#B91C1C', '#EF4444'], ring: '#FCA5A5' },
};

const RULES = [
  // 1. Sapaan & ungkapan komunikasi lebih dulu agar tidak tertangkap kata "pagi/siang/malam"
  { id: 'speech_comm', jp: /挨拶|おはよう|こんにち|こんばん|おやすみ|ありがとう|すみません|お願/, txt: /\b(selamat pagi|selamat siang|selamat sore|selamat malam|selamat tidur|terima kasih|permisi|maaf|halo|sapaan|sampai jumpa)\b/ },

  // 2. Keselamatan kerja, kebakaran, pintu darurat & bahaya
  { id: 'safety_work', jp: /安全|危険|危ない|火事|火災|非常口|ヘルメット|足場|点呼|点検|工事|建設|工具|保護|防塵|チェーンソー|伐採|溶接|締|停止|転倒|救命|禁止|労災|重機|フォーク|立入/, txt: /\b(helm|keselamatan|aman|berbahaya|bahaya|kebakaran|pintu darurat|sabuk pengaman|perancah|proyek|konstruksi|alat berat|perkakas|las|pengelasan|inspeksi|pelindung|masker|gergaji|rantai|berhenti|terjatuh|pelampung|dilarang|apd|kecelakaan|baut|dongkrak)\b/ },

  // 3. Kebersihan, cuci, sabun & sanitasi (dibedakan dari palang medis rumah sakit)
  { id: 'clean_hygiene', jp: /洗剤|洗濯|洗う|手洗|掃除|清掃|殺菌|消毒|清潔|風呂|トイレ|衛生/, txt: /\b(deterjen|sabun|cuci|mencuci|cuci tangan|kebersihan|bersih|higiene|sterilisasi|disinfeksi|sapu|vakum|kamar mandi|toilet|pembersihan)\b/ },

  // 4. Medis & sakit (kecualikan pestisida/pemanasan!)
  { id: 'medical_health', jp: /医|病|熱中症|介護|介助|血圧|入浴|車いす|けが|びょう|くすり|いたい|(?<!農)薬|(?<!加)熱/, txt: /\b(rumah sakit|dokter|klinik|obat|sakit|demam|nyeri|sehat|kesehatan|perawat|lansia|panti|kursi roda|tekanan darah|darah|keracunan|luka|p3k|asuransi|sengatan panas)\b/ },

  // 5. Wisata, bandara & hotel (sebelum cuaca "空" agar 空港 tidak ke cuaca!)
  { id: 'plane_travel', jp: /飛行|空港|旅行|観光|切符|券|パスポート|ホテル|旅館|宿泊|チェック|予約|案内|客室|受付/, txt: /\b(pesawat|bandara|penerbangan|bagasi|paspor|tiket|wisata|perjalanan|liburan|hotel|penginapan|kamar tamu|resepsionis|check-in|check-out|reservasi)\b/ },

  // 6. Kopi, teh, susu & makanan olahan (sebelum air & cuaca agar 飲食料品/冷蔵/お冷や tepat sasaran!)
  { id: 'coffee_tea', jp: /茶|珈琲|コーヒー|紅茶|ジュース|牛乳|ミルク|ビール|酒|コップ/, txt: /\b(kopi|teh|susu|susu sapi|jus|bir|minuman beralkohol|sake|kafe|cangkir)\b/ },
  { id: 'food_meal', jp: /飲食料品|食|パン|ラーメン|ケーキ|飴|菓子|アイスクリーム|弁当|料理|ごはん|昼ご|朝ご|夕ご|砂糖|塩|醤油|冷蔵|冷凍|加熱|冷却|味付|美味|おいし|辛|甘|厨房|配膳|アレルギー|お会計/, txt: /\b(makan|sarapan|makan siang|makan malam|nasi|roti|ramen|kue|permen|camilan|bento|bekal|masak|masakan|memasak|dapur|restoran|kantin|resep|rasa|manis|pedas|asin|enak|lezat|gula|garam|bumbu|kulkas|penyimpanan dingin|pembekuan|pendinginan|pemanasan|bahan baku|pengemasan|pengolahan makanan|alergi|lapar)\b/ },
  { id: 'water_drink', jp: /飲み|飲む|お冷|水揚げ|水泳|泳|温泉|(^|[\s・])水($|[\s・])/, txt: /\b(minum|minuman|air putih|air minum|air panas|es batu|berenang|kehausan|air)\b/ },

  // 8. Cuaca & musim
  { id: 'weather_sky', jp: /天気|雨|雪|風|雲|晴|曇|星|雷|冬|寒い|暑い|冷たい|台風|(^|[\s・])空($|[\s・])/, txt: /\b(cuaca|hujan|salju|angin|awan|cerah|mendung|langit|bintang|petir|topan|musim dingin|sejuk|hangat|dingin)\b/ },

  // 9. Tidur, mimpi, istirahat, tempat tidur
  { id: 'sleep_rest', jp: /寝|昼寝|眠い|夢|ベッド|布団|休み|休憩/, txt: /\b(tidur|tidur siang|mengantuk|mimpi|tempat tidur|kasur|selimut|istirahat|beristirahat|libur)\b/ },

  // 10. Anggota tubuh (tanpa substring yg menabrak 苦手/手伝う/入口/出口/目標/指輪)
  { id: 'body_part', jp: /頭|顔|お腹|腹|髪|前髪|手首|手指|足首|足元|(^|[\s・])(目|耳|口|手|足|体|指|歯|背)($|[\s・])/, txt: /\b(wajah|mata(?!hari)|telinga|mulut|tangan(?!\s)|kaki(?!\s*(?:lima|gunung))|tubuh|badan|perut|rambut|jari|gigi|punggung|tinggi badan)\b|\bkepala(?!\s+(?:tim|bagian|sekolah|toko|divisi|stasiun|desa|kantor))\b/ },

  // 11. Tanaman, sayur, buah & pertanian
  { id: 'fruit_veg', jp: /農業|耕種|畑|苗|種|肥料|農薬|収穫|草|剪定|水やり|野菜|果物|りんご|トマト|米|みかん|バナナ|森林|林業|植林|枝打|下刈/, txt: /\b(sayur|sayuran|buah-buahan|apel|tomat|jeruk|pisang|mangga|beras|pertanian|ladang|kebun|bibit|benih|pupuk|pestisida|panen|tanaman|padi|menyiram tanaman|kehutanan|penanaman|pemangkasan)\b/ },

  // 12. Kapal, laut, pelabuhan
  { id: 'ship_sea', jp: /船|海|港|波|網|造船|養殖/, txt: /\b(kapal|perkapalan|nelayan|laut|pantai|pelabuhan|ombak|jaring|akuakultur|budidaya|dermaga|pelayaran)\b/ },

  // 13. Ikan, telur & daging olahan
  { id: 'meat_fish', jp: /魚|肉|牛肉|豚肉|鶏肉|卵|たまご|刺身|寿司|漁/, txt: /\b(ikan|daging|telur|sushi|sashimi|perikanan)\b/ },

  // 14. Hewan hidup & ternak
  { id: 'animal_pet', jp: /犬|猫|鳥|馬|牛|豚|鶏|羊|虫|動物|畜産|飼料|えさ/, txt: /\b(anjing|kucing|burung|kuda|sapi|babi|ayam|domba|serangga|hewan|ternak|peternakan|pakan)\b/ },

  // 15. Kereta, stasiun & bus umum
  { id: 'train_bus', jp: /電車|新幹線|駅|バス|ホーム|線路|踏切|改札/, txt: /\b(kereta|kereta listrik|stasiun|bus|peron|rel|perlintasan)\b/ },

  // 16. Mobil, motor, sepeda & lalu lintas
  { id: 'car_bike', jp: /車|自動車|自転車|バイク|タクシー|運転|道路|信号|交通|運送|配達|免許|ブレーキ|タイヤ|エンジン|整備/, txt: /\b(mobil|sepeda|motor|taksi|mengemudi|sopir|jalan|ujung jalan|lalu lintas|lampu lalu lintas|sinyal|truk|pengiriman|sim|rem|ban|oli|bengkel|servis|parkir)\b/ },

  // 17. Sekolah, buku, tulis & belajar (sebelum music_art agar 図面 -> gambar teknis)
  { id: 'school_book', jp: /学校|勉強|先生|学生|大学|漢字|字|読書|図書館|本棚|絵本|鉛筆|ペン|筆記|英語|日本語|試験|問題|宿題|練習|教|学|図面|書|読|意味|(^|[\s・])本($|[\s・])/, txt: /\b(sekolah|belajar|guru|dosen|pelajar|mahasiswa|universitas|buku|kamus|majalah|prangko|pensil|pena|pulpen|huruf|kanji|hiragana|katakana|membaca|cara membaca|menulis|ujian|tes|soal|latihan|pelajaran|tugas|pr|kelas|perpustakaan|mengajar|arti|gambar teknis|blueprint|teknik informatika|bahasa jepang|bahasa inggris)\b/ },

  // 18. Musik, film, foto, lukisan & warna
  { id: 'music_art', jp: /音楽|歌|弾く|ピアノ|ギター|ラジオ|映画|写真|絵|色|赤|青|白|黒|緑|黄色|趣味/, txt: /\b(musik|lagu|bernyanyi|piano|gitar|radio|film|bioskop|foto|kamera|lukis|lukisan|warna|merah|biru|putih|hitam|hijau|kuning|hobi)\b/ },

  // 19. Orang, nama & keluarga
  { id: 'person_social', jp: /私|あなた|彼|彼女|人|男|女|子|友|家族|父|母|兄|姉|弟|妹|名前|名|利用者|駅員|主任|一緒|生まれる|あげる|くれる/, txt: /\b(saya|aku|kamu|anda|dia|orang|pria|wanita|laki-laki|perempuan|anak|bayi|teman|sahabat|keluarga|ayah|ibu|kakak|adik|suami|istri|nama|kepala tim|petugas|tamu|pekerja|bersama|dilahirkan|terkenal)\b/ },

  // 20. Uang, toko, harga & oleh-oleh
  { id: 'money_shop', jp: /円|金|買|売|店|安|高|領収|勘定|払|値段|料金|スーパー|コンビニ|割引|現金|カード|レシート|土産|お土産|商品/, txt: /\b(yen|uang|harga|biaya|bayar|beli|membeli|jual|menjual|toko|warung|konbini|minimarket|supermarket|murah|mahal|kuitansi|struk|diskon|tunai|kartu|kasir|ekonomi|gaji|belanja|oleh-oleh|produk)\b/ },

  // 21. Waktu & jadwal
  { id: 'time_clock', jp: /時|分|半|朝|昼|夜|晩|今日|明日|あさって|昨日|毎日|毎週|毎月|毎年|週|月|年|曜日|春|夏|秋|今|早|遅|夜勤|期限|いつも/, txt: /\b(jam|pukul|menit|waktu|hari|hari ini|pagi|siang|sore|malam|besok|lusa|kemarin|selalu|kapan|minggu|bulan|tahun|senin|selasa|rabu|kamis|jumat|sabtu|jadwal|kalender|cepat|terlambat|shift|kadaluarsa|batas waktu|durasi|musim)\b/ },

  // 22. Rumah, ruangan, kota & tempat
  { id: 'home_building', jp: /家|部屋|アパート|マンション|エレベーター|廊下|台所|窓|ドア|玄関|入口|出口|庭|机|いす|椅子|事務室|会社|銀行|郵便|東京|京都|大阪|国|町|村|工場|ゴミ/, txt: /\b(rumah|apartemen|kamar|dapur|jendela|pintu|pintu masuk|pintu keluar|taman|meja|kursi|kantor|perusahaan|pabrik|bank|kantor pos|negara|kota|desa|tokyo|kyoto|osaka|gedung|lift|lantai|sampah|sofa)\b/ },

  // 23. Mesin, listrik, baterai & teknologi
  { id: 'factory_tech', jp: /パソコン|携帯|スマホ|電話|テレビ|電池|機械|電気|節電|製造|組立|加工|配線|製品|検品|不良|技術/, txt: /\b(komputer|laptop|ponsel|hp|telepon|tv|televisi|mesin|listrik|lampu|baterai|aki|kabel|produksi|manufaktur|perakitan|suku cadang|komponen|cacat|printer|teknologi|keterampilan|aplikasi|internet|email|pemeriksaan produk)\b/ },

  // 24. Alam, gunung & pohon
  { id: 'nature_mountain', jp: /山|川|森|林|木|花|桜|丸太|自然|土地|(^|[\s・])(土|池)($|[\s・])/, txt: /\b(gunung|sungai|hutan|pohon|kayu|bunga|sakura|kembang api|rumput|tanah|batu|alam|lereng|ranting|daun|kolam|danau|jepang)\b/ },

  // 25. Sepatu, tas, kunci, kacamata & barang bawaan harian
  { id: 'daily_gear', jp: /靴|長靴|傘|鍵|めがね|眼鏡|鞄|かばん|財布|手袋|箱|タオル|指輪/, txt: /\b(sepatu|sepatu bot|payung|kunci|kacamata|tas|dompet|sarung tangan|kotak|handuk|kantong|plastik|cincin)\b/ },

  // 26. Pakaian & topi
  { id: 'wear_cloth', jp: /服|作業服|着物|シャツ|ズボン|ジャケット|帽子|着る|脱ぐ|かける/, txt: /\b(baju|pakaian|seragam|seragam kerja|topi|celana|jaket|kemeja|memakai|melepas)\b/ },

  // 27. Komunikasi lanjutan
  { id: 'speech_comm', jp: /話|言|聞|質問|答|返事|説明|確認|報告|連絡|相談|言葉|声/, txt: /\b(bicara|berbicara|kata|dengar|mendengar|tanya|bertanya|pertanyaan|jawab|penjelasan|konfirmasi|pemeriksaan|lapor|laporkan|kabar|kontak|hubungi|diskusi|suara|panggil|cerita)\b/ },

  // 28. Perasaan & sifat
  { id: 'feeling_heart', jp: /好|嫌|苦手|楽|嬉|喜|悲|怒|心配|安心|元気|怖|大変|親切|丁寧|大切|美しい|愛|恋|静か/, txt: /\b(suka|kurang suka|benci|senang|menyenangkan|menikmati|gembira|sedih|marah|khawatir|lega|tenang|semangat|takut|berat|ramah|penting|berharga|indah|cantik|bahagia|malu|bosan|kaget|cinta)\b/ },

  // 29. Arah & gerakan
  { id: 'direction_move', jp: /行|来|帰|走|歩|立|座|入|出|開|閉|作|使|待|持|送|届|起|働|遊|散歩|手伝|降ります|降り|右|左|上|下|東|西|南|北|どちら|どこ/, txt: /\b(pergi|datang|pulang|lari|berlari|jalan kaki|berjalan|jalan santai|berdiri|duduk|masuk|keluar|buka|tutup|buat|membuat|pakai|menggunakan|tunggu|menunggu|bawa|dibawa|kirim|bangun|kerja|bekerja|bermain|membantu|turun kendaraan|arah|kanan|kiri|atas|bawah|timur|barat|selatan|utara|di mana)\b/ },
];

export function resolveVocabTheme(item = {}) {
  const jp = String(item.jp || item.word || item.char || '').trim();
  const reading = String(item.reading || item.read || '').trim();
  // Bersihkan catatan penjelas di dalam kurung spt "(sopan)", "(cuaca)" agar tidak memicu salah cocok
  const rawMeaning = String(item.meaning || item.id || item.idText || '').toLowerCase();
  const meaning = rawMeaning.replace(/\([^)]*\)/g, ' ');
  const jpAll = `${jp} ${reading}`;

  for (const r of RULES) {
    if (r.jp.test(jpAll) || r.txt.test(meaning)) {
      return ILLUST_THEMES[r.id];
    }
  }
  return ILLUST_THEMES.concept_seal;
}
