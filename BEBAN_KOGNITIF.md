# BEBAN_KOGNITIF.md — Teori Beban Kognitif dalam PythaPals

Versi 0.1 (draf, menunggu persetujuan) · 29 November 2026

## ⚠️ Keterbatasan sumber (baca dulu)

**Di proyek ini belum ada satu pun referensi Teori Beban Kognitif (*Cognitive Load Theory*, CLT).** Akibatnya:

- Penjelasan teori di Bagian A ditulis dari **pemahaman umum** tentang CLT. Isinya **belum diverifikasi** terhadap sumber yang Anda pegang. Karena itu **tidak ada kutipan langsung dan tidak ada nomor halaman.**
- Satu-satunya sumber di proyek yang berkaitan dengan beban kognitif adalah **hasil wawancara siswa S01** (dokumen pemilik proyek, 6 November 2026). Wawancara itu sudah memakai kode IL/EL/GL.

**Rujukan yang umum dipakai dalam CLT.** Ini kandidat, belum diperiksa di proyek. Mohon dicek isinya dan halamannya sebelum dikutip di laporan:
- Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science, 12*(2), 257–285.
- Sweller, J., van Merriënboer, J. J. G., & Paas, F. (1998). Cognitive architecture and instructional design. *Educational Psychology Review, 10*(3), 251–296.
- Sweller, J., van Merriënboer, J. J. G., & Paas, F. (2019). Cognitive architecture and instructional design: 20 years later. *Educational Psychology Review, 31*, 261–292.

Kalau Anda punya buku atau artikel CLT dari dosen atau perpustakaan, kirimkan. Dokumen ini akan saya perbarui dengan kutipan dan halaman yang benar.

### Penanda

| Penanda | Artinya |
|---|---|
| 📘 **Umum** | Pemahaman umum CLT, **belum** berbasis referensi di proyek |
| 🗂️ **Data** | Dari dokumen wawancara S01 |
| 📖 **RMT** | Dari Kinard & Kozulin (2008). Halaman = nomor halaman cetak buku |
| 💡 **Usulan** | Rancangan untuk PythaPals |

---

## Bagian A — Tiga Jenis Beban Kognitif (📘 Umum)

Inti CLT: **memori kerja terbatas.** Saat belajar, kapasitas yang terbatas itu terbagi untuk tiga hal.

| Jenis | Pengertian sederhana | Bisa diubah oleh desain? |
|---|---|---|
| **Intrinsic load** (beban intrinsik) | Beban yang melekat pada materi itu sendiri. Semakin banyak unsur yang harus dipikirkan **sekaligus** (*element interactivity*), semakin berat bebannya. | Tidak bisa dihilangkan, tetapi bisa **dikelola**: memecah materi, menyiapkan prasyarat, mengurutkan dari sederhana ke kompleks |
| **Extraneous load** (beban asing) | Beban dari **cara penyajian** yang tidak membantu belajar, misalnya teks bertele-tele, informasi terpencar, atau tampilan ramai | Harus **dikurangi** |
| **Germane load** (beban yang relevan) | Upaya mental yang dipakai untuk **membangun pemahaman**: mengaitkan, menjelaskan sendiri, membandingkan contoh | Perlu **didorong** dengan kapasitas yang tersisa |

📘 Prinsip desain yang umum dikenal dalam CLT, dengan nama yang perlu dicek ke sumber:
- *Worked example*: contoh yang dibahas lengkap.
- *Completion problem*: contoh yang sebagian langkahnya dikosongkan.
- *Fading*: bantuan dikurangi bertahap.
- *Split-attention*: hindari memisahkan teks dari gambar yang dijelaskannya.
- *Redundancy*: hindari informasi yang berulang.
- *Expertise reversal*: bantuan yang berguna bagi pemula bisa mengganggu siswa yang sudah mahir.

📘 Catatan: dalam literatur CLT yang lebih baru, konsep *germane load* dibahas ulang. Ada yang memandangnya bukan sebagai beban tersendiri, melainkan sumber daya memori kerja yang dipakai untuk mengelola beban intrinsik. Rincian dan rujukan tepatnya perlu dicek.

---

## Bagian B — Beban Kognitif pada Tripel Pythagoras (💡 Usulan)

### B1. Mengapa materi ini berat (beban intrinsik)

Untuk memeriksa satu kelompok bilangan, siswa harus memegang beberapa unsur sekaligus:
1. Mengurutkan dan menentukan c (bilangan terbesar)
2. Menghitung tiga kuadrat
3. Menjumlahkan dua kuadrat
4. Membandingkan hasilnya dengan c²
5. (Untuk sisi miring) mencari akar
6. (Untuk soal cerita) menerjemahkan konteks menjadi segitiga siku-siku

Kalau prasyaratnya, yaitu kuadrat, belum otomatis, setiap langkah memakan kapasitas tambahan.

### B2. Pemetaan temuan wawancara S01

| Kode | Temuan siswa, parafrase anonim (🗂️ Data) | Jenis beban (kode dari dokumen wawancara) | Strategi desain (💡 Usulan) |
|---|---|---|---|
| IL01 | Siswa bingung saat harus menentukan bilangannya, terutama jika angka yang diberikan berbeda-beda. | Intrinsik | Prosedur tetap 4 langkah dan tabel pemeriksaan sebagai alat bantu memori |
| IL03 | Siswa mengaku masih sering keliru dalam perkalian dan saat mengkuadratkan bilangan. | Intrinsik | Pemanasan kuadrat sebelum masuk tripel, supaya prasyarat sudah otomatis |
| EL03/EL04 | Siswa kadang paham, tetapi menjadi bingung dan tertinggal jika penjelasannya terlalu cepat. | Asing | Siswa mengatur tempo sendiri (langkah dibuka satu per satu) |
| EL01/EL05 | Pada soal cerita, siswa bingung harus melakukan apa dan memakai rumus yang mana. | Asing | Kerangka Diketahui → Ditanya → Model → Hitung → Simpulkan |
| DS01/EL02 | Menurut siswa, satu ilustrasi sudah membantu membayangkan, asalkan tidak terlalu banyak dan jelas. | Asing | Satu ilustrasi per konsep, ditempatkan dekat teksnya |
| DS03/EL02 | Siswa ingin tulisannya tidak terlalu banyak dan soalnya tidak langsung dimulai dari yang sulit. | Asing (EL). Bagian "soal tidak langsung sulit" juga menyangkut beban intrinsik (💡 tafsiran saya) | Maksimal ±50 kata per kartu; level dari mudah ke sulit |
| GL01 | Siswa terbantu oleh contoh soal yang dijelaskan perlahan. | *Germane* | *Worked example* sebelum latihan mandiri |
| GL03 | Siswa tidak tahu letak kesalahannya sendiri. | *Germane* | Diagnosis kesalahan dan pertanyaan refleksi |
| DS01/GL03 | Siswa ingin tahu alasan jawabannya salah. | *Germane* | Umpan balik yang menjelaskan alasan, bukan sekadar "salah" |

⚠️ Data ini berasal dari **satu siswa**. Kesimpulannya belum bisa digeneralisasi.

---

## Bagian C — Menyatukan RMT dan Beban Kognitif dalam Lumi (💡 Usulan)

### C1. Ketegangan yang perlu dikelola

📖 RMT menekankan bahwa keterlibatan yang rigor **berawal dari perjuangan** dan ketidaksesuaian antara siswa dan tugas (hlm. 33). RMT juga menuntut ketekunan menghadapi tantangan (hlm. 4, 124).
📘 CLT sebaliknya memperingatkan bahwa beban berlebih menghambat belajar.

💡 Sikap PythaPals untuk mengelola keduanya:
- **Beban asing ditekan serendah mungkin.** Tampilan sederhana, tempo diatur siswa, teks ringkas. Dengan begitu perjuangan siswa terarah pada **matematikanya**, bukan pada antarmukanya.
- **Beban intrinsik dikelola, bukan dihapus.** Prasyarat disiapkan, langkah dipecah, kesulitan dinaikkan bertahap.
- **Perjuangan yang produktif tetap dijaga.** Lumi tidak langsung memberi jawaban. Bantuan bertambah hanya kalau siswa membutuhkannya. Ini sejalan dengan format "cake" pada asesmen dinamis (📖 hlm. 60).
- **Bantuan dikurangi bertahap** saat siswa makin mahir, agar tidak terjadi *expertise reversal* (📘).

### C2. Lima peran Lumi dilihat dari sisi beban kognitif

| Peran Lumi (lihat RMT.md §C1) | Beban yang disasar | Aturan desain (💡) |
|---|---|---|
| Pertanyaan pemantik | Intrinsik (memfokuskan perhatian) | Satu pertanyaan per giliran, maksimal 2 kalimat |
| Mediasi | Asing ↓, *germane* ↑ | Bantuan disesuaikan dengan diagnosis, bukan bantuan umum |
| Alat psikologis | Intrinsik (memindahkan beban dari ingatan ke alat) | Alat muncul di samping soal, tidak di halaman lain (*split-attention*) |
| Pembentukan konsep | *Germane* ↑ | Membandingkan 2–3 contoh, lalu siswa merumuskan sendiri |
| Latihan penerapan | *Germane* ↑, intrinsik bertahap | Mudah → sulit; refleksi singkat setelah benar |

### C3. Aturan tampilan Lumi (💡)

1. Pesan Lumi maksimal **2 kalimat**, tampil satu per satu.
2. Bantuan dipilih lewat **tombol**: "Aku bingung mulai dari mana", "Bantu langkah berikutnya", "Kenapa jawabanku salah?". Kolom ketik bebas (bagian AI) disediakan sebagai pilihan tambahan.
3. Panel Lumi muncul **di dekat soal**. Soal tidak tertutup.
4. Warna a/b/c tetap konsisten di setiap alat yang Lumi tawarkan.
5. Lumi tidak tampil di pretest dan posttest.

---

## Bagian D — Pemetaan ke Fitur yang Sudah Ada

| Fitur | Beban yang dikelola | Status |
|---|---|---|
| Pemanasan kuadrat | Intrinsik (prasyarat) | ✅ |
| Kartu materi ±50 kata, satu ilustrasi | Asing | ✅ |
| Langkah dibuka oleh siswa | Asing (tempo) | ✅ |
| Contoh soal terurai | *Germane* (*worked example*) | ✅ |
| Level latihan terkunci berurutan | Intrinsik (bertahap) | ✅ |
| Kerangka soal cerita | Asing (struktur) | ✅ |
| Diagnosis kesalahan | *Germane* | 🟡 Hanya untuk soal angka |
| Petunjuk tunggal | — | ❌ Belum bertahap, belum ada *fading* |
| Soal rumpang (*completion*) | Intrinsik | ❌ Belum ada |
| Pengurangan bantuan bertahap (*fading*) | *Expertise reversal* | ❌ Belum ada |
| Ilustrasi berdampingan dengan teks | Asing (*split-attention*) | ✅ |

---

## Bagian E — Yang Dibutuhkan

1. **Referensi CLT** dari Anda atau dosen (buku atau artikel) supaya Bagian A bisa dikutip dengan halaman yang benar.
2. Konfirmasi: apakah kode IL/EL/GL pada wawancara mengikuti definisi dari sumber tertentu? Kalau ya, sumber itu perlu dicantumkan.
