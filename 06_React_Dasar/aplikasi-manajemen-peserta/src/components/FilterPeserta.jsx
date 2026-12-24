function FilterPeserta({
  kataCari,
  filterKelas,
  onUbahKataCari,
  onUbahFilterKelas,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group filter-search">
        <label htmlFor="cari-peserta">Cari peserta</label>
        <input
          id="cari-peserta"
          type="text"
          value={kataCari}
          onChange={(e) => onUbahKataCari(e.target.value)}
          placeholder="Cari berdasarkan nama atau NIM..."
          autoComplete="off"
        />
      </div>

      <div className="filter-group filter-kelas">
        <label htmlFor="filter-kelas">Filter kelas</label>
        <select
          id="filter-kelas"
          value={filterKelas}
          onChange={(e) => onUbahFilterKelas(e.target.value)}
        >
          <option value="Semua">Semua kelas</option>
          <option value="TI-2A">TI-2A</option>
          <option value="TI-2B">TI-2B</option>
        </select>
      </div>
    </div>
  );
}

export default FilterPeserta;
