import ItemPeserta from './ItemPeserta';

function DaftarPeserta({
  daftarPeserta,
  totalData,
  editId,
  onEdit,
  onHapus,
  onToggleKehadiran,
}) {
  if (totalData === 0) {
    return (
      <div className="empty-state" role="status">
        <p>Belum ada peserta.</p>
      </div>
    );
  }

  if (daftarPeserta.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>Peserta tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="peserta-table">
        <thead>
          <tr>
            <th>Nama</th>
            <th>NIM</th>
            <th>Kelas</th>
            <th>Status</th>
            <th>Tindakan</th>
          </tr>
        </thead>
        <tbody>
          {daftarPeserta.map((peserta) => (
            <ItemPeserta
              key={peserta.id}
              peserta={peserta}
              sedangDiedit={editId === peserta.id}
              onEdit={onEdit}
              onHapus={onHapus}
              onToggleKehadiran={onToggleKehadiran}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DaftarPeserta;
