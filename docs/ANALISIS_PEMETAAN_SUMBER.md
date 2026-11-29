# Analisis Pemetaan Empat Dokumen Sumber PythaPals

Versi 0.1 · 29 November 2026 · Laporan analisis saja (tidak ada perubahan kode)

## Sumber yang dipetakan

| Kode | Dokumen | File di `docs/sumber/` |
|---|---|---|
| **S1** | Kinard & Kozulin (2008), *Rigorous Mathematical Thinking* | `RIGOROUS MATHEMATICAL THINKING.pdf` (halaman yang dikutip = **halaman cetak**) |
| **S2** | Wawancara siswa S01 (6 Nov 2026) | `2225250126_Maila_Andira_Putri.pdf` |
| **S3** | Tabel soal & kisi-kisi Mathematical Literacy | `Soal_2225250126_Maila_Andira_Putri.pdf` |
| **S4** | Kuesioner Harian Cognitive Load (dokumen dosen) | `Kuesioner  Cognitive Load - Blanko.pdf` |

## Penanda

| Penanda | Artinya |
|---|---|
| 📄 **Sumber** | Tertulis di dokumen sumber (S1–S4) |
| 🔎 **Analisis** | Penafsiran atau temuan dari membandingkan sumber dengan aplikasi |
| 💡 **Usulan** | Saran pengembangan. **Tidak wajib** sebelum disetujui |

**Peran masing-masing sumber** (sesuai catatan di CLAUDE.md):
- S1 = landasan model pembelajaran
- S2 = data kebutuhan siswa
- S3 = instrumen pretest–posttest dan acuan materi
- S4 = instrumen pengukuran beban kognitif yang **kemungkinan** dipakai dalam uji coba (**belum dikonfirmasi wajib**)

---

## 1. Konsep RMT yang relevan untuk Tripel Pythagoras

⚠️ 📄 S1 **tidak membahas Teorema atau Tripel Pythagoras**, dan tidak membahas chatbot atau AI. Kolom "Relevansi" di tabel ini adalah 🔎 analisis.

| Konsep RMT (📄 S1) | Halaman | Relevansi untuk Tripel Pythagoras (🔎) |
|---|---|---|
| Kesulitan matematika sering berasal dari fungsi kognitif prasyarat (analisis, perencanaan, refleksi), bukan dari pengetahuan matematika | 1, 7 | Siswa bisa gagal bukan karena tidak hafal rumus, tetapi karena tidak mengurutkan, membandingkan, atau merumuskan masalah |
| Fungsi kognitif sebagai tindakan berpikir yang disadari, dengan tiga komponen (konseptual, aksi, motivasional) dan tiga level | 9, 33, 84–88 | Fungsi utama: *comparing* (mencari sisi terbesar), *encoding-decoding* (² dan √), *defining the problem*, *providing logical evidence* |
| Alat psikologis khusus matematika: simbol, pengorganisasi grafis (tabel, garis bilangan, bidang koordinat), rumus/persamaan, bahasa matematika | 28–32, 108–109 | a² + b² = c², simbol ² dan √, tabel pemeriksaan, gambar segitiga berlabel |
| Simbol sering dianggap siswa membawa "esensi" objek, misalnya variabel harus X | 29 | Siswa mungkin tidak mengenali d² = p² + l² sebagai rumus yang sama dengan a² + b² = c² |
| Kriteria MLE: *intentionality*, *transcendence*, *meaning*, ditambah *feeling of competence* | 77–81 | Dasar perilaku Lumi saat memberi bantuan |
| Inti *Learning Activity*: analisis tugas, perencanaan, refleksi; ditambah orientasi dan penilaian diri | 8, 25, 65–66 | Kerangka Diketahui → Ditanya → Model → Hitung → Simpulkan |
| Tiga fase proses RMT: kognitif → isi sebagai proses → latihan konstruksi konsep | 122–124 | Urutan: pemanasan → materi → latihan |
| Bahasa matematika diungkapkan secara lisan dan tertulis | 32, 116–118 | Sejalan dengan rubrik S3 yang menilai langkah tertulis |
| Asesmen dinamis: format *sandwich* (pretest → intervensi → posttest; posttest boleh berupa ulangan pretest atau versi alternatif) dan format *cake* (bantuan bertingkat per soal) | 60–61 | Dasar desain tes dan tangga bantuan |
| Rigor: keinginan yang kuat untuk memahami; diawali "perjuangan"; menekankan usaha, bukan bakat | 4, 33, 43–44 | Lumi tidak langsung memberi jawaban |

---

## 2. Kebutuhan dan kesulitan siswa (S2)

📄 Isi kolom kedua adalah **parafrase anonim** jawaban siswa (bukan kutipan kata per kata). Kodenya mengikuti dokumen wawancara. Kolom "Jenis" adalah 🔎 analisis.

| Kode | Temuan siswa, parafrase anonim (📄) | Jenis |
|---|---|---|
| K01/K03 | Siswa hanya ingat samar bahwa materi ini tentang tiga bilangan yang dihitung dengan rumus Pythagoras, dan mengaku sudah agak lupa. | Pengetahuan awal lemah |
| IL01 | Siswa bingung saat harus menentukan bilangannya, terutama jika angka yang diberikan berbeda-beda. Siswa juga merasa belum terlalu paham. | Kesulitan prosedur memeriksa tripel |
| IL03 | Siswa mengaku masih sering keliru dalam perkalian dan saat mengkuadratkan bilangan. | Prasyarat kuadrat |
| EL03/EL04 | Siswa kadang paham, tetapi menjadi bingung dan tertinggal jika penjelasannya terlalu cepat. | Tempo penyajian |
| EL01/EL05 | Pada soal cerita, siswa bingung harus melakukan apa dan memakai rumus yang mana. | Merumuskan soal cerita |
| GL01 | Siswa terbantu oleh contoh soal yang dijelaskan perlahan. | Butuh contoh bertahap |
| GL03 | Jika jawabannya salah, siswa melihat pekerjaan teman atau bertanya ke guru karena tidak tahu letak kesalahannya. | Tidak tahu letak kesalahan |
| DS01 | Siswa menginginkan penjelasan yang mudah dimengerti, disertai contoh soal yang cara pengerjaannya dijelaskan satu per satu. | Bahasa sederhana, langkah demi langkah |
| DS01/GL03 | Siswa ingin bisa berlatih sendiri, dan ingin tahu alasan jawabannya salah. | Latihan mandiri dengan umpan balik |
| DS01/EL02 | Menurut siswa, satu ilustrasi sudah membantu membayangkan, asalkan tidak terlalu banyak dan jelas. | Ilustrasi secukupnya |
| DS03/EL02 | Siswa ingin tulisannya tidak terlalu banyak dan soalnya tidak langsung dimulai dari yang sulit. | Teks ringkas, kesulitan bertahap |

🔎 **Keterbatasan:** data ini dari **satu siswa**. Catatan pewawancara pada IL01 juga menyebut bahwa jawaban tersebut "masih perlu diperdalam melalui wawancara lanjutan".

---

## 3. Kemampuan yang diukur soal Mathematical Literacy (S3)

📄 Empat soal. Skor maksimum tiap soal 6, total 24.

| Soal | Indikator (📄) | Kunci (📄) | Fungsi kognitif RMT yang dituntut (🔎) | Prasyarat hitung (🔎) |
|---|---|---|---|---|
| 1. Rangka penyangga | Mathematical Reasoning: membandingkan alternatif, memberi alasan, memutuskan | Rangka A (6, 8, 10) | *comparing*, *providing logical evidence* | 6², 8², 10², 11² |
| 2. Diagonal lapangan | Formulating: informasi relevan, besaran, model matematika | 15 m (d² = p² + l²) | *defining the problem*, *encoding-decoding* | 12², 9², √225 |
| 3. Kayu penyangga atap | Employing: konsep, operasi, prosedur | 26 dm; termasuk tripel | *encoding-decoding* (² dan √), *being precise* | 10², 24², √676 |
| 4. Memeriksa kesalahan | Interpreting: menafsirkan, menilai kewajaran, memutuskan | Tidak benar; seharusnya 25 | *inferential-hypothetical*, *providing logical evidence* | 7², 24², 26², √625 |

🔎 Pola dari rubrik S3:
- **Tahap 1 di setiap soal adalah "mengidentifikasi informasi yang diketahui"**, yaitu orientasi pada data (bandingkan 📄 S1 hlm. 1, 25).
- **Langkah tertulis ikut dinilai**, tidak hanya jawaban akhir.

---

## 4. Hubungan fitur PythaPals dengan kebutuhan siswa dan prinsip RMT (🔎)

| Fitur yang ada | Kebutuhan S2 | Prinsip S1 | Kemampuan S3 |
|---|---|---|---|
| Pemanasan kuadrat | IL03 | *Encoding-decoding* simbol ² (hlm. 29) | Prasyarat semua soal |
| Materi bertahap, ±50 kata per kartu | DS03, DS01 | Fase I–III (hlm. 122–123) | Semua |
| Contoh soal dibuka langkah demi langkah | EL03/EL04, GL01 | Mediasi bertahap | Semua |
| Lab Tripel | IL01 | *Comparing*, pengorganisasi grafis | Soal 1, 4 |
| Kerangka 5 langkah soal cerita | EL01/EL05 | Orientasi, *defining the problem* (hlm. 25, 87) | Soal 2 (dan Tahap 1 semua soal) |
| Diagnosis kesalahan | GL03, DS01/GL03 | Fungsi kognitif yang lemah (hlm. 81–82) | Soal 3, 4 |
| Level latihan mudah → sulit | DS03 | Tantangan bertingkat (hlm. 41) | — |
| Pretest dan posttest dengan rubrik penilaian diri | — | Format *sandwich* (hlm. 60); penilaian diri (hlm. 66) | Semua (instrumen asli) |
| Lumi (ekspresi saja) | DS01/GL03 | *Feeling of competence* (hlm. 81) | — |

---

## 5. Pengukuran beban kognitif dengan kuesioner dosen (S4)

### 5.1 Isi instrumen (📄 S4)

- **Bentuk:** penilaian subjektif usaha mental, diisi **setiap akhir pertemuan**. Skala 1–9 (skala Paas).
- **Butir:**
  - *Extraneous* (cara penyajian): butir 1–3
  - *Intrinsic* (kesulitan materi): butir 4–6
  - *Germane* (membangun pemahaman): butir 7–10
- **Skor tiap komponen** = rata-rata butirnya.
- **Cara membaca skor:** *extraneous* diharapkan rendah, *germane* diharapkan tinggi, *intrinsic* menggambarkan tingkat kesulitan materi.
- Disediakan lembar untuk **pertemuan 1 dan 2** serta format rekap harian.
- Pengelompokan median merujuk ke **"bagian E instrumen sebelumnya"**. Bagian itu **tidak ada** di file S4.

### 5.2 Kemungkinan penggunaan (💡 usulan, menunggu dosen)

| Pilihan | Keterangan |
|---|---|
| Kertas di akhir sesi PythaPals | Instrumen dipakai persis seperti aslinya, tanpa perlu mengubah kode |
| Membandingkan pertemuan | Misalnya pertemuan 1 dan 2 dengan kondisi berbeda. **Rancangan ini keputusan dosen.** |

🔎 Hal yang perlu diperhatikan:
- Butir 1 dan 3 menyebut "guru", "papan tulis", dan "lembar kerja". Pada sesi belajar mandiri dengan aplikasi, siswa mungkin bingung menafsirkannya. Mengubah kata-katanya = **mengubah instrumen**, jadi perlu izin dosen.
- 🔎 Dugaan yang **bisa diuji** (bukan klaim): fitur seperti teks ringkas dan tempo yang diatur siswa diharapkan menurunkan skor butir 1–3. Fitur refleksi dan contoh bertahap diharapkan menaikkan skor butir 7–10.

---

## 6. Status fitur

### ✅ Sudah tersedia dan sejalan dengan sumber

Pemanasan kuadrat · materi bertahap · contoh langkah demi langkah · kerangka soal cerita · level latihan bertingkat · pretest dan posttest dengan instrumen asli · rubrik penilaian diri · Lab Tripel · warna a/b/c yang konsisten · ilustrasi tunggal per konsep.

### 🛠️ Perlu diperbaiki (🔎 temuan dari pemetaan)

| # | Temuan | Dasar | Tingkat dasar |
|---|---|---|---|
| P1 | **Kebocoran tes:** Latihan 3.2 memakai tripel **7, 24, 25**, yang merupakan jawaban Soal 4 instrumen. Latihan 3.3 juga menghitung **√625 = 25**, yang muncul di kunci Soal 4. Ini kesalahan penyusunan soal latihan sebelumnya. | S3 vs `soalLatihan.js` | **Kuat** (melanggar aturan di CLAUDE.md) |
| P2 | **Istilah "sisi penyiku"** dipakai Soal 3, tetapi materi hanya memakai "sisi siku-siku" | S3; bahasa matematika (S1 hlm. 29, 116–118) | Kuat |
| P3 | **Pemanasan hanya sampai 13²**, padahal instrumen membutuhkan 24², 26², √625, dan √676. Materi menampilkan akar bilangan besar (√1681, √1369) tanpa strategi mencarinya. | S2 IL03 + S3 | Kuat |
| P4 | **Petunjuk masih satu tingkat.** Belum ada bantuan bertahap. | S2 GL03; S1 hlm. 60, 77–81 | Kuat |
| P5 | **Diagnosis kesalahan hanya untuk soal angka.** Belum ada untuk pilihan ganda dan soal cerita. | S2 DS01/GL03 | Sedang |
| P6 | **Langkah tertulis di Latihan Level 3 tidak diperiksa sama sekali.** Padahal rubrik S3 menilai langkah. | S3; S1 hlm. 32, 167 | Sedang |
| P7 | **Lab Tripel belum memakai tabel pemeriksaan** dan belum ada pertanyaan refleksi | S1 hlm. 98, 65–66 | Sedang |

### ⏳ Belum tersedia (💡 usulan, tidak wajib)

| # | Fitur | Dasar | Catatan |
|---|---|---|---|
| B1 | Tangga bantuan Lumi berbasis aturan | S1 hlm. 60, 77–81; S2 GL03 | Inti pengembangan Lumi |
| B2 | Pencatatan jumlah bantuan per soal di Hasil Belajar | S1 hlm. 60, 194–195 | Bergantung pada B1 |
| B3 | Kuesioner beban kognitif di aplikasi | S4 | **Tunggu dosen.** Versi kertas tidak memerlukan fitur. |
| B4 | "Tanya Lumi" berbasis AI | — | **Dasar paling lemah**: S1 tidak membahas AI. Perlu backend, API key, dan izin sekolah. |

---

## 7. Rekomendasi urutan pengembangan (💡)

Urutan disusun dari yang **dasarnya paling kuat dan risikonya paling kecil**.

| Urutan | Pekerjaan | Alasan |
|---|---|---|
| 1 | **P1** Mengganti soal latihan yang membocorkan jawaban tes | Menjaga keabsahan pretest dan posttest |
| 2 | **P2, P3** Menyelaraskan materi dengan instrumen: istilah "sisi penyiku"; pemanasan sampai bilangan dua digit; strategi mencari akar (misalnya memperkirakan di antara dua kuadrat) | Langsung menjawab IL03 dan kebutuhan Soal 3–4; tidak perlu teknologi baru |
| 3 | **P4 + B1** Diagnosis mengembalikan kode jenis kesalahan, lalu tangga bantuan Lumi berbasis aturan | Dasar kuat dari S1 dan S2; bisa diuji otomatis |
| 4 | **P5, P7** Memperluas diagnosis; tabel pemeriksaan dan refleksi di Lab | Memperkuat mediasi |
| 5 | **P6** Latihan menulis langkah dengan pemeriksaan diri (bukan penilaian otomatis) | Menyiapkan siswa untuk rubrik S3 |
| 6 | **B2** Mencatat jumlah bantuan | Bahan evaluasi uji coba |
| 7 | **B3** Hanya jika dosen mewajibkan kuesioner dan memilih versi digital | — |
| 8 | **B4** Hanya jika disetujui, setelah semua di atas stabil | Biaya, privasi, dan dasar teori yang paling lemah |

## 8. Yang perlu dikonfirmasi

1. Dosen: apakah kuesioner S4 wajib dipakai? Bagaimana rancangan pertemuannya? Bisakah mendapatkan "bagian E instrumen sebelumnya"? Apakah kata "guru" dan "papan tulis" boleh disesuaikan?
2. Anda: apakah setuju dengan urutan pada §7, terutama perbaikan P1 sebagai langkah pertama?
