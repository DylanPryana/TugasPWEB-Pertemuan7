// ambil form
const formLogin = document.getElementById("formLogin");
const formRegister = document.getElementById("formRegister");

// ===== ganti-ganti form =====
function gantiForm(tampil, sembunyi) {
  sembunyi.classList.add("d-none");
  tampil.classList.remove("d-none");
  tampil.classList.add("muncul");
  setTimeout(function () {
    tampil.classList.remove("muncul");
  }, 400);
}

document.getElementById("keRegister").addEventListener("click", function () {
  gantiForm(formRegister, formLogin);
});

document.getElementById("keLogin").addEventListener("click", function () {
  gantiForm(formLogin, formRegister);
});

// ===== tombol lihat password =====
document.querySelectorAll(".lihat-pass").forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    const input = document.getElementById(tombol.dataset.target);
    const ikon = tombol.querySelector("i");
    if (input.type === "password") {
      input.type = "text";
      ikon.className = "bi bi-eye-slash";
    } else {
      input.type = "password";
      ikon.className = "bi bi-eye";
    }
  });
});

// ===== fungsi bantu validasi =====
function cekEmail(email) {
  const pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pola.test(email);
}

// kasih tanda merah / hijau ke input
function tandai(input, valid) {
  if (valid) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
  }
  return valid;
}

// ===== validasi LOGIN =====
formLogin.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail");
  const pass = document.getElementById("loginPassword");

  const ok1 = tandai(email, cekEmail(email.value.trim()));
  const ok2 = tandai(pass, pass.value.length >= 6);

  if (ok1 && ok2) {
    // simpen data buat ditampilin di halaman konfirmasi
    sessionStorage.setItem("aksi", "login");
    sessionStorage.setItem("email", email.value.trim());
    window.location.href = "konfirmasi.html";
  }
});

// ===== indikator kekuatan password =====
const regPassword = document.getElementById("regPassword");
const barKekuatan = document.getElementById("barKekuatan");
const teksKekuatan = document.getElementById("teksKekuatan");

regPassword.addEventListener("input", function () {
  const p = regPassword.value;
  let skor = 0;

  if (p.length >= 8) skor++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) skor++;
  if (/[0-9]/.test(p)) skor++;
  if (/[^A-Za-z0-9]/.test(p)) skor++;

  const lebar = ["0%", "25%", "50%", "75%", "100%"];
  const warna = ["", "bg-danger", "bg-warning", "bg-info", "bg-success"];
  const label = ["", "Lemah", "Sedang", "Kuat", "Sangat kuat"];

  barKekuatan.style.width = lebar[skor];
  barKekuatan.className = "progress-bar " + warna[skor];
  teksKekuatan.innerHTML = p.length > 0 ? "Kekuatan password: " + label[skor] : "&nbsp;";
});

// ===== validasi REGISTER =====
formRegister.addEventListener("submit", function (e) {
  e.preventDefault();

  const depan = document.getElementById("namaDepan");
  const belakang = document.getElementById("namaBelakang");
  const display = document.getElementById("displayName");
  const email = document.getElementById("regEmail");
  const pass = document.getElementById("regPassword");
  const konfirm = document.getElementById("regConfirm");
  const setuju = document.getElementById("setuju");

  // password minimal 8 karakter, ada huruf & angka
  const passValid = pass.value.length >= 8 && /[A-Za-z]/.test(pass.value) && /[0-9]/.test(pass.value);

  const hasil = [
    tandai(depan, depan.value.trim() !== ""),
    tandai(belakang, belakang.value.trim() !== ""),
    tandai(display, display.value.trim().length >= 3),
    tandai(email, cekEmail(email.value.trim())),
    tandai(pass, passValid),
    tandai(konfirm, konfirm.value !== "" && konfirm.value === pass.value),
    tandai(setuju, setuju.checked)
  ];

  // kalau semua valid baru lanjut
  if (!hasil.includes(false)) {
    sessionStorage.setItem("aksi", "register");
    sessionStorage.setItem("nama", display.value.trim());
    sessionStorage.setItem("email", email.value.trim());
    window.location.href = "konfirmasi.html";
  }
});

// hapus tanda merah pas user mulai ngetik lagi
document.querySelectorAll("input").forEach(function (input) {
  input.addEventListener("input", function () {
    input.classList.remove("is-invalid");
  });
});
