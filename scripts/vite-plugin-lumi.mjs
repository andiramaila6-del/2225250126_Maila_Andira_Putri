// scripts/vite-plugin-lumi.mjs
// Plugin Vite KHUSUS "npm run dev": menjalankan POST /api/lumi di localhost,
// supaya Lumi bisa dicoba tanpa memasang Vercel CLI.
// Memakai kode inti yang SAMA dengan Vercel (api/_lib/inti.js).
// Tidak ikut ke hasil build (apply: 'serve').
import { loadEnv } from 'vite';

const UKURAN_MAKS_BODY = 10 * 1024; // 10 KB cukup untuk pesan 300 karakter + riwayat

function bacaBody(req) {
  return new Promise((selesai, gagal) => {
    let teks = '';
    req.on('data', (potongan) => {
      teks += potongan;
      if (teks.length > UKURAN_MAKS_BODY) {
        gagal(new Error('Body terlalu besar'));
        req.destroy();
      }
    });
    req.on('end', () => selesai(teks));
    req.on('error', gagal);
  });
}

export default function lumiDevApi() {
  return {
    name: 'pythapals-lumi-dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/lumi', async (req, res) => {
        const kirim = (status, data) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(data));
        };

        if (req.method !== 'POST') {
          res.setHeader('Allow', 'POST');
          return kirim(405, { galat: 'Gunakan metode POST.' });
        }

        try {
          const teks = await bacaBody(req);
          let body = null;
          try {
            body = JSON.parse(teks);
          } catch {
            body = null;
          }
          // Env dari .env.local (TANPA awalan VITE_, jadi tidak pernah masuk ke browser)
          const env = loadEnv(server.config.mode, server.config.root, '');
          const { prosesLumi } = await server.ssrLoadModule('/api/_lib/inti.js');
          const { status, data } = await prosesLumi(body, env);
          return kirim(status, data);
        } catch {
          return kirim(500, { galat: 'Lumi sedang mengalami gangguan. Coba lagi nanti.' });
        }
      });
    },
  };
}
