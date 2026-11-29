// src/logic/aksesLumi.js
// Halaman mana saja yang boleh memakai "Tanya Lumi".
// Keputusan pemilik proyek: hanya Materi, Latihan, dan Eksplorasi.
// Halaman tes (pretest/posttest) DILARANG agar hasil tes tetap murni.
// Dipakai oleh tampilan (tombol) DAN server (penolakan 403).
export const HALAMAN_TANYA_LUMI = ['/materi', '/latihan', '/eksplorasi'];

/** "/materi" dan "/materi/3" → true; "/tes", "/", "/bermain" → false. */
export function bolehTanyaLumi(pathname) {
  const p = String(pathname ?? '');
  return HALAMAN_TANYA_LUMI.some((h) => p === h || p.startsWith(`${h}/`));
}

export function halamanTes(pathname) {
  const p = String(pathname ?? '');
  return p === '/tes' || p.startsWith('/tes/');
}
