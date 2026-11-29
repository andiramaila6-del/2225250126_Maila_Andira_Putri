# DESIGN — PythaPals

Panduan UI/UX dan identitas visual · Versi 0.1 (draf) · Selaras dengan PRD.md v0.1

## 1. Kepribadian Visual

**Cute, playful, colorful, educational — tetapi tetap rapi dan modern.**
Bayangkan aplikasi pendidikan sungguhan: banyak ruang kosong, sudut membulat, warna pastel lembut, satu titik fokus per layar. Hindari kesan "buku mewarnai anak TK": tidak ada huruf miring berlebihan, tidak ada pelangi di setiap tombol.

## 2. Maskot: "Lumi"

**Konsep:** *Lumi* dari kata *luminous* (bercahaya) — teman belajar yang membawa "cahaya ide".

| Unsur | Desain | Makna |
|---|---|---|
| Tubuh | Segitiga siku-siku, sudut membulat, gradasi lavender → biru muda | Bentuk inti materi |
| Bintang di puncak | Bintang 4 sudut kuning lembut dengan cahaya samar | "Ide yang menyala"; menyala lebih terang saat memberi petunjuk |
| Tanda siku-siku | Garis mint di pojok tubuh | Mengingatkan letak sudut 90° |
| Wajah | Mata bulat besar berkilau, pipi peach, senyum kecil | Ramah, tidak kekanak-kanakan |
| Lengan & kaki | Lengan garis membulat, kaki oval kecil (ungu) | Bisa berekspresi |

**Ekspresi** (komponen `src/components/Lumi.jsx`, prop `ekspresi`):

| Ekspresi | Kapan | Ciri |
|---|---|---|
| `menyapa` | Beranda, kartu tujuan | Melambai, senyum |
| `berpikir` | Petunjuk | Mata melirik ke atas, tangan menunjuk bintang, bintang bercahaya lebih besar |
| `semangat` | Jawaban belum tepat | Alis tegas, tangan mengepal ke atas (tidak pernah sedih/marah) |
| `bangga` | Jawaban benar, kartu "Ingat Ya!" | Mata tersenyum ^ ^, kedua tangan terangkat, kilau bintang |

- Dibuat sebagai **SVG** (tajam dan ringan). Ikon aplikasi dibuat dari gambar yang sama (`npm run ikon`).
- Animasi kecil (melayang, melambai, bintang berkelip) hanya di Beranda; logo di header diam (`lumi--diam`).
- Muncul di Beranda, kartu tujuan/ingat, dan umpan balik. **Tidak** di setiap kartu (N9).

## 3. Warna (didefinisikan di `src/styles/tokens.css`)

| Token | Nilai | Peran |
|---|---|---|
| `--lavender` | `#B9A7F5` | Warna utama, maskot, tombol utama |
| `--lavender-tua` | `#6E56CF` | Teks tombol, judul, fokus (kontras tinggi) |
| `--baby-blue` | `#A8D8FF` | Materi, sisi a |
| `--mint` | `#A8E6CF` | Benar / berhasil, sisi b |
| `--peach` | `#FFC8A8` | Zona Bermain, sisi c (sisi miring) |
| `--soft-yellow` | `#FFE89A` | Bintang, sorotan rumus |
| `--merah-lembut` | `#F28B82` | Salah (selalu bersama ikon + teks, tidak hanya warna) |
| `--latar` | `#FBFAFF` | Latar halaman |
| `--permukaan` | `#FFFFFF` | Kartu |
| `--teks` | `#2B2541` | Teks utama |
| `--teks-lembut` | `#6B6585` | Teks pendukung |

**Konsistensi warna sisi segitiga:** a = biru, b = mint, c = peach — dipakai sama di materi, eksplorasi, latihan, dan permainan, sehingga siswa tidak perlu menebak ulang (mengurangi *extraneous load*).

Mode gelap: tidak menjadi prioritas v1; token disiapkan agar mudah ditambah.

## 4. Tipografi

- Font: **Nunito** (bulat, ramah, mudah dibaca) dari Google Fonts; cadangan `system-ui, sans-serif`.
- Ukuran dasar 17 px di HP. Judul halaman 26–28 px. Rumus 24–32 px, tebal.
- Maksimal **±50 kata per kartu materi** (N10). Kalimat pendek, satu ide per kalimat.
- Pangkat ditulis dengan `<sup>` (a²), bukan "a^2".

## 5. Tata Letak & Navigasi

- **Mobile-first.** Lebar konten maksimum 720 px di desktop, di tengah.
- **Navigasi bawah** (HP): Beranda · Materi · Lab · Latihan · Bermain. Pretest/Posttest (📝) dan Hasil Belajar (🏆) diakses dari ikon di header.
- **Navigasi atas** (desktop ≥ 900 px): menu yang sama, posisi di header.
- Posisi navigasi, tombol "Kembali", dan tombol "Lanjut" **selalu di tempat yang sama** di semua halaman.
- Jarak: kelipatan 8 px. Sudut kartu 20 px, tombol 14 px.
- Tombol minimal tinggi 48 px, area sentuh lebar.

## 6. Pola Halaman Materi (inti strategi beban kognitif)

Satu bagian materi = urutan kartu, satu kartu tampil di layar dalam satu waktu:

```
[ Kartu 1: Tujuan    ]  "Di bagian ini kamu akan bisa ... "
[ Kartu 2: Konsep    ]  ≤ 50 kata + 1 ilustrasi
[ Kartu 3: Rumus     ]  KotakRumus besar, warna a/b/c
[ Kartu 4: Contoh    ]  Langkah dibuka satu per satu  ← siswa pegang tempo
[ Kartu 5: Coba Kamu ]  1 soal cek cepat + umpan balik
[ Kartu 6: Ingat Ya! ]  kesimpulan 1–2 kalimat
```

- Indikator kemajuan berupa titik (● ● ○ ○ ○ ○) di atas kartu.
- Tombol "Langkah berikutnya" pada contoh soal: langkah sebelumnya tetap terlihat, langkah baru disorot sebentar.
- Tidak ada pindah kartu otomatis; tidak ada pengatur waktu.

## 7. Umpan Balik

| Situasi | Tampilan |
|---|---|
| Benar | Kartu mint, ikon ✓, Lumi `bangga`, satu kalimat alasan ("Benar! 25 + 144 = 169 = 13²") |
| Salah | Kartu merah lembut, ikon ✗, Lumi `semangat`, **diagnosis spesifik** (ARCHITECTURE.md §6), tombol "Lihat pembahasan" dan "Coba lagi" |
| Petunjuk | Kartu kuning lembut, Lumi `berpikir` |

Bahasa umpan balik: menyemangati, tidak menyalahkan. Hindari "Salah!" saja; gunakan "Belum tepat, yuk cek lagi …".

## 8. Animasi (Framer Motion)

| Elemen | Animasi | Durasi |
|---|---|---|
| Pindah halaman | fade + geser 12 px | 200–250 ms |
| Pindah kartu materi | geser horizontal | 250 ms |
| Langkah baru terbuka | fade in + sorot kuning lalu memudar | 300 ms |
| Jawaban benar | kartu "pop" kecil (scale 1 → 1.04 → 1) | 300 ms |
| Jawaban salah | goyang kecil 2 kali | 300 ms |
| Segitiga eksplorasi | sisi berubah panjang secara halus | 400 ms |

- Jika pengguna mengaktifkan `prefers-reduced-motion`, semua animasi diganti perubahan instan.
- Tidak ada animasi berulang terus-menerus kecuali satu gerak "bernapas" pelan pada maskot di Beranda.

## 9. Ilustrasi & Dekorasi

- Satu ilustrasi per konsep (N9): segitiga dengan label sisi, persegi pada sisi, atau sketsa konteks (tangga, lapangan, rangka).
- Dekorasi (bintang kecil, bentuk geometri, angka) hanya di Beranda dan header, dengan opasitas rendah agar tidak bersaing dengan isi.

## 10. Ikon Aplikasi

Maskot Lumi di atas latar lavender muda, sudut membulat (dibuat oleh `scripts/buat-ikon.mjs`). Ukuran 192 px, 512 px, dan versi *maskable* (maskot berada di zona aman 80% tengah).

## 11. Hubungan Keputusan Desain dengan Temuan Wawancara

| Keputusan | Temuan |
|---|---|
| Langkah dibuka oleh siswa sendiri | EL03/EL04 — penjelasan terlalu cepat |
| Maks. ±50 kata per kartu | DS03 — malas baca panjang |
| Satu ilustrasi per konsep | DS01/EL02 — cukup satu ilustrasi, jangan terlalu banyak |
| Umpan balik dengan diagnosis | GL03, DS01/GL03 — tidak tahu letak salah |
| Level mudah → sulit | DS03 — soal jangan langsung sulit |
| Modul pemanasan kuadrat | IL03 — kuadrat masih sering salah |
| Kerangka Diketahui–Ditanya–Model–Hitung–Simpulkan | EL01/EL05 — bingung soal cerita |
| Warna a/b/c konsisten | Prinsip pengurangan *extraneous load* (umum, bukan dari wawancara) |
