// src/components/Pembahasan.jsx
// Pembahasan bisa berupa teks biasa, atau daftar langkah (dibuka satu per satu).
import LangkahDemiLangkah from './LangkahDemiLangkah.jsx';

export default function Pembahasan({ isi }) {
  if (Array.isArray(isi)) return <LangkahDemiLangkah langkah={isi} judul="Pembahasan:" />;
  return <p>{isi}</p>;
}
