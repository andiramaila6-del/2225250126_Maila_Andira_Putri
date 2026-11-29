# PRD — PythaPals

**Product Requirement Document**
Versi: 0.2 (disetujui pemilik proyek, draf aplikasi dibangun) · Tanggal: 20 November 2026

> **PythaPals — Petualangan Seru Mengenal Tripel Pythagoras!**
> Aplikasi web pembelajaran interaktif (PWA) tentang Tripel Pythagoras untuk siswa SMP kelas VIII, ditemani maskot **Lumi**.

---

## 1. Latar Belakang

Tugas mata kuliah Algoritma Pemrograman (S1 Pendidikan Matematika, Untirta): membuat aplikasi pembelajaran matematika interaktif. Topik yang dipilih adalah **Tripel Pythagoras**, subbab dari Teorema Pythagoras (kelas VIII).

### Sumber acuan

| Sumber | Peran |
|---|---|
| **Instrumen soal & kisi-kisi Mathematical Literacy** (disusun pemilik proyek) | **Acuan utama cakupan materi**, indikator, dan soal pretest–posttest |
| **Wawancara siswa S01** (kelas IX.6, 6 November 2026, 25 menit) | Dasar keputusan desain (beban kognitif) |

> Tidak ada bahan ajar dosen terpisah. Materi di aplikasi **tidak** diatasnamakan dosen. Bagian yang belum tercakup di instrumen ditandai **[perlu konfirmasi]**.
>
> ⚠️ **Keterbatasan data:** baru ada **satu** transkrip wawancara. Keputusan desain berlaku untuk temuan S01.

## 2. Tujuan Produk

1. Membantu siswa memahami konsep Tripel Pythagoras.
2. Membantu siswa mengenali hubungan tiga bilangan yang memenuhi a² + b² = c².
3. Melatih siswa mengidentifikasi dan menentukan Tripel Pythagoras.
4. Mengembangkan literasi matematika (reasoning, formulating, employing, interpreting).
5. Mengurangi beban kognitif melalui penyajian bertahap dan visual.
6. Memberi pengalaman belajar interaktif lewat eksplorasi, latihan, dan permainan.

## 3. Temuan Wawancara → Kebutuhan

Kode: K = pengetahuan awal, IL = *intrinsic load*, EL = *extraneous load*, GL = *germane load*, DS = kebutuhan desain.

| Kode | Temuan (parafrase anonim) | Kebutuhan aplikasi | Implementasi |
|---|---|---|---|
| K01/K03 | Hanya ingat samar bahwa materinya tentang tiga bilangan dan rumus Pythagoras | **N1** Pengingat Teorema Pythagoras | Materi bagian 1 |
| IL01 | Bingung menentukan apakah angka membentuk tripel | **N2** Prosedur pemeriksaan tetap | 4 langkah (Materi 3, Lab Tripel) |
| IL03 | Masih sering keliru saat mengkuadratkan | **N3** Pemanasan bilangan kuadrat | Halaman Pemanasan |
| EL03/EL04 | Penjelasan terlalu cepat → ketinggalan | **N4** Siswa mengatur tempo | Tombol "Langkah berikutnya" |
| EL01/EL05 | Soal cerita: bingung menentukan langkah dan rumus | **N5** Kerangka soal cerita | Diketahui → Ditanya → Model → Hitung → Simpulkan |
| GL01 | Terbantu contoh soal yang dijelaskan perlahan | **N6** Contoh terurai sebelum latihan | Kartu "Contoh Soal" |
| GL03 | Tidak tahu letak kesalahan | **N7** Umpan balik dengan diagnosis | `diagnosis.js` |
| DS01/GL03 | Ingin latihan sendiri dan tahu alasan jawabannya salah | **N8** Latihan mandiri + pembahasan | Halaman Latihan |
| DS01/EL02 | Cukup satu ilustrasi, jangan terlalu banyak | **N9** Satu ilustrasi per konsep | Kartu konsep |
| DS03/EL02 | Tulisan jangan terlalu banyak; soal jangan langsung sulit | **N10** Teks ringkas; **N11** Mudah → sulit | Maks. ±50 kata/kartu; level terkunci berurutan |

## 4. Pengguna

- **Utama:** siswa SMP kelas VIII (dan kelas IX yang mengulang).
- **Pendukung:** guru/dosen yang melihat demonstrasi dan menerima file jawaban tes.
- **Perangkat:** smartphone Android spesifikasi standar dan laptop.

## 5. Fitur

| No | Fitur | Rute | Keterangan |
|---|---|---|---|
| F1 | Beranda | `/` | Lumi menyapa, tombol Mulai/Lanjut Belajar, nama panggilan opsional, ringkasan progres, 6 kartu fitur |
| F2 | Pemanasan bilangan kuadrat | `/pemanasan` | Grid n × n interaktif (geser 1–12), peringatan n² ≠ n × 2, akar kuadrat, kuis 5 soal dengan diagnosis |
| F3 | Materi bertahap | `/materi`, `/materi/:id` | 7 bagian (tabel di bawah), satu kartu per layar |
| F4 | Contoh soal langkah demi langkah | (di dalam materi & pembahasan) | Langkah dibuka satu per satu oleh siswa |
| F5 | Lab Tripel (eksplorasi) | `/eksplorasi` | Input 3 bilangan, validasi, langkah pemeriksaan, c yang seharusnya, segitiga SVG + persegi sisi |
| F6 | Latihan interaktif | `/latihan` | Level 1 pilihan ganda, Level 2 isian + diagnosis, Level 3 soal cerita + kerangka |
| F7 | Pretest & Posttest | `/tes` | Instrumen asli 4 soal; jawaban akhir dicek otomatis; uraian dinilai dengan rubrik (penilaian diri) setelah posttest; unduh jawaban .txt |
| F8 | Umpan balik | (semua soal) | Benar/salah + diagnosis jenis kesalahan + pembahasan; petunjuk sebelum menjawab |
| F9 | Progres & pencapaian | `/hasil` | Statistik, nilai per level, pretest vs posttest, 8 lencana, bintang, riwayat, hapus progres |
| F10 | Zona Bermain | `/bermain` | Benar atau Salah?, Misi Sisi Miring, Pemburu Tripel; level mudah/sedang/sulit; 0–3 bintang |
| F11 | PWA | — | Bisa dipasang dari browser, ikon Lumi, bisa dibuka offline |

### Susunan materi (berdasarkan indikator instrumen)

| No | Bagian | Kaitan dengan instrumen |
|---|---|---|
| 0 | Pemanasan: Bilangan Kuadrat & Akar Kuadrat | Prasyarat semua soal (dan temuan IL03) |
| 1 | Mengingat Teorema Pythagoras | Prasyarat: sisi siku-siku & sisi miring |
| 2 | Apa itu Tripel Pythagoras? | Soal 1 tahap 5 (definisi: tiga bilangan bulat positif, a² + b² = c²) |
| 3 | Cara Memeriksa Tripel | Soal 1 — Mathematical Reasoning |
| 4 | Mencari Sisi Miring | Soal 3 — Employing |
| 5 | Tripel dalam Soal Cerita | Soal 2 — Formulating |
| 6 | Memeriksa & Memperbaiki Kesalahan | Soal 4 — Interpreting |
| 7 | Rangkuman | Semua |

**[perlu konfirmasi]** Topik yang **tidak** dimasukkan karena tidak ada di instrumen: tripel primitif/nonprimitif, kelipatan tripel sebagai topik tersendiri, mencari sisi siku-siku (b = √(c² − a²)). Bisa ditambahkan jika Anda menghendaki.

Contoh soal di materi dan latihan sengaja memakai angka yang **berbeda** dari instrumen agar pretest–posttest tidak bocor.

## 6. Di Luar Ruang Lingkup (versi 1)

- Akun/login siswa, server, Supabase, FastAPI (lihat API.md).
- Dasbor guru (sebagai gantinya: unduh jawaban tes dalam .txt).
- Penilaian uraian otomatis.

## 7. Kebutuhan Nonfungsional

| Aspek | Target | Status draf |
|---|---|---|
| Responsif | Mobile-first, 360 px sampai desktop | Diterapkan; belum diuji di HP |
| Ringan | Bundle JS awal < 300 KB gzip | ✓ 137 KB gzip |
| Aksesibilitas | Tombol ≥ 48 px, `prefers-reduced-motion` | Diterapkan |
| Offline | Bisa dibuka offline setelah dipasang | Service worker dibuat; belum diuji di HP |
| Privasi | Tanpa data pribadi; nama panggilan opsional, hanya di perangkat | Diterapkan |

## 8. Kriteria Keberhasilan

- Semua halaman terbuka dan navigasi berfungsi di HP dan laptop.
- Fungsi pemeriksaan tripel lolos uji otomatis.
- Latihan dan tes menyimpan hasil; halaman Hasil menampilkannya.
- Tiga permainan dapat dimainkan sampai selesai.
- PWA lolos pemeriksaan "installable" di Chrome.
- Tidak ada error di konsol browser maupun terminal.

## 9. Hal yang Perlu Dikonfirmasi

1. Topik di luar instrumen (lihat §5) — tambahkan atau tidak?
2. Soal latihan Level 1–3 adalah **draf Claude** — perlu ditinjau.
3. Kolom "jawaban akhir" pada instrumen adalah **tambahan aplikasi** agar bisa dicek otomatis; teks soal tidak diubah.
4. Pretest dan posttest memakai soal yang **sama** (instrumen asli). Jika ingin bentuk paralel untuk posttest, perlu soal tambahan yang Anda setujui.
