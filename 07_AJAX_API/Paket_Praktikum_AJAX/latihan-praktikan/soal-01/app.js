// Konfigurasi URL
const URL_PENGUMUMAN = "pengumuman.txt";
const SUMBER_API = {
  mock: {
    nama: "Mock lokal",
    url: "/api/users?delay=1500",
    eksternal: false,
  },
  eksternal: {
    nama: "JSONPlaceholder",
    url: "https://jsonplaceholder.typicode.com/users",
    eksternal: true,
  },
};

// Elemen DOM aktivitas lokal
const tombolHitung = document.querySelector("#tombol-hitung");
const nilaiHitungan = document.querySelector("#nilai-hitungan");
const waktuDibuka = document.querySelector("#waktu-dibuka");

// Elemen DOM bagian pengumuman (XHR)
const tombolPengumuman = document.querySelector("#tombol-pengumuman");
const statusPengumuman = document.querySelector("#status-pengumuman");
const isiPengumuman = document.querySelector("#isi-pengumuman");

// Elemen DOM bagian direktori peserta (Fetch)
const pilihanSumber = document.querySelector("#pilihan-sumber");
const tombolPeserta = document.querySelector("#tombol-peserta");
const statusPeserta = document.querySelector("#status-peserta");
const infoSumber = document.querySelector("#info-sumber");
const infoJumlah = document.querySelector("#info-jumlah");
const daftarPeserta = document.querySelector("#daftar-peserta");

// 1. Inisialisasi waktu halaman pertama dibuka & tombol hitungan
let hitungan = 0;
waktuDibuka.textContent = new Date().toLocaleTimeString("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

tombolHitung.addEventListener("click", () => {
  hitungan += 1;
  nilaiHitungan.textContent = String(hitungan);
});

function aturStatus(elemen, state, pesan) {
  elemen.dataset.state = state;
  elemen.textContent = pesan;
}

// 2. Bagian Pengumuman menggunakan XMLHttpRequest (asynchronous)
tombolPengumuman.addEventListener("click", () => {
  tombolPengumuman.disabled = true;
  aturStatus(statusPengumuman, "loading", "Memuat pengumuman...");

  const xhr = new XMLHttpRequest();

  xhr.onreadystatechange = () => {
    if (xhr.readyState !== 4) return;

    if (xhr.status >= 200 && xhr.status < 300) {
      isiPengumuman.textContent = xhr.responseText;
      aturStatus(
        statusPengumuman,
        "success",
        `Pengumuman berhasil dimuat (HTTP ${xhr.status}).`
      );
    } else if (xhr.status === 404) {
      isiPengumuman.textContent = "Pengumuman tidak dapat ditampilkan.";
      aturStatus(
        statusPengumuman,
        "error",
        `Gagal memuat pengumuman: file "${URL_PENGUMUMAN}" tidak ditemukan (HTTP 404).`
      );
    } else if (xhr.status !== 0) {
      isiPengumuman.textContent = "Pengumuman tidak dapat ditampilkan.";
      aturStatus(
        statusPengumuman,
        "error",
        `Gagal memuat pengumuman: server mengembalikan HTTP ${xhr.status}.`
      );
    }
  };

  xhr.onerror = () => {
    isiPengumuman.textContent = "Pengumuman tidak dapat ditampilkan.";
    aturStatus(
      statusPengumuman,
      "error",
      "Gagal memuat pengumuman: terjadi gangguan jaringan atau server tidak aktif."
    );
  };

  xhr.ontimeout = () => {
    isiPengumuman.textContent = "Pengumuman tidak dapat ditampilkan.";
    aturStatus(
      statusPengumuman,
      "error",
      "Gagal memuat pengumuman: waktu tunggu permintaan habis."
    );
  };

  xhr.onloadend = () => {
    tombolPengumuman.disabled = false;
  };

  xhr.open("GET", URL_PENGUMUMAN, true);
  xhr.timeout = 5000;
  xhr.send();
});

// 3. Bagian Direktori Peserta menggunakan Fetch API
tombolPeserta.addEventListener("click", async () => {
  const kunciSumber = pilihanSumber.value;
  const konfigurasi = SUMBER_API[kunciSumber];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  tombolPeserta.disabled = true;
  aturStatus(
    statusPeserta,
    "loading",
    `Memuat daftar peserta dari ${konfigurasi.nama}...`
  );
  daftarPeserta.replaceChildren();
  infoSumber.textContent = konfigurasi.nama;
  infoJumlah.textContent = "0";

  try {
    const response = await fetch(konfigurasi.url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const tigaPertama = Array.isArray(data) ? data.slice(0, 3) : [];

    for (const user of tigaPertama) {
      const item = document.createElement("li");
      item.className = "peserta-item";

      const namaEl = document.createElement("span");
      namaEl.className = "peserta-nama";
      namaEl.textContent = user.name;

      const emailEl = document.createElement("span");
      emailEl.className = "peserta-email";
      emailEl.textContent = user.email;

      item.append(namaEl, emailEl);
      daftarPeserta.append(item);
    }

    infoSumber.textContent = konfigurasi.nama;
    infoJumlah.textContent = `${tigaPertama.length} peserta`;

    aturStatus(
      statusPeserta,
      "success",
      tigaPertama.length > 0
        ? `Berhasil memuat ${tigaPertama.length} peserta dari ${konfigurasi.nama} (HTTP ${response.status}).`
        : `Permintaan berhasil, tetapi tidak ada data peserta pada ${konfigurasi.nama}.`
    );
  } catch (error) {
    const penyebab =
      error.name === "AbortError"
        ? "Waktu tunggu permintaan habis."
        : error.message;

    if (konfigurasi.eksternal) {
      aturStatus(
        statusPeserta,
        "error",
        `Gagal mengambil data dari JSONPlaceholder (${penyebab}). Periksa koneksi internet Anda atau pilih sumber "Mock lokal" secara manual.`
      );
    } else {
      aturStatus(
        statusPeserta,
        "error",
        `Gagal mengambil data dari Mock lokal (${penyebab}). Pastikan server.cjs sedang berjalan.`
      );
    }
  } finally {
    clearTimeout(timer);
    tombolPeserta.disabled = false;
  }
});
