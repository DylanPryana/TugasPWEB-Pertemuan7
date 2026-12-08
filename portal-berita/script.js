// data berita (dummy)
const daftarBerita = [
  {
    judul: "ITS Buka Program Magang Bersertifikat untuk Mahasiswa Semester 5",
    tanggal: "2 Desember 2026",
    kategori: "akademik",
    ringkasan: "Mahasiswa semester 5 ke atas kini bisa mendaftar program magang yang diakui sebagai SKS.",
    isi: "Direktorat Pendidikan ITS membuka program magang bersertifikat yang bisa dikonversi menjadi SKS. Program ini bekerja sama dengan puluhan perusahaan mitra di bidang teknologi, energi, dan manufaktur. Pendaftaran dibuka sampai akhir Desember melalui portal akademik."
  },
  {
    judul: "Tim Riset ITS Kembangkan Sensor Kualitas Air Berbasis IoT",
    tanggal: "4 Desember 2026",
    kategori: "riset",
    ringkasan: "Sensor murah ini dapat memantau kualitas air sungai secara real-time lewat aplikasi.",
    isi: "Tim peneliti dari Departemen Teknik Lingkungan dan Teknik Informatika merancang sensor IoT untuk mengukur pH, kekeruhan, dan suhu air. Data dikirim ke server dan bisa dipantau warga melalui aplikasi ponsel. Alat ini sudah diuji coba di beberapa titik Sungai Brantas."
  },
  {
    judul: "Mahasiswa ITS Raih Juara 1 Lomba Robotik Nasional",
    tanggal: "5 Desember 2026",
    kategori: "prestasi",
    ringkasan: "Tim robot ITS berhasil mengalahkan 40 tim dari berbagai universitas di Indonesia.",
    isi: "Tim robotika ITS sukses meraih juara pertama pada Kontes Robot Nasional tahun ini. Robot yang dikembangkan mampu menyelesaikan misi navigasi otomatis dengan waktu tercepat. Tim ini selanjutnya akan mewakili Indonesia di ajang tingkat Asia Pasifik."
  },
  {
    judul: "Festival Budaya Nusantara Meriahkan Kampus Sukolilo",
    tanggal: "6 Desember 2026",
    kategori: "kegiatan",
    ringkasan: "Ratusan mahasiswa menampilkan tarian dan kuliner khas daerah masing-masing.",
    isi: "Unit kegiatan mahasiswa daerah menggelar Festival Budaya Nusantara di Plaza Dr. Angka. Acara ini menampilkan pertunjukan tari, musik tradisional, dan bazar kuliner dari berbagai provinsi. Festival terbuka untuk umum dan dihadiri ribuan pengunjung."
  },
  {
    judul: "Perpustakaan ITS Kini Buka 24 Jam Selama Masa Ujian",
    tanggal: "7 Desember 2026",
    kategori: "akademik",
    ringkasan: "Ruang baca lantai 1 dan 2 bisa dipakai mahasiswa sepanjang hari selama EAS.",
    isi: "Untuk mendukung persiapan Evaluasi Akhir Semester, perpustakaan pusat ITS membuka layanan ruang baca 24 jam. Mahasiswa cukup menunjukkan KTM untuk masuk pada malam hari. Layanan ini berlaku hingga akhir periode ujian."
  },
  {
    judul: "Kapal Listrik Tenaga Surya Buatan ITS Siap Uji Laut",
    tanggal: "8 Desember 2026",
    kategori: "riset",
    ringkasan: "Kapal ramah lingkungan ini dirancang untuk transportasi antarpulau di wilayah timur.",
    isi: "Fakultas Teknologi Kelautan ITS menyelesaikan prototipe kapal listrik bertenaga surya. Kapal ini mampu menempuh jarak hingga 60 km dalam sekali pengisian. Uji laut dijadwalkan bulan depan di perairan Selat Madura."
  }
];

// ambil elemen yg dipake
const wadahBerita = document.getElementById("wadahBerita");
const jumlahBerita = document.getElementById("jumlahBerita");
const pesanKosong = document.getElementById("pesanKosong");
const tombolKategori = document.querySelectorAll("#listKategori button");
const formCari = document.getElementById("formCari");
const inputCari = document.getElementById("inputCari");

let kategoriAktif = "semua";

// warna badge sesuai kategori
function warnaBadge(kategori) {
  if (kategori === "akademik") return "primary";
  if (kategori === "riset") return "success";
  if (kategori === "prestasi") return "warning";
  return "info";
}

// nampilin card berita ke halaman
function tampilkanBerita() {
  const kataKunci = inputCari.value.toLowerCase();

  const hasil = daftarBerita.filter(function (b) {
    const cocokKategori = kategoriAktif === "semua" || b.kategori === kategoriAktif;
    const cocokCari = b.judul.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokCari;
  });

  wadahBerita.innerHTML = "";

  hasil.forEach(function (b) {
    const index = daftarBerita.indexOf(b);
    wadahBerita.innerHTML += `
      <div class="col-md-6 col-xl-4">
        <div class="card card-berita h-100 shadow-sm">
          <div class="card-body d-flex flex-column">
            <span class="badge bg-${warnaBadge(b.kategori)} align-self-start mb-2 text-capitalize">${b.kategori}</span>
            <h5 class="card-title">${b.judul}</h5>
            <small class="text-muted mb-2"><i class="bi bi-clock me-1"></i>${b.tanggal}</small>
            <p class="card-text">${b.ringkasan}</p>
            <button class="btn btn-outline-primary btn-sm mt-auto" onclick="bukaBerita(${index})">
              Baca Selengkapnya
            </button>
          </div>
        </div>
      </div>`;
  });

  jumlahBerita.textContent = hasil.length + " berita";

  // kalau gak ada hasil munculin pesan
  if (hasil.length === 0) {
    pesanKosong.classList.remove("d-none");
  } else {
    pesanKosong.classList.add("d-none");
  }
}

// buka modal detail berita
function bukaBerita(index) {
  const b = daftarBerita[index];
  document.getElementById("judulModal").textContent = b.judul;
  document.getElementById("tanggalModal").textContent = b.tanggal;
  document.getElementById("isiModal").textContent = b.isi;

  const modal = new bootstrap.Modal(document.getElementById("modalBerita"));
  modal.show();
}

// klik kategori di sidebar
tombolKategori.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    tombolKategori.forEach(function (t) {
      t.classList.remove("active");
    });
    tombol.classList.add("active");
    kategoriAktif = tombol.dataset.kategori;
    tampilkanBerita();
  });
});

// fitur cari
formCari.addEventListener("submit", function (e) {
  e.preventDefault();
  tampilkanBerita();
});
inputCari.addEventListener("input", tampilkanBerita);

// jalanin pertama kali
tampilkanBerita();
