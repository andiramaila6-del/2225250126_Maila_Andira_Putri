# PythaPals 🔺✨

**Petualangan Seru Mengenal Tripel Pythagoras!**

Aplikasi web pembelajaran interaktif tentang Tripel Pythagoras untuk siswa SMP kelas VIII, ditemani maskot **Lumi**. Dapat dibuka di browser dan dipasang di HP Android sebagai Progressive Web App (PWA).

> 🚧 **Status:** draf v0.1 — semua fitur utama sudah berjalan, belum diuji di HP.

## Identitas Proyek

| | |
|---|---|
| Penyusun | Maila Andira Putri (NIM 2225250126), kelas 3A |
| Program studi | S1 Pendidikan Matematika, Universitas Sultan Ageng Tirtayasa |
| Mata kuliah | Algoritma Pemrograman |
| Materi | Teorema Pythagoras — subbab Tripel Pythagoras (SMP kelas VIII) |

## Fitur

- 🔥 **Pemanasan** — bilangan kuadrat & akar kuadrat dengan grid interaktif
- 📘 **Materi** 7 bagian dalam kartu pendek; contoh soal dibuka langkah demi langkah
- 🔬 **Lab Tripel** — masukkan tiga bilangan, lihat proses pemeriksaan dan segitiganya
- ✏️ **Latihan** 3 level dengan umpan balik yang menjelaskan letak kesalahan
- 📝 **Pretest & Posttest** — instrumen literasi matematika, jawaban bisa diunduh untuk guru
- 🎮 **Zona Bermain** — Benar atau Salah?, Misi Sisi Miring, Pemburu Tripel
- 🏆 **Hasil Belajar** — nilai, riwayat, lencana, dan bintang
- 📱 **PWA** — dapat dipasang dan dibuka tanpa internet

## Teknologi

React · Vite · JavaScript · CSS · Framer Motion · React Router · vite-plugin-pwa · Vitest

Tanpa backend; progres disimpan di perangkat (localStorage). Lihat [ARCHITECTURE.md](ARCHITECTURE.md).

## Menjalankan Aplikasi

Prasyarat: [Node.js](https://nodejs.org/) versi LTS terbaru (sudah mencakup npm).

```bash
npm install       # memasang pustaka (sekali saja, atau setelah clone dari GitHub)
npm run dev       # menjalankan aplikasi → buka http://localhost:5173
npm test          # menjalankan uji otomatis
npm run build     # membuat versi siap unggah di folder dist/
npm run preview   # mencoba hasil build, termasuk fitur PWA
```

### Mencoba di HP Android
1. Pastikan HP dan laptop tersambung ke **Wi-Fi yang sama**.
2. Jalankan `npm run dev`. Terminal menampilkan alamat **Network**, misalnya `http://192.168.1.5:5173`.
3. Buka alamat itu di Chrome HP.
4. Jika tidak terbuka, izinkan Node.js di Windows Firewall (jaringan *Private*).

> Memasang aplikasi (PWA) ke layar utama HP memerlukan HTTPS, jadi itu dilakukan setelah aplikasi di-hosting (Tahap 7).

### Catatan: folder di OneDrive
Folder `node_modules` berisi ribuan file kecil yang bisa memperlambat sinkronisasi OneDrive. Jika terasa lambat, pindahkan proyek ke luar OneDrive (mis. `C:\Proyek\PythaPals`), lalu jalankan `npm install` lagi.

## Dokumen Perencanaan

| File | Isi |
|---|---|
| [PRD.md](PRD.md) | Kebutuhan produk & temuan wawancara |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Arsitektur, struktur folder, algoritma |
| [DESIGN.md](DESIGN.md) | Panduan UI/UX, maskot Lumi |
| [ASSESSMENT.md](ASSESSMENT.md) | Indikator literasi, instrumen, bank soal |
| [API.md](API.md) | Keputusan backend & rancangan opsional |
| [TASK.md](TASK.md) | Tahapan dan progres |
| [CLAUDE.md](CLAUDE.md) | Panduan untuk Claude Code |
