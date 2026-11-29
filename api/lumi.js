// api/lumi.js
// Vercel Serverless Function → alamat publik: POST /api/lumi
// Hanya "pintu" HTTP. Semua logika ada di api/_lib/inti.js.
// API key dibaca dari process.env di SERVER (lihat api/_lib/openrouter.js), tidak pernah dikirim ke browser.
import { prosesLumi } from './_lib/inti.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ galat: 'Gunakan metode POST.' });
  }

  // Vercel biasanya sudah mengurai JSON; bila masih berupa teks, urai sendiri
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }

  try {
    const { status, data } = await prosesLumi(body, process.env);
    return res.status(status).json(data);
  } catch {
    // Pesan galat umum: detail kesalahan server tidak dibocorkan ke pengguna
    return res.status(500).json({ galat: 'Lumi sedang mengalami gangguan. Coba lagi nanti.' });
  }
}
