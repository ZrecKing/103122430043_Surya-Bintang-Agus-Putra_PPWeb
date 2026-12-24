const { useState, useEffect } = React;

const SKENARIO_GET = {
  berhasil: {
    label: "Berhasil",
    url: "/api/users?delay=1000",
    timeout: 5000,
  },
  kosong: {
    label: "Data kosong",
    url: "/api/users?mode=empty&delay=1000",
    timeout: 5000,
  },
  error: {
    label: "Error HTTP",
    url: "/api/users?mode=error&delay=1000",
    timeout: 5000,
  },
  timeout: {
    label: "Timeout",
    url: "/api/users?delay=2500",
    timeout: 700,
  },
};

function AplikasiRegistrasi() {
  // State untuk daftar peserta (GET)
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [skenario, setSkenario] = useState("berhasil");
  const [percobaan, setPercobaan] = useState(0);

  // State untuk form pendaftaran (POST)
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [sedangMengirim, setSedangMengirim] = useState(false);
  const [pesanPostError, setPesanPostError] = useState("");
  const [hasilPost, setHasilPost] = useState(null);

  const konfigurasiAktif = SKENARIO_GET[skenario];

  useEffect(() => {
    const controller = new AbortController();
    let aktif = true;

    async function ambilDaftarPeserta() {
      const config = SKENARIO_GET[skenario];
      setLoading(true);
      setError("");
      setUsers([]);

      try {
        const response = await axios.get(config.url, {
          timeout: config.timeout,
          signal: controller.signal,
        });

        if (aktif) {
          setUsers(Array.isArray(response.data) ? response.data : []);
        }
      } catch (err) {
        if (!aktif || axios.isCancel(err) || err.code === "ERR_CANCELED") {
          return;
        }

        if (err.code === "ECONNABORTED") {
          setError(
            `Request timeout: batas waktu ${config.timeout} ms terlampaui sebelum response tiba. Silakan coba lagi atau pilih skenario Berhasil.`
          );
        } else if (err.response) {
          const detail = err.response.data?.message || "Server bermasalah.";
          setError(
            `Gagal memuat daftar peserta (HTTP ${err.response.status}): ${detail}`
          );
        } else {
          setError(
            `Gagal terhubung ke server: ${err.message}. Pastikan server.cjs sedang berjalan.`
          );
        }
      } finally {
        if (aktif) {
          setLoading(false);
        }
      }
    }

    ambilDaftarPeserta();

    return () => {
      aktif = false;
      controller.abort();
    };
  }, [skenario, percobaan]);

  const handleKirimPendaftaran = async (event) => {
    event.preventDefault();
    setPesanPostError("");

    const namaBersih = nama.trim();
    const emailBersih = email.trim();

    if (!namaBersih) {
      setPesanPostError(
        "Nama wajib diisi dan tidak boleh hanya berisi spasi."
      );
      return;
    }

    if (!emailBersih || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailBersih)) {
      setPesanPostError(
        "Format email tidak valid. Contoh yang benar: rina@example.com."
      );
      return;
    }

    setSedangMengirim(true);

    try {
      const objekData = {
        name: namaBersih,
        email: emailBersih,
      };
      const response = await axios.post("/api/users", objekData, {
        timeout: 5000,
      });

      setHasilPost({
        statusHttp: response.status,
        id: response.data.id,
        name: response.data.name,
        email: response.data.email,
        simulated: response.data.simulated,
      });
      setNama("");
      setEmail("");
    } catch (err) {
      if (err.code === "ECONNABORTED") {
        setPesanPostError("Pengiriman gagal: batas waktu tunggu habis.");
      } else if (err.response) {
        const detail = err.response.data?.message || "Permintaan ditolak.";
        setPesanPostError(
          `Pengiriman gagal (HTTP ${err.response.status}): ${detail}`
        );
      } else {
        setPesanPostError(
          `Pengiriman gagal: ${err.message}. Pastikan server.cjs aktif.`
        );
      }
    } finally {
      setSedangMengirim(false);
    }
  };

  let statusGetState = "success";
  let statusGetTeks = `Berhasil memuat ${users.length} peserta.`;

  if (loading) {
    statusGetState = "loading";
    statusGetTeks = `Memuat daftar peserta (${konfigurasiAktif.label})...`;
  } else if (error) {
    statusGetState = "error";
    statusGetTeks = error;
  } else if (users.length === 0) {
    statusGetState = "empty";
    statusGetTeks = "Data kosong. Tidak ada peserta yang ditemukan.";
  }

  return (
    <div className="container">
      <header className="page-header">
        <span className="badge">Modul 07 — Soal 02</span>
        <h1>Aplikasi Registrasi Peserta Praktikum</h1>
        <p className="subtitle">
          Mengambil daftar peserta otomatis dengan Axios GET + React useEffect dan mengirim formulir pendaftaran melalui Axios POST.
        </p>
      </header>

      <main className="main-grid">
        {/* Bagian Daftar Peserta (GET) */}
        <section className="card card-get" aria-busy={loading}>
          <h2>Daftar Peserta (Axios GET)</h2>
          <p className="card-desc">
            Daftar dimuat otomatis saat halaman dibuka dan setiap skenario berubah, dengan pembatalan request lama melalui AbortController.
          </p>

          <div className="controls-row">
            <div className="field-group">
              <label htmlFor="pilihan-skenario">Skenario GET</label>
              <select
                id="pilihan-skenario"
                value={skenario}
                onChange={(e) => setSkenario(e.target.value)}
              >
                <option value="berhasil">Berhasil</option>
                <option value="kosong">Data kosong</option>
                <option value="error">Error HTTP</option>
                <option value="timeout">Timeout</option>
              </select>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              disabled={loading}
              onClick={() => setPercobaan((n) => n + 1)}
            >
              Muat ulang
            </button>
          </div>

          <div className="endpoint-note">
            GET {konfigurasiAktif.url} (timeout {konfigurasiAktif.timeout} ms)
          </div>

          <div
            className="status-box"
            role="status"
            data-state={statusGetState}
          >
            {statusGetTeks}
          </div>

          {!loading && !error && users.length > 0 && (
            <ul className="peserta-list">
              {users.map((user) => (
                <li key={user.id} className="peserta-item">
                  <div className="peserta-info">
                    <span className="peserta-nama">{user.name}</span>
                    <span className="peserta-email">{user.email}</span>
                  </div>
                  <span className="id-tag">ID #{user.id}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Bagian Formulir Pendaftaran (POST) */}
        <section className="card card-post" aria-busy={sedangMengirim}>
          <h2>Formulir Pendaftaran (Axios POST)</h2>
          <p className="card-desc">
            Kirim data nama dan email ke <code>/api/users</code>. Hasil POST ditampilkan terpisah dari daftar GET.
          </p>

          {pesanPostError && (
            <div className="status-box" role="alert" data-state="error">
              {pesanPostError}
            </div>
          )}

          {sedangMengirim && (
            <div className="status-box" role="status" data-state="loading">
              Mengirim data pendaftaran ke server...
            </div>
          )}

          <form
            onSubmit={handleKirimPendaftaran}
            noValidate
            className="form-stack"
          >
            <div className="field-group">
              <label htmlFor="input-nama">Nama</label>
              <input
                id="input-nama"
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Rina Praktikan"
                autoComplete="off"
                disabled={sedangMengirim}
              />
            </div>

            <div className="field-group">
              <label htmlFor="input-email">Email</label>
              <input
                id="input-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Contoh: rina@example.com"
                autoComplete="off"
                disabled={sedangMengirim}
              />
            </div>

            <button
              type="submit"
              className="btn btn-teal"
              disabled={sedangMengirim}
            >
              {sedangMengirim ? "Mengirim..." : "Kirim pendaftaran"}
            </button>
          </form>

          {hasilPost && (
            <div className="post-result-box" role="status">
              <h3>Response Pendaftaran (POST)</h3>
              <p className="post-message">
                Simulasi berhasil, data tidak disimpan.
              </p>
              <div className="result-grid">
                <span className="result-key">Status HTTP</span>
                <span className="result-val">{hasilPost.statusHttp}</span>

                <span className="result-key">ID</span>
                <span className="result-val">{hasilPost.id}</span>

                <span className="result-key">Nama</span>
                <span className="result-val">{hasilPost.name}</span>

                <span className="result-key">Email</span>
                <span className="result-val">{hasilPost.email}</span>

                <span className="result-key">Simulated</span>
                <span className="result-val">{String(hasilPost.simulated)}</span>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.querySelector("#root")).render(
  <AplikasiRegistrasi />
);
