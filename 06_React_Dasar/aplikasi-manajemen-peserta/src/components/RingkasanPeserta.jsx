function RingkasanPeserta({
  totalPeserta,
  totalHadir,
  totalBelumHadir,
  hasilDitampilkan,
}) {
  return (
    <section className="ringkasan-grid" aria-label="Ringkasan peserta">
      <div className="stat-card stat-total">
        <span className="stat-label">Total peserta</span>
        <strong className="stat-value" data-testid="total-peserta">
          {totalPeserta}
        </strong>
      </div>
      <div className="stat-card stat-hadir">
        <span className="stat-label">Hadir</span>
        <strong className="stat-value" data-testid="total-hadir">
          {totalHadir}
        </strong>
      </div>
      <div className="stat-card stat-belum">
        <span className="stat-label">Belum hadir</span>
        <strong className="stat-value" data-testid="total-belum-hadir">
          {totalBelumHadir}
        </strong>
      </div>
      <div className="stat-card stat-hasil">
        <span className="stat-label">Hasil ditampilkan</span>
        <strong className="stat-value" data-testid="hasil-ditampilkan">
          {hasilDitampilkan}
        </strong>
      </div>
    </section>
  );
}

export default RingkasanPeserta;
