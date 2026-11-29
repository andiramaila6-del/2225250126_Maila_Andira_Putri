# TASK — PythaPals

Daftar pekerjaan dan tahapan · Versi 0.3 · `[x]` selesai, `[ ]` belum, `[!]` menunggu keputusan/dokumen

## Tahap 1 — Analisis ✅
- [x] Periksa folder proyek (kosong saat dimulai, 20 Nov 2026)
- [x] Baca hasil wawancara siswa S01 dan instrumen soal literasi matematika
- [x] Petakan temuan wawancara ke kebutuhan (PRD.md §3)
- [x] Klarifikasi: tidak ada bahan ajar dosen; instrumen = acuan utama materi

## Tahap 2 — Perencanaan ✅
- [x] 8 dokumen perencanaan
- [x] Disetujui pemilik proyek (20 Nov 2026), dengan penyesuaian: maskot Lumi, pretest–posttest, pemanasan kuadrat
- [ ] Simpan salinan PDF wawancara & instrumen ke `docs/sumber/` *(dilakukan pemilik proyek)*

## Tahap 3 — Persiapan Lingkungan ✅
- [x] Node.js v26.13.1, npm 11.20.0
- [x] Proyek Vite + React (JavaScript) dibuat manual tanpa menimpa file .md
- [x] Pustaka terpasang: react, react-router-dom, framer-motion, vite-plugin-pwa, vitest, sharp
- [x] `npm run dev` berjalan; `npm run build` berhasil

## Tahap 4 — Pengembangan (draf v0.1 selesai)
- [x] Fondasi: tokens.css, global.css, TataLetak, rute, ProgresContext
- [x] Maskot Lumi (SVG, 4 ekspresi) + ikon PWA
- [x] Logika: pythagoras, diagnosis, skor, permainan, acak, penyimpanan
- [x] Beranda, Pemanasan, Materi (7 bagian), Lab Tripel, Latihan (3 level), Pretest & Posttest, Zona Bermain (3 permainan), Hasil Belajar
- [x] PWA: manifest + service worker
- [!] Tinjau isi materi & soal latihan (draf Claude)
- [!] Putuskan topik di luar instrumen (PRD.md §9)

## Tahap 5 — Pengujian
- [x] Uji otomatis: 65 uji lolos (`npm test`) — logika tripel, diagnosis, pembuat soal acak, bintang/lencana, 15 halaman dapat dirender
- [x] 29 Nov 2026: total 165 uji lolos (65 lama + 100 baru untuk Lumi: tutor, FAQ, kuota, layanan chat, server, tampilan)
- [x] Build produksi tanpa error
- [ ] Uji manual semua halaman di laptop (Chrome/Edge)
- [ ] Uji di HP Android (lewat Wi-Fi yang sama: `npm run dev`, buka alamat Network)
- [ ] Uji lebar layar 360 px, 768 px, 1280 px
- [ ] Lighthouse: PWA installable, performa, aksesibilitas (setelah hosting HTTPS)
- [ ] Uji offline setelah instalasi
- [ ] Catat hasil uji yang benar-benar dilakukan

## Tahap 6 — Persiapan Presentasi
- [ ] Naskah: tujuan, fitur, teknologi, cara kerja, algoritma (ARCHITECTURE.md §5), literasi matematika, alasan desain (DESIGN.md §11)
- [ ] Skenario demo 5–7 menit
- [ ] Rencana cadangan bila internet/proyektor bermasalah

## Tahap 7 — GitHub & Hosting
- [x] `.gitignore` dibuat
- [ ] `git init`, buat repository GitHub, unggah
- [!] Pilih hosting (Vercel / Netlify / GitHub Pages) — HashRouter sudah cocok untuk ketiganya
- [ ] Bagikan tautan repository dan aplikasi

## Lumi Hibrida (tutor RMT + chatbot) — dimulai 29 Nov 2026
Rencana bertahap. Setiap tahap menunggu persetujuan pemilik proyek.
- [x] Tahap 1 — Audit, landasan teori (RMT.md), dan rencana integrasi OpenRouter `:free`
- [x] Tahap 2 — Tutor RMT berbasis aturan: Panel Bantuan Lumi (5 tingkat) menggantikan tombol "💡 Butuh petunjuk?". Teks petunjuk lama tetap dipakai sebagai tingkat 3. Kolom `kode` jenis kesalahan ditambahkan di diagnosis.
- [x] Tahap 3 — Server `/api/lumi` **mode mock** (tanpa API key), FAQ lokal, kuota lunak 5/hari, tombol "Tanya Lumi" hanya di Materi, Latihan, dan Eksplorasi, plugin dev untuk localhost
- [ ] Uji manual Panel Bantuan & chat di laptop dan HP *(oleh pemilik proyek)*
- [x] Tahap 4 — Integrasi OpenRouter `:free` (disetujui 29 Nov 2026): mode AI via `LUMI_MODE=ai`, model `openrouter/free`, `data_collection: "deny"`, penyamaran data pribadi, penolakan soal mirip pretest, fallback otomatis. 215 uji lolos.
- [ ] Commit, push, dan deploy Tahap 4 *(menunggu persetujuan)*
- [ ] Tambah `LUMI_MODE=ai` di Vercel lalu Redeploy; uji chat di pythapals.vercel.app *(oleh pemilik proyek)*
- [ ] Periksa openrouter.ai/settings/privacy: jangan izinkan penyedia yang menyimpan/melatih data *(oleh pemilik proyek)*
- [!] Tinjau teks bantuan (`src/data/bantuanLumi.js`) & FAQ (`src/data/faqLumi.js`). Keduanya **DRAF** buatan Claude.
- [!] Catatan lama yang belum diperbaiki: latihan 3.2 (24 × 7 → 25) dan 3.3 (√625) bersinggungan dengan angka instrumen (lihat docs/ANALISIS_PEMETAAN_SUMBER.md, P1)
