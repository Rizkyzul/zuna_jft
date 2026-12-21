# zuna JFT

Aplikasi belajar mandiri **13 pekan (65 hari)** dari **HiraKata** hingga siap **JFT-Basic A2** dan **SSW (Tokutei Ginou)** bidang **Pertanian (ASAT)** & **Pengolahan Makanan (OTAFF)** — berbasis kurikulum **IRODORI** (The Japan Foundation).

## Fitur Utama
- **Kalender & Roadmap 13 Pekan (Hari 1–65):** Pemula (A1) → Dasar 1 (A2) → Dasar 2 (A2) → Ulasan & Simulasi Akhir.
- **Belajar Harian 3 Fase:**
  1. **Siang (13.00–15.00 WIB):** Ulang dari ingatan, 10 kosakata (TTS Jepang, Tutup Arti/JP/Kana, tanda Sulit), pola kalimat, dan Soal A–B.
  2. **Malam (19.00–21.00 WIB):** Tautan resmi PDF/Audio/Portal IRODORI, bacaan Soal C, tugas menulis & latihan ucap mikrofon (`ja-JP`) Soal D.
  3. **Kunci & Tes Singkat 5 Kata:** Kunci A–D, tautan Kunci IRODORI & Grammar Worksheets, serta kuis 5 kata dengan jadwal SRS.
- **Bank 480 Kosakata & SRS:** Daftar pencarian, Flashcard (+1 / +3 / +7 / +14 / +30 hari), dan Uji Ketik & Suara.
- **11 Tes Jumat & 2 Simulasi CBT (272 Soal):** Timer hitung mundur, penanda Tebakan (★), kode audio IRODORI (batas 2× putar), skor per bagian A–D, dan pembahasan lengkap.
- **Bekal Interaktif:** Katakana 4 Hari (+ Drill Acak 46 Kartu), Angka/Harga/Waktu, 13 Partikel & 4 Pola Simulasi, Konjugasi Kata Kerja (て/た/ない), serta Sumber Resmi Japan Foundation.
- **Evaluasi 13 Jumat & Backup JSON:** Grafik kekuatan A–D, tabel skor pengerjaan pertama (auto/manual), Export/Import JSON.
- **Kesiapan SSW Pertanian & Pengolahan Makanan (`/ssw`):** Checklist terintegrasi, 20 istilah Pertanian, 20 istilah Pengolahan Makanan/Higiene, latihan *Hou-Ren-So* & wawancara, serta tautan PDF resmi OTAFF & portal ASAT-NCA.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Pengujian & Build
```bash
npm test
npm run build
```

> Seluruh progres belajar disimpan lokal di browser (`localStorage`). Gunakan **Evaluasi → Export JSON** secara berkala untuk mencadangkan progres.
