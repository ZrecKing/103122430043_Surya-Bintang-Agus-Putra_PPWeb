function FormPeserta({
  formData,
  sedangEdit,
  pesan,
  onUbahField,
  onSubmit,
  onBatal,
}) {
  return (
    <div className={`form-wrapper ${sedangEdit ? 'mode-edit' : ''}`}>
      <div className="panel-heading">
        <h2>{sedangEdit ? 'Ubah Data Peserta' : 'Tambah Peserta Baru'}</h2>
        {sedangEdit && <span className="edit-indicator">Mode Edit</span>}
      </div>

      {pesan.teks && (
        <div
          className={`alert ${pesan.tipe === 'error' ? 'alert-error' : 'alert-sukses'}`}
          role="alert"
        >
          {pesan.teks}
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="peserta-form">
        <div className="form-group">
          <label htmlFor="nama-mahasiswa">Nama mahasiswa</label>
          <input
            id="nama-mahasiswa"
            type="text"
            value={formData.nama}
            onChange={(e) => onUbahField('nama', e.target.value)}
            placeholder="Masukkan nama mahasiswa"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="nim-mahasiswa">NIM</label>
          <input
            id="nim-mahasiswa"
            type="text"
            inputMode="numeric"
            value={formData.nim}
            onChange={(e) => onUbahField('nim', e.target.value)}
            placeholder="Contoh: 10121004 (8 digit)"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="kelas-mahasiswa">Kelas</label>
          <select
            id="kelas-mahasiswa"
            value={formData.kelas}
            onChange={(e) => onUbahField('kelas', e.target.value)}
          >
            <option value="">Pilih kelas</option>
            <option value="TI-2A">TI-2A</option>
            <option value="TI-2B">TI-2B</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {sedangEdit ? 'Simpan perubahan' : 'Tambah peserta'}
          </button>

          {sedangEdit && (
            <button type="button" className="btn btn-secondary" onClick={onBatal}>
              Batal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormPeserta;
