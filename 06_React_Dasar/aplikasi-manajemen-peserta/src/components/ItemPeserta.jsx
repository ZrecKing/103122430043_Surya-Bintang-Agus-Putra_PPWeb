function ItemPeserta({
  peserta,
  sedangDiedit,
  onEdit,
  onHapus,
  onToggleKehadiran,
}) {
  return (
    <tr className={sedangDiedit ? 'row-editing' : ''}>
      <td className="cell-nama">
        <span className="peserta-nama">{peserta.nama}</span>
        <span className="peserta-id">{peserta.id}</span>
      </td>
      <td className="cell-nim">{peserta.nim}</td>
      <td>
        <span className="kelas-badge">{peserta.kelas}</span>
      </td>
      <td>
        <span className={`status-badge ${peserta.hadir ? 'status-hadir' : 'status-belum'}`}>
          {peserta.hadir ? 'Hadir' : 'Belum hadir'}
        </span>
      </td>
      <td>
        <div className="action-buttons">
          <button
            type="button"
            className={`btn btn-sm ${peserta.hadir ? 'btn-outline-warning' : 'btn-success'}`}
            onClick={() => onToggleKehadiran(peserta.id)}
          >
            {peserta.hadir ? 'Batalkan hadir' : 'Tandai hadir'}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={() => onEdit(peserta)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={() => onHapus(peserta.id)}
          >
            Hapus
          </button>
        </div>
      </td>
    </tr>
  );
}

export default ItemPeserta;
