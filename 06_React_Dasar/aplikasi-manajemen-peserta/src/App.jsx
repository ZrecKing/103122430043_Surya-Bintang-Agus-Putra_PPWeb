import { useState } from 'react';
import RingkasanPeserta from './components/RingkasanPeserta';
import FormPeserta from './components/FormPeserta';
import FilterPeserta from './components/FilterPeserta';
import DaftarPeserta from './components/DaftarPeserta';
import './App.css';

const DATA_AWAL = [
  { id: 'm-1', nama: 'Ani', nim: '10121001', kelas: 'TI-2A', hadir: true },
  { id: 'm-2', nama: 'Budi', nim: '10121002', kelas: 'TI-2B', hadir: false },
  { id: 'm-3', nama: 'Citra', nim: '10121003', kelas: 'TI-2A', hadir: false },
];

const FORM_KOSONG = {
  nama: '',
  nim: '',
  kelas: '',
};

const KELAS_VALID = ['TI-2A', 'TI-2B'];

function App() {
  const [daftarPeserta, setDaftarPeserta] = useState(DATA_AWAL);
  const [urutanId, setUrutanId] = useState(4);
  const [formData, setFormData] = useState(FORM_KOSONG);
  const [editId, setEditId] = useState(null);
  const [kataCari, setKataCari] = useState('');
  const [filterKelas, setFilterKelas] = useState('Semua');
  const [pesan, setPesan] = useState({ tipe: '', teks: '' });

  const handleUbahForm = (namaField, nilai) => {
    setFormData((prev) => ({
      ...prev,
      [namaField]: nilai,
    }));
  };

  const handleSubmitForm = (event) => {
    event.preventDefault();

    const namaBersih = formData.nama.trim();
    const nimBersih = formData.nim.trim();
    const kelasDipilih = formData.kelas;

    if (!namaBersih) {
      setPesan({
        tipe: 'error',
        teks: 'Nama mahasiswa wajib diisi.',
      });
      return;
    }

    if (namaBersih.length < 3) {
      setPesan({
        tipe: 'error',
        teks: 'Nama mahasiswa minimal terdiri atas 3 karakter.',
      });
      return;
    }

    if (!nimBersih) {
      setPesan({
        tipe: 'error',
        teks: 'NIM wajib diisi.',
      });
      return;
    }

    if (!/^\d{8}$/.test(nimBersih)) {
      setPesan({
        tipe: 'error',
        teks: 'NIM wajib terdiri atas tepat 8 digit angka.',
      });
      return;
    }

    if (!KELAS_VALID.includes(kelasDipilih)) {
      setPesan({
        tipe: 'error',
        teks: 'Kelas wajib dipilih (TI-2A atau TI-2B).',
      });
      return;
    }

    const nimSudahDipakai = daftarPeserta.some(
      (peserta) => peserta.nim === nimBersih && peserta.id !== editId
    );

    if (nimSudahDipakai) {
      setPesan({
        tipe: 'error',
        teks: `NIM ${nimBersih} sudah digunakan oleh peserta lain.`,
      });
      return;
    }

    if (editId !== null) {
      setDaftarPeserta((prev) =>
        prev.map((peserta) =>
          peserta.id === editId
            ? {
                ...peserta,
                nama: namaBersih,
                nim: nimBersih,
                kelas: kelasDipilih,
              }
            : peserta
        )
      );
      setEditId(null);
      setFormData(FORM_KOSONG);
      setPesan({
        tipe: 'sukses',
        teks: 'Perubahan data peserta berhasil disimpan.',
      });
    } else {
      const pesertaBaru = {
        id: `m-${urutanId}`,
        nama: namaBersih,
        nim: nimBersih,
        kelas: kelasDipilih,
        hadir: false,
      };
      setDaftarPeserta((prev) => [...prev, pesertaBaru]);
      setUrutanId((prev) => prev + 1);
      setFormData(FORM_KOSONG);
      setPesan({
        tipe: 'sukses',
        teks: 'Peserta baru berhasil ditambahkan.',
      });
    }
  };

  const handleMulaiEdit = (peserta) => {
    setEditId(peserta.id);
    setFormData({
      nama: peserta.nama,
      nim: peserta.nim,
      kelas: peserta.kelas,
    });
    setPesan({ tipe: '', teks: '' });
  };

  const handleBatalEdit = () => {
    setEditId(null);
    setFormData(FORM_KOSONG);
    setPesan({ tipe: '', teks: '' });
  };

  const handleHapusPeserta = (id) => {
    setDaftarPeserta((prev) => prev.filter((peserta) => peserta.id !== id));

    if (editId === id) {
      setEditId(null);
      setFormData(FORM_KOSONG);
      setPesan({ tipe: '', teks: '' });
    }
  };

  const handleToggleKehadiran = (id) => {
    setDaftarPeserta((prev) =>
      prev.map((peserta) =>
        peserta.id === id ? { ...peserta, hadir: !peserta.hadir } : peserta
      )
    );
  };

  const kataKunci = kataCari.trim().toLowerCase();
  const pesertaTersaring = daftarPeserta.filter((peserta) => {
    const cocokKelas = filterKelas === 'Semua' || peserta.kelas === filterKelas;
    const cocokPencarian =
      kataKunci === '' ||
      peserta.nama.toLowerCase().includes(kataKunci) ||
      peserta.nim.toLowerCase().includes(kataKunci);

    return cocokKelas && cocokPencarian;
  });

  const totalPeserta = daftarPeserta.length;
  const totalHadir = daftarPeserta.filter((peserta) => peserta.hadir).length;
  const totalBelumHadir = totalPeserta - totalHadir;
  const hasilDitampilkan = pesertaTersaring.length;

  return (
    <div className="app-container">
      <header className="app-header">
        <span className="app-badge">Modul 06 — React Dasar</span>
        <h1>Aplikasi Manajemen Peserta Praktikum</h1>
        <p className="app-subtitle">
          Kelola data peserta, pencarian, filter kelas, serta status kehadiran secara langsung.
        </p>
      </header>

      <RingkasanPeserta
        totalPeserta={totalPeserta}
        totalHadir={totalHadir}
        totalBelumHadir={totalBelumHadir}
        hasilDitampilkan={hasilDitampilkan}
      />

      <main className="main-grid">
        <section className="panel panel-form">
          <FormPeserta
            formData={formData}
            sedangEdit={editId !== null}
            pesan={pesan}
            onUbahField={handleUbahForm}
            onSubmit={handleSubmitForm}
            onBatal={handleBatalEdit}
          />
        </section>

        <section className="panel panel-daftar">
          <FilterPeserta
            kataCari={kataCari}
            filterKelas={filterKelas}
            onUbahKataCari={setKataCari}
            onUbahFilterKelas={setFilterKelas}
          />

          <DaftarPeserta
            daftarPeserta={pesertaTersaring}
            totalData={totalPeserta}
            editId={editId}
            onEdit={handleMulaiEdit}
            onHapus={handleHapusPeserta}
            onToggleKehadiran={handleToggleKehadiran}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
