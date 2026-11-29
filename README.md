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
- 🧭 **Panel Bantuan Lumi** — petunjuk bertahap (5 tingkat) tanpa membocorkan jawaban; bekerja offline
- 💬 **Tanya Lumi** — chat di Materi, Latihan, Lab (tidak tersedia saat pretest/posttest). Memakai AI gratis OpenRouter bila `LUMI_MODE=ai`; tanpa itu berjalan dalam mode uji (mock)
- 📝 **Pretest & Posttest** — instrumen literasi matematika, jawaban bisa diunduh untuk guru
- 🎮 **Zona Bermain** — Benar atau Salah?, Misi Sisi Miring, Pemburu Tripel
- 🏆 **Hasil Belajar** — nilai, riwayat, lencana, dan bintang
- 📱 **PWA** — dapat dipasang dan dibuka tanpa internet

## Teknologi

React · Vite · JavaScript · CSS · Framer Motion · React Router · vite-plugin-pwa · Vitest

Progres disimpan di perangkat (localStorage), tanpa database. Satu-satunya fungsi server adalah `POST /api/lumi` (Vercel Serverless Function) untuk chat Lumi. Lihat [ARCHITECTURE.md](ARCHITECTURE.md) dan [API.md](API.md).

## Menjalankan Aplikasi

Prasyarat: [Node.js](https://nodejs.org/) versi LTS terbaru (sudah mencakup npm).

```bash
npm install       # memasang pustaka (sekali saja, atau setelah clone dari GitHub)
npm run dev       # menjalankan aplikasi → buka http://localhost:5173
npm test          # menjalankan uji otomatis
npm run build     # membuat versi siap unggah di folder dist/
npm run preview   # mencoba hasil build, termasuk fitur PWA
```

### Mencoba Lumi di localhost
1. Jalankan `npm run dev`, lalu buka `http://localhost:5173`.
2. **Panel Bantuan:** buka Latihan → Level 2. Tekan "🤔 Aku bingung mulai dari mana", lalu "➡️ Bantu langkah berikutnya". Isi jawaban salah (mis. 23 untuk soal 8 dan 15), tekan Periksa, lalu "❓ Kenapa jawabanku salah?".
3. **Tanya Lumi:** di halaman Materi/Latihan/Lab, tekan tombol "Tanya Lumi" di kanan bawah.
   - Pertanyaan cepat atau "apa itu tripel pythagoras?" → label 📚 FAQ Lumi (tanpa server).
   - Pertanyaan lain, mis. "aku bingung soal tangga" → label 🧪 Lumi mode uji (dari server lokal `/api/lumi`).
4. Server `/api/lumi` di localhost dijalankan otomatis oleh `npm run dev`. Vercel CLI tidak perlu dipasang.

### Aturan API key & mengaktifkan AI
- **Jangan** menulis API key di kode, di `.env.example`, atau di GitHub.
- Di laptop: salin `.env.example` menjadi `.env.local` (otomatis diabaikan Git).
- Di Vercel: Project Settings → Environment Variables → `OPENROUTER_API_KEY`.
- **Jangan** memakai awalan `VITE_` karena nilainya akan ikut terkirim ke browser.
- AI **aktif hanya jika** `LUMI_MODE=ai` **dan** `OPENROUTER_API_KEY` terisi. Tanpa keduanya, Lumi berjalan dalam mode mock.
- Mengaktifkan di Vercel: tambahkan `LUMI_MODE=ai` di Environment Variables, lalu **Redeploy**. Mematikan: ubah menjadi `mock`, lalu Redeploy.
- Mencoba AI di laptop: buat `.env.local` berisi `OPENROUTER_API_KEY=…` dan `LUMI_MODE=ai`, lalu jalankan ulang `npm run dev`.
- Hanya model gratis (`openrouter/free` atau `…:free`) yang dipakai. Batas gratis OpenRouter adalah 50 permintaan/hari untuk seluruh akun. Jika terlampaui, Lumi otomatis menjawab tanpa AI.
- Privasi: di openrouter.ai/settings/privacy, **jangan** mengizinkan penyedia yang menyimpan atau melatih model dengan data. Kode juga meminta `data_collection: "deny"` di setiap permintaan.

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
