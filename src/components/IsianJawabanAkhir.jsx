// src/components/IsianJawabanAkhir.jsx
// Kolom jawaban akhir (angka atau pilihan) untuk soal cerita dan instrumen tes.
// status (opsional): { idKolom: true/false } untuk menandai benar/salah setelah diperiksa.

export default function IsianJawabanAkhir({ kolom, isian, onUbah, status, terkunci = false }) {
  return (
    <div className="jawaban-akhir">
      {kolom.map((k) => {
        const tanda = status ? (status[k.id] ? 'benar' : 'salah') : '';
        return (
          <div key={k.id} className={`jawaban-akhir__baris ${tanda ? `jawaban-akhir__baris--${tanda}` : ''}`}>
            <span className="jawaban-akhir__label">{k.label}</span>
            {k.tipe === 'pilihan' ? (
              <div className="chip-baris" role="radiogroup" aria-label={k.label}>
                {k.opsi.map((o) => (
                  <button
                    type="button"
                    key={o}
                    role="radio"
                    aria-checked={isian[k.id] === o}
                    className={`chip ${isian[k.id] === o ? 'chip--aktif' : ''}`}
                    onClick={() => onUbah(k.id, o)}
                    disabled={terkunci}
                  >
                    {o}
                  </button>
                ))}
              </div>
            ) : (
              <span className="isian">
                <input
                  className="isian__kotak isian__kotak--pendek"
                  inputMode="decimal"
                  value={isian[k.id] ?? ''}
                  onChange={(e) => onUbah(k.id, e.target.value)}
                  disabled={terkunci}
                  aria-label={k.label}
                />
                {k.satuan && <span className="isian__satuan">{k.satuan}</span>}
              </span>
            )}
            {tanda && <span className="jawaban-akhir__tanda" aria-label={tanda}>{tanda === 'benar' ? '✓' : '✗'}</span>}
          </div>
        );
      })}
    </div>
  );
}
