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
  // 1. Sapaan & komunikasi khusus (sebelum waktu/pagi/siang/malam)
  { id: 'speech_comm', jp: /挨拶|おはよう|こんにち|こんばん|おやすみ|ありがとう|すみません|お願|指差喚呼|連絡網|クレーム/, txt: /\b(selamat pagi|selamat siang|selamat sore|selamat malam|selamat tidur|terima kasih|permisi|maaf|halo|sapaan|sampai jumpa|tunjuk & sebut|keluhan)\b/ },

  // 2. Keselamatan kerja, K3, APD & tanda bahaya (sebelum body_part & wear_cloth agar 頭上注意/足元注意/耳栓/安全靴/作業服 tepat)
  { id: 'safety_work', jp: /安全|危険|危ない|火事|火災|火気|非常口|非常停止|ヘルメット|足場|親綱|手すり|高所作業|頭上|足元|点呼|点検|工事|建設|工具|保護|防塵|防毒|防護|耳栓|イヤーマフ|チェーンソー|伐採|溶接|締|停止|転倒|救命|禁止|労災|重機|クレーン|玉掛け|フォーク|立入|養生|挟まれ|巻き込まれ|ヒヤリハット|異物|合羽|反射ベスト|火花|消費期限|荷崩れ|異常|死角|内輪差|ラッシング/, txt: /\b(helm|keselamatan|aman|berbahaya|bahaya|kebakaran|pintu darurat|sabuk pengaman|perancah|proyek|konstruksi|alat berat|crane|perkakas|las|pengelasan|inspeksi|pelindung|masker|penyumbat telinga|gergaji|rantai|berhenti|terjatuh|pelampung|dilarang|apd|kecelakaan|baut|dongkrak|nyaris celaka|terjepit|terlilit|batas aman konsumsi|hati-hati|awas|kondisi tidak normal|titik buta|roboh)\b/ },

  // 3. Kebersihan, cuci, sanitasi & disinfeksi (sebelum medical & food & nature agar 下刈り dikecualikan ke pertanian/kehutanan)
  { id: 'clean_hygiene', jp: /洗剤|洗濯|洗う|洗い場|手洗|掃除|清掃|殺菌|消毒|清潔|衛生|トイレ|風呂|粘着ローラー|エアシャワー|整理整頓|異物混入|交差汚染|モップ|雑巾|バケツ|ダストクロス|スクイジー|ワックス|ポリッシャー|希釈|換気|排泄|おむつ|口腔ケア|拭き/, txt: /\b(deterjen|sabun|cuci|mencuci|pencucian|cuci tangan|kebersihan|bersih|higiene|sterilisasi|disinfeksi|sapu|vakum|kamar mandi|toilet|pembersihan(?!\s+semak)|alat pel|kain lap|ember|pengenceran|ventilasi|popok|air shower)\b/ },

  // 4. Medis, perawatan lansia & sakit (kecualikan 農薬/加熱)
  { id: 'medical_health', jp: /医|病|熱中症|介護|介助|血圧|体温|脈拍|入浴|清拭|移乗|体位変換|床ずれ|認知症|麻痺|杖|車いす|ナースコール|福祉|尊厳|感染|応急処置|食中毒|けが|びょう|くすり|いたい|(?<!農)薬|(?<!加)熱/, txt: /\b(rumah sakit|dokter|klinik|obat|sakit|demam|nyeri|sehat|kesehatan|perawat|lansia|panti|kursi roda|tekanan darah|suhu tubuh|denyut nadi|darah|keracunan|luka|p3k|asuransi|sengatan panas|demensia|kelumpuhan|infeksi|tongkat bantu)\b/ },

  // 5. Pakaian, seragam kerja & sarung tangan (sebelum home_building "pabrik" & body_part "tangan")
  { id: 'wear_cloth', jp: /作業服|服|着物|シャツ|ズボン|ジャケット|帽子|着る|脱ぐ/, txt: /\b(baju|pakaian|seragam|seragam kerja|topi|celana|jaket|kemeja|memakai|melepas)\b/ },
  { id: 'daily_gear', jp: /手袋|軍手|ゴム手袋|靴|長靴|スパイク靴|傘|鍵|めがね|眼鏡|鞄|かばん|財布|箱|タオル|指輪|パレット|忘れ物|荷物|貨物|ロープ/, txt: /\b(sepatu|sepatu bot|sarung tangan|payung|kunci|kacamata|tas|dompet|kotak|handuk|kantong|plastik|cincin|palet|barang tertinggal|muatan|kargo|tali tambang)\b/ },

  // 6. Kuitansi, kasir, toko & transaksi (sebelum food_meal & school_book agar お会計 & 領収書 tepat sasaran)
  { id: 'money_shop', jp: /お会計|領収書|レシート|勘定|払|値段|料金|割引|現金|カード|店員|店|スーパー|コンビニ|開店|品切れ|円|お金|賃金|税金|貯金|給料|銀行|安|高い|買|売|お土産|土産/, txt: /\b(yen|uang|harga|biaya|bayar|pembayaran|kasir|beli|membeli|jual|menjual|toko|warung|konbini|minimarket|supermarket|murah|mahal|kuitansi|struk|diskon|tunai|kartu|ekonomi|gaji|belanja|oleh-oleh|habis)\b/ },

  // 7. Wisata, bandara & hotel (sebelum cuaca & rumah agar 空港 & 客室 tepat)
  { id: 'plane_travel', jp: /飛行|空港|旅行|観光|切符|券|パスポート|ホテル|旅館|宿泊|チェック|予約|案内|客室|フロント|ロビー|連泊|満室|大浴場|駐機場|搭乗|プッシュバック|牽引車|悪天候/, txt: /\b(pesawat|bandara|penerbangan|bagasi|paspor|tiket|wisata|perjalanan|liburan|hotel|penginapan|kamar tamu|resepsionis|check-in|check-out|reservasi|apron)\b/ },

  // 8. Kereta, stasiun & bus (termasuk 鉄道, パンタグラフ sebelum roti パン!)
  { id: 'train_bus', jp: /鉄道|電車|新幹線|パンタグラフ|駅|バス|ホーム|線路|枕木|ポイント|車両|車輪|踏切|改札|保線|車掌|運転士|脱線|終電|始発|見張り|点字ブロック/, txt: /\b(kereta|kereta listrik|perkeretaapian|stasiun|bus|peron|rel|gerbong|masinis|kondektur|perlintasan|pantograf)\b/ },

  // 9. Kopi, teh, susu & makanan olahan (kecualikan パンタグラフ, 冷却水/radiator, 持ち帰り)
  { id: 'coffee_tea', jp: /茶|珈琲|コーヒー|紅茶|ジュース|牛乳|ミルク|搾乳|ビール|酒|コップ|お冷や|水飲み/, txt: /\b(kopi|teh|susu|susu sapi|jus|bir|minuman beralkohol|sake|kafe|cangkir|air putih dingin)\b/ },
  { id: 'food_meal', jp: /飲食料品|食|(?<!パンタ)グラフ|パン(?!タ)|ラーメン|ケーキ|飴|菓子|アイスクリーム|弁当|料理|ごはん|昼ご|朝ご|夕ご|砂糖|塩|醤油|冷蔵|冷凍|加熱|(?<!冷却水)冷却(?!水)|解凍|原材料|盛り付け|配膳|下ごしらえ|包丁|まな板|お盆|取り皿|定食|おかわり|厨房|味付|美味|おいし|辛|甘|アレルギー|先入れ先出し/, txt: /\b(makan|sarapan|makan siang|makan malam|nasi|roti|ramen|kue|permen|camilan|bento|bekal|masak|masakan|memasak|dapur|restoran|kantin|resep|rasa|manis|pedas|asin|enak|lezat|gula|garam|bumbu|kulkas|penyimpanan dingin|pembekuan|pendinginan|pemanasan|pencairan|bahan baku|pengemasan|pengolahan makanan|alergi|lapar|fifo|nampan|piring)\b/ },
  { id: 'water_drink', jp: /飲み|飲む|水揚げ|水泳|泳|温泉|水密|含水|氷|(^|[\s・])水($|[\s・])/, txt: /\b(minum|minuman|air putih|air minum|air panas|es batu|berenang|kehausan|kedap air|kadar air|es \(pendingin|air(?!\s*radiator))\b/ },

  // 10. Mobil, motor, alat angkut & jalan (sebelum cuaca air/angin dan arah)
  { id: 'car_bike', jp: /自動車|整備工場|車検|タイヤ|ブレーキ|エンジン|オイル|バッテリー|冷却水|空気圧|ジャッキ|リジッドラック|リフト|トルクレンチ|スパークプラグ|ワイパー|トラック|運転|運送|配達|積み込み|荷降ろし|不在票|輪止め|車間距離|制限速度|免許|道路|信号|交通|横断歩道|高速道路|渋滞|迂回|自転車|バイク|タクシー|(?<!電|汽)車(?!いす|輪)/, txt: /\b(mobil|sepeda|motor|taksi|mengemudi|sopir|jalan|ujung jalan|lalu lintas|lampu lalu lintas|sinyal|truk|pengiriman|pengangkutan|sim|rem|kampas rem|ban|aki|oli|radiator|coolant|bengkel|servis|parkir|dongkrak|zebra cross)\b/ },

  // 11. Cuaca & musim
  { id: 'weather_sky', jp: /天気|雨|雪|風|雲|晴|曇|星|雷|冬|寒い|暑い|冷たい|台風|(^|[\s・])空($|[\s・])/, txt: /\b(cuaca|hujan|salju|angin(?!.*sekat)|awan|cerah|mendung|langit|bintang|petir|topan|musim dingin|sejuk|hangat(?!.*handuk)|dingin)\b/ },

  // 12. Tidur, mimpi, istirahat, tempat tidur
  { id: 'sleep_rest', jp: /寝|昼寝|眠い|夢|ベッド|布団|シーツ|枕|休み|休憩|居眠り/, txt: /\b(tidur|tidur siang|mengantuk|mimpi|tempat tidur|kasur|sprei|bantal|selimut|istirahat|beristirahat|libur)\b/ },

  // 13. Pertanian, tanaman, hutan & kayu (sebelum body_part & animal agar 節 mata kayu dan 下刈り masuk tepat)
  { id: 'fruit_veg', jp: /農業|耕種|畑|田んぼ|苗|種|肥料|農薬|収穫|草|剪定|水やり|野菜|果物|りんご|トマト|米|みかん|バナナ|森林|林業|植林|間伐|枝打|下刈|トラクター|草刈/, txt: /\b(sayur|sayuran|buah-buahan|apel|tomat|jeruk|pisang|mangga|beras|pertanian|ladang|sawah|kebun|bibit|benih|pupuk|pestisida|panen|tanaman|padi|menyiram tanaman|kehutanan|penanaman|pemangkasan|semak|traktor)\b/ },
  { id: 'nature_mountain', jp: /山|川|森|林|木|木材|製材|合板|集成材|節|割れ|木くず|おがくず|花|桜|丸太|切り株|受け口|集材|造林|斜面|スギ|ヒノキ|落石|自然|土地|(^|[\s・])(土|池)($|[\s・])/, txt: /\b(gunung|sungai|hutan|pohon|kayu|mata kayu|plywood|bunga|sakura|kembang api|rumput|tanah|batu|alam|lereng|ranting|daun|kolam|danau|jepang)\b/ },

  // 14. Anggota tubuh (setelah keselamatan/tanaman/alat)
  { id: 'body_part', jp: /頭|顔|お腹|腹|髪|前髪|手首|手指|足首|足元|(^|[\s・])(目|耳|口|手|足|体|指|歯|背)($|[\s・])/, txt: /\b(wajah|mata(?!hari|\s+kayu)|telinga(?!\s+anti)|mulut|tangan(?!\s)|kaki(?!\s*(?:lima|gunung))|tubuh|badan|perut|rambut|jari|gigi|punggung|tinggi badan)\b|\bkepala(?!\s+(?:tim|bagian|sekolah|toko|divisi|stasiun|desa|kantor))\b/ },

  // 15. Kapal, laut, pelabuhan
  { id: 'ship_sea', jp: /造船|船体|船|海|港|波|網(?!.*連絡)|ドック|プロペラ|舵|水密|養殖|出港|甲板|ウインチ/, txt: /\b(kapal|perkapalan|nelayan|laut|pantai|pelabuhan|ombak|jaring|akuakultur|budidaya|dermaga|pelayaran|baling-baling|kemudi)\b/ },

  // 16. Ikan, telur, kerang & daging olahan
  { id: 'meat_fish', jp: /魚|肉|牛肉|豚肉|鶏肉|卵|たまご|刺身|寿司|漁|鮮度|いけす|貝|仕掛け/, txt: /\b(ikan|daging|telur|sushi|sashimi|perikanan|kerang|tiram|pancing)\b/ },

  // 17. Hewan hidup & ternak
  { id: 'animal_pet', jp: /犬|猫|鳥|馬|牛|豚|鶏|羊|虫|害虫|スズメバチ|動物|家畜|畜産|飼料|えさ/, txt: /\b(anjing|kucing|burung|kuda|sapi|babi|ayam|domba|serangga|hama|tawon|hewan|ternak|peternakan|pakan)\b/ },

  // 18. Sekolah, buku, gambar teknis & SOP
  { id: 'school_book', jp: /学校|勉強|先生|学生|大学|漢字|字|読書|図書館|本棚|絵本|鉛筆|ペン|筆記|英語|日本語|試験|問題|宿題|練習|教|学|図面|手順書|書|読|意味|(^|[\s・])本($|[\s・])/, txt: /\b(sekolah|belajar|guru|dosen|pelajar|mahasiswa|universitas|buku|kamus|majalah|prangko|pensil|pena|pulpen|huruf|kanji|hiragana|katakana|membaca|cara membaca|menulis|ujian|tes|soal|latihan|pelajaran|tugas|pr|kelas|perpustakaan|mengajar|arti|gambar teknis|blueprint|sop|teknik informatika|bahasa jepang|bahasa inggris)\b/ },

  // 19. Mesin, listrik, pengukuran, kualitas & teknologi industri
  { id: 'factory_tech', jp: /パソコン|携帯|スマホ|電話|テレビ|電池|機械|電気|架線|節電|製造|組立|加工|旋盤|プレス|塗装|配管|配線|機関|部品|基板|製品|検品|良品|不良品|金属探知|金型|出荷検査|選別|計量|バランス|ノギス|マイクロメータ|水平器|メジャー|公差|寸法|厚み|幅|反り|積層|結束|資材|コンクリート|鉄筋|型枠|研磨|錆|歪み|バリ取り|ガス切断|はんだ付け|静電気|高電圧|有機溶剤|酸素欠乏|湿度|温度管理|技術|帯鋸|かんな|刈払機|ヘッドライト|ドラレコ/, txt: /\b(komputer|laptop|ponsel|hp|telepon|tv|televisi|mesin|listrik|lampu|baterai|kabel|produksi|manufaktur|perakitan|pemrosesan|machining|perpipaan|suku cadang|komponen|cacat|detektor logam|pemeriksaan produk|penyortiran|penimbangan|keseimbangan|jangka sorong|mikrometer|waterpas|meteran|toleransi|dimensi|ketebalan|lebar|lengkungan|laminasi|beton|besi tulangan|bekisting|material|karat|gerinda|distorsi|solder|tegangan tinggi|suhu|kelembapan|ventilasi|oksigen|statis|printer|teknologi|keterampilan|aplikasi|internet|email)\b/ },

  // 20. Musik, film, foto, lukisan & warna
  { id: 'music_art', jp: /音楽|歌|弾く|ピアノ|ギター|ラジオ|映画|写真|絵|色|赤|青|白|黒|緑|黄色|趣味/, txt: /\b(musik|lagu|bernyanyi|piano|gitar|radio|film|bioskop|foto|kamera|lukis|lukisan|warna|merah|biru|putih|hitam|hijau|kuning|hobi)\b/ },

  // 21. Orang, nama & keluarga
  { id: 'person_social', jp: /私|あなた|彼|彼女|人|男|女|子|友|家族|父|母|兄|姉|弟|妹|名前|名|利用者|駅員|主任|一緒|生まれる|あげる|くれる|接客/, txt: /\b(saya|aku|kamu|anda|dia|orang|pria|wanita|laki-laki|perempuan|anak|bayi|teman|sahabat|keluarga|ayah|ibu|kakak|adik|suami|istri|nama|kepala tim|petugas|tamu|pekerja|bersama|dilahirkan|terkenal)\b/ },

  // 22. Waktu & jadwal
  { id: 'time_clock', jp: /時|分|半|朝|昼|夜|晩|今日|明日|あさって|昨日|毎日|毎週|毎月|毎年|週|月|年|曜日|春|夏|秋|今|早|遅|夜勤|交代制|期限|いつも|定時|遅延/, txt: /\b(jam|pukul|menit|waktu|hari|hari ini|pagi|siang|sore|malam|besok|lusa|kemarin|selalu|kapan|minggu|bulan|tahun|senin|selasa|rabu|kamis|jumat|sabtu|jadwal|kalender|cepat|terlambat|shift|kadaluarsa|batas waktu|durasi|musim)\b/ },

  // 23. Rumah, ruangan, kota & tempat
  { id: 'home_building', jp: /家|部屋|アパート|マンション|エレベーター|廊下|台所|窓|ドア|玄関|入口|出口|庭|机|いす|椅子|事務室|会社|郵便|東京|京都|大阪|国|町|村|工場|倉庫|ゴミ|床|壁|ガラス|鏡|開口部/, txt: /\b(rumah|apartemen|kamar|dapur|jendela|pintu|pintu masuk|pintu keluar|taman|meja|kursi|kantor|perusahaan|pabrik|gudang|kantor pos|negara|kota|desa|tokyo|kyoto|osaka|gedung|lift|lantai|dinding|cermin|kaca|sampah|sofa)\b/ },

  // 24. Komunikasi lanjutan
  { id: 'speech_comm', jp: /話|言|聞|質問|答|返事|説明|確認|報告|連絡|相談|言葉|声|申し送り|朝礼|合図/, txt: /\b(bicara|berbicara|kata|dengar|mendengar|tanya|bertanya|pertanyaan|jawab|penjelasan|konfirmasi|lapor|laporkan|kabar|kontak|hubungi|diskusi|suara|panggil|cerita|serah terima|briefing|isyarat)\b/ },

  // 25. Perasaan & sifat
  { id: 'feeling_heart', jp: /好|嫌|苦手|楽|嬉|喜|悲|怒|心配|安心|元気|怖|大変|親切|丁寧|大切|美しい|愛|恋|静か/, txt: /\b(suka|kurang suka|benci|senang|menyenangkan|menikmati|gembira|sedih|marah|khawatir|lega|tenang|semangat|takut|berat|ramah|penting|berharga|indah|cantik|bahagia|malu|bosan|kaget|cinta)\b/ },

  // 26. Arah & gerakan
  { id: 'direction_move', jp: /行|来|帰|走|歩|立|座|入|出|開|閉|作|使|待|持|送|届|起|働|遊|散歩|手伝|降ります|降り|右|左|上|下|東|西|南|北|どちら|どこ|出荷|搭載|取り降ろし|滑走路|後片付け/, txt: /\b(pergi|datang|pulang|lari|berlari|jalan kaki|berjalan|jalan santai|berdiri|duduk|masuk|keluar|buka|tutup|buat|membuat|pakai|menggunakan|tunggu|menunggu|bawa|dibawa|kirim|bangun|kerja|bekerja|bermain|membantu|turun kendaraan|arah|kanan|kiri|atas|bawah|timur|barat|selatan|utara|di mana|landasan)\b/ },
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
