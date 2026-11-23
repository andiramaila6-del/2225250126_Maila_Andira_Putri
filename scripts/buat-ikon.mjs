// scripts/buat-ikon.mjs
// Membuat ikon PWA (PNG) dan favicon (SVG) dari gambar Lumi.
// Jalankan sekali dengan: npm run ikon
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

// Lumi versi sederhana untuk ikon (bentuk sama dengan src/components/Lumi.jsx)
const lumi = `
  <defs>
    <linearGradient id="t" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#CDBEFF"/><stop offset="100%" stop-color="#A9CBFF"/>
    </linearGradient>
  </defs>
  <ellipse cx="82" cy="176" rx="13" ry="8" fill="#9C88EE"/>
  <ellipse cx="136" cy="176" rx="13" ry="8" fill="#9C88EE"/>
  <path d="M52 46 L52 166 L168 166 Z" fill="url(#t)" stroke="url(#t)" stroke-width="18" stroke-linejoin="round"/>
  <path d="M52 146 L72 146 L72 166" fill="none" stroke="#5CC9A0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="72" cy="134" rx="8" ry="5" fill="#FFB59A"/>
  <ellipse cx="118" cy="134" rx="8" ry="5" fill="#FFB59A"/>
  <ellipse cx="82" cy="119" rx="7" ry="8.5" fill="#3B2F6B"/>
  <ellipse cx="106" cy="119" rx="7" ry="8.5" fill="#3B2F6B"/>
  <circle cx="84" cy="116" r="2.6" fill="#fff"/><circle cx="108" cy="116" r="2.6" fill="#fff"/>
  <path d="M86 133 Q94 142 102 133" stroke="#3B2F6B" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <path d="M52 9 L55.5 18.5 L65 22 L55.5 25.5 L52 35 L48.5 25.5 L39 22 L48.5 18.5 Z" fill="#FFD66B" stroke="#F4B93E" stroke-width="1.5" stroke-linejoin="round"/>
`;

// skala: seberapa besar Lumi di dalam ikon (maskable butuh margin lebih besar)
function svgIkon(skala, bulat) {
  const geser = (200 - 200 * skala) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <rect width="200" height="200" rx="${bulat ? 44 : 0}" fill="#EFEAFF"/>
    <g transform="translate(${geser} ${geser - 4}) scale(${skala})">${lumi}</g>
  </svg>`;
}

await mkdir('public/icons', { recursive: true });
await sharp(Buffer.from(svgIkon(0.9, true))).resize(192, 192).png().toFile('public/icons/ikon-192.png');
await sharp(Buffer.from(svgIkon(0.9, true))).resize(512, 512).png().toFile('public/icons/ikon-512.png');
// Maskable: latar penuh, Lumi di zona aman 80% tengah
await sharp(Buffer.from(svgIkon(0.72, false))).resize(512, 512).png().toFile('public/icons/ikon-maskable-512.png');
await writeFile('public/favicon.svg', svgIkon(0.9, true));
console.log('Ikon selesai dibuat di public/icons/ dan public/favicon.svg');
