// Materi Latihan Wawancara Kerja SSW (面接 / Mensetsu) & Generator Jikoshoukai

export function buildJikoshoukai({ name, city, age, sector, exp }) {
  const cleanName = (name || 'リズキ').trim();
  const cleanCity = (city || 'インドネシアのバンドン').trim();
  const cleanAge = Number(age) || 23;
  const cleanExp = (exp || 'インドネシアで二年ほど働いた').trim();
  const secJp = sector?.jp || '農業';
  const secName = sector?.name || 'Pertanian';

  return {
    jp: `はじめまして。私の名前は${cleanName}と申します。年齢は${cleanAge}歳です。${cleanCity}から参りました。これまで${cleanExp}経験があります。今回、特定技能の「${secJp}」の分野で働きたくて応募いたしました。日本のルールと安全をしっかり守って、毎日真面目に一生懸命頑張ります。どうぞよろしくお願いいたします。`,
    reading: `はじめまして。わたしのなまえは ${cleanName} ともうします。ねんれいは ${cleanAge}さいです。${cleanCity} からまいりました。これまで ${cleanExp} けいけんがあります。こんかい、とくていぎのうの「${secJp}」のぶんやではたらきたくておうぼいたしました。にほんのるーるとあんぜんをしっかりまもって、まいにちまじめにいっしょうけんめいがんばります。どうぞよろしくおねがいいたします。`,
    meaning: `Perkenalkan. Nama saya ${cleanName}. Usia saya ${cleanAge} tahun. Saya berasal dari ${cleanCity}. Selama ini saya memiliki pengalaman ${cleanExp}. Kali ini saya melamar karena ingin bekerja di bidang SSW "${secName}". Saya akan mematuhi aturan dan keselamatan kerja Jepang dengan baik, serta bekerja sungguh-sungguh dan penuh semangat setiap hari. Mohon kerja samanya.`,
  };
}

export const INTERVIEW_QUESTIONS = [
  {
    id: 'q1',
    tag: 'Wajib #1',
    qJp: 'どうして日本で働きたいですか。',
    qReading: 'どうして にほんで はたらきたいですか。',
    qId: 'Mengapa Anda ingin bekerja di Jepang?',
    tip: 'Jangan hanya menjawab "karena gajinya besar". Tekankan ingin belajar teknologi/disiplin kerja Jepang, mendukung keluarga, dan membawa pengalaman baik.',
    aJp: '日本の高い技術と正しい仕事のルールを学びながら、自分のスキルを伸ばしたいからです。また、家族を支えるために貯金もしたいです。',
    aReading: 'にほんのたかいぎじゅつとただししごとのるーるをまなびながら、じぶんのすきるをのばしたいからです。また、かぞくをささえるためにちょきんもしたいです。',
    aId: 'Karena saya ingin belajar teknologi maju dan aturan kerja Jepang yang baik sambil mengembangkan keterampilan diri, serta menabung untuk membantu keluarga.',
  },
  {
    id: 'q2',
    tag: 'Wajib #2',
    qJp: 'なぜこの仕事（特定技能の分野）を選びましたか。',
    qReading: 'なぜ このしごと（とくていぎのうのぶんや）を えらびましたか。',
    qId: 'Mengapa Anda memilih bidang pekerjaan SSW ini?',
    tip: 'Hubungkan minat Anda dengan ketelitian, kerja fisik yang kuat, atau pengalaman belajar materi bidang tersebut.',
    aJp: 'この分野の仕事に興味があり、特定技能の試験に向けて毎日勉強してきました。体を使う仕事も好きで、長く続けられると思います。',
    aReading: 'このぶんやのしごとにきょうみがあり、とくていぎのうのしけんにむけてまいにちべんきょうしてきました。からだをつかうしごともすきで、ながくつづけられるとおもいます。',
    aId: 'Saya tertarik dengan bidang pekerjaan ini dan sudah belajar setiap hari untuk ujian SSW. Saya menyukai pekerjaan yang aktif dan yakin bisa bertahan lama.',
  },
  {
    id: 'q3',
    tag: 'Wajib #3',
    qJp: 'あなたの長所と短所は何ですか。',
    qReading: 'あなたの ちょうしょと たんしょは なんですか。',
    qId: 'Apa kelebihan dan kekurangan Anda?',
    tip: 'Untuk kekurangan (短所), pilih sifat yang tidak fatal bagi kerja (misal: sedikit gugup/terlalu berhati-hati) lalu akhiri dengan cara Anda memperbaikinya!',
    aJp: '長所は時間を守ることと、誰とでも協力できることです。短所は少し緊張しやすいところですが、メモを取って落ち着いて確認するようにしています。',
    aReading: 'ちょうしょは じかんをまもることと、だれとでもきょうりょくできることです。たんしょは すこしきんちょうしやすいところですが、めもをとっておちついてかくにんするようにしています。',
    aId: 'Kelebihan saya adalah selalu tepat waktu dan bisa bekerja sama dengan siapa saja. Kekurangan saya mudah gugup, namun saya mengatasinya dengan mencatat dan mengecek ulang dengan tenang.',
  },
  {
    id: 'q4',
    tag: 'Ketahanan Fisik',
    qJp: '立ち仕事や重い物を運ぶ作業、夜勤や残業は大丈夫ですか。',
    qReading: 'たちしごとや おもいものを はこぶさぎょう、やきんや ざんぎょうは だいじょうぶですか。',
    qId: 'Apakah sanggup kerja berdiri lama, mengangkat beban berat, shift malam, atau lembur?',
    tip: 'Jawab tegas dan jujur sesuai kondisi fisik. Perusahaan Jepang sangat menghargai kesiapan stamina dan kebiasaan berolahraga.',
    aJp: 'はい、大丈夫です。体力には自信がありますし、毎日運動して健康管理に気をつけています。会社のお役に立てるように頑張ります。',
    aReading: 'はい、だいじょうぶです。たいりょくにはじしんがありますし、まいにちうんどうしてけんこうかんりにきをつけています。かいしゃのおやくにたてるようにがんばります。',
    aId: 'Ya, sanggup. Saya percaya dengan stamina fisik saya dan berolahraga rutin menjaga kesehatan. Saya siap berkontribusi untuk perusahaan.',
  },
  {
    id: 'q5',
    tag: 'Adaptasi Iklim',
    qJp: '日本は冬がとても寒いですし、夏は暑いです。大丈夫ですか。',
    qReading: 'にほんは ふゆが とてもさむいですし、なつは あついです。だいじょうぶですか。',
    qId: 'Musim dingin di Jepang sangat dingin dan musim panasnya terik. Apakah Anda sanggup?',
    tip: 'Tunjukkan Anda sudah paham cara menghadapinya (pakaian berlapis, minum air cegah heatstroke, tidur cukup).',
    aJp: 'はい、大丈夫です。寒い時は暖かい服を重ねて着ますし、暑い時は水分と塩分をしっかり取って体調管理をします。',
    aReading: 'はい、だいじょうぶです。さむいときはあたたかいふくをかさねてきますし、あついときはすいぶんとえんぶんをしっかり とってたいちょうかんりをします。',
    aId: 'Ya, tidak masalah. Saat dingin saya memakai pakaian berlapis yang hangat, dan saat panas saya rutin minum air dan elektrolit untuk menjaga kondisi.',
  },
  {
    id: 'q6',
    tag: 'Komunikasi Kerja',
    qJp: '仕事中に日本語が分からなかったら、どうしますか。',
    qReading: 'しごとちゅうに にほんごが わからなかったら、どうしますか。',
    qId: 'Jika saat bekerja ada instruksi bahasa Jepang yang tidak dimengerti, apa yang Anda lakukan?',
    tip: 'Jawaban emas HR Jepang: JANGAN pura-pura paham! Minta ulang pelan, catat, dan pastikan kembali.',
    aJp: 'そのままにせず、「もう一度ゆっくりお願いします」と聞いて、必ずメモを取って確認します。また、毎日日本語の勉強も続けます。',
    aReading: 'そのままにせず、「もういちどゆっくりおねがいします」ときいて、かならずめもをとってかくにんします。また、まいにちにほんごのべんきょうもつづけます。',
    aId: 'Saya tidak akan membiarkannya, melainkan bertanya "tolong ulangi pelan", mencatatnya, dan memastikan ulang. Saya juga terus belajar bahasa Jepang setiap hari.',
  },
  {
    id: 'q7',
    tag: 'Aturan & Budaya',
    qJp: '日本のルールや生活習慣（ゴミ分別など）を守れますか。',
    qReading: 'にほんの るーるや せいかつしゅうかん（ごみぶんべつなど）を まもれますか。',
    qId: 'Bisakah Anda menaati aturan perusahaan dan kebiasaan hidup Jepang (seperti pemilahan sampah)?',
    tip: 'Tunjukkan bahwa Anda menghormati budaya lokal dan siap belajar peraturan daerah tempat tinggal (市役所/asrama).',
    aJp: 'はい、必ず守ります。日本へ行く前に、ゴミの出し方や交通ルール、職場のマナーについてよく調べました。',
    aReading: 'はい、かならずまもりま す。にほんへいくまえに、ごみのだしかたやこうつうるーる、しょくばのまなーについてよくしらべました。',
    aId: 'Ya, pasti saya patuhi. Sebelum berangkat ke Jepang, saya sudah mempelajari cara memilah sampah, aturan lalu lintas, dan etika kerja.',
  },
  {
    id: 'q8',
    tag: 'Rencana Gaji',
    qJp: '日本でもらったお給料は何に使いたいですか。',
    qReading: 'にほんで もらった おきゅうりょうは なにに つかいたいですか。',
    qId: 'Untuk apa gaji yang Anda terima di Jepang akan digunakan?',
    tip: 'Pewawancara senang mendengar rencana finansial yang sehat (kirim keluarga + tabungan masa depan/usaha), bukan boros.',
    aJp: '生活費を引いて、半分くらいはインドネシアの両親に仕送りして、残りは将来の夢のために貯金したいです。',
    aReading: 'せいかつひをひいて、はんぶんくらいはいんどねしあのりょうしんにしおくりして、のこりはしょうらいのゆめのためにちょきんしたいです。',
    aId: 'Setelah dikurangi biaya hidup, sekitar separuhnya dikirim ke orang tua di Indonesia dan sisanya ditabung untuk masa depan saya.',
  },
  {
    id: 'q9',
    tag: 'Komitmen 5 Tahun',
    qJp: '何年間くらい日本で働きたいですか。将来の目標は何ですか。',
    qReading: 'なんねんかんくらい にほんで はたらきたいですか。しょうらいの もくひょうは なんですか。',
    qId: 'Berapa tahun Anda ingin bekerja di Jepang dan apa target masa depan Anda?',
    tip: 'Visa SSW 1 berlaku hingga total 5 tahun. Menjawab ingin bekerja penuh 5 tahun dan meningkatkan bahasa hingga N3/N2 memberi nilai plus.',
    aJp: 'できれば５年間ずっと頑張って働きたいです。仕事と日本語（N3）を上達させて、会社にとって必要な人材になりたいです。',
    aReading: 'できればごねんかんずっとがんばってはたらきたいです。しごととにほんご（えぬさん）をじょうたつさせて、かいしゃにとってひつようなじんざいになりたいです。',
    aId: 'Jika diizinkan, saya ingin bekerja penuh selama 5 tahun dengan sungguh-sungguh. Saya ingin meningkatkan kemampuan kerja dan bahasa Jepang (N3) agar bermanfaat bagi perusahaan.',
  },
  {
    id: 'q10',
    tag: 'Pertanyaan Balik',
    qJp: '最後に、何か質問はありますか。',
    qReading: 'さいごに、なにか しつもんは ありますか。',
    qId: 'Terakhir, apakah ada pertanyaan dari Anda untuk kami?',
    tip: 'Jangan menjawab "tidak ada sama sekali". Ajukan 1–2 pertanyaan antusias soal persiapan sebelum masuk kerja!',
    aJp: 'はい、ありがとうございます。入社するまでに、事前に勉強しておいた方がいい仕事の知識や専門用語はありますか。',
    aReading: 'はい、ありがとうございます。にゅうしゃするまでに、じぜんにべんきょうしておいたほうがいいしごとのちしきやせんもんようごはありますか。',
    aId: 'Ya, terima kasih. Sebelum mulai bergabung bekerja nanti, apakah ada pengetahuan kerja atau istilah khusus yang sebaiknya saya pelajari lebih dulu?',
  },
];
