const datauser = [
    {
        username: "acok",
        password: "acok ganteng",
        nama: "Sebastian Acok",
        role: "mahasiswa"
    },
    {
        username: "budi",
        password: "budi ganteng",
        nama: "Budi Hartono",
        role: "admin"
    },
    {
        username: "siti",
        password: "siti cantik",
        nama: "Siti Kampas Kopling",
        role: "dosen"
    }
];


const formlogin = document.getElementById("formlogin");
const pesan = document.querySelector(".pesan");


if (formlogin) {
    formlogin.addEventListener("submit", function (event) {
        event.preventDefault();

        const inputusername = document.getElementById("username").value.trim();
        const inputpassword = document.getElementById("password").value;

        
        const cekuser = datauser.find(function (user) {
            return user.username === inputusername &&
                   user.password === inputpassword;
        });

        if (cekuser) {
            sessionStorage.setItem("namaLogin", cekuser.nama);
            sessionStorage.setItem("roleLogin", cekuser.role);

            pesan.textContent = "Login berhasil. Mengalihkan ke halaman utama...";
            pesan.className = "pesan success";

            setTimeout(function () {
                window.location.href = "index.html";
            }, 700);

        } else {
            pesan.textContent = "Username atau password yang Anda masukkan salah.";
            pesan.className = "pesan error";
        }
    });
}


const loginWelcome = document.getElementById("loginWelcome");
const loginLink = document.getElementById("loginLink");
const namaLogin = sessionStorage.getItem("namaLogin");

if (loginWelcome && namaLogin) {
    const roleLogin = sessionStorage.getItem("roleLogin");

    loginWelcome.textContent =
        "Selamat datang, " + namaLogin + " (" + roleLogin + ").";
}


if (loginLink && namaLogin) {
    loginLink.textContent = "Keluar";
    loginLink.href = "#";

    loginLink.addEventListener("click", function (event) {
        event.preventDefault();

        sessionStorage.removeItem("namaLogin");
        sessionStorage.removeItem("roleLogin");

        window.location.href = "index.html";
    });
}


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");

        const menuTerbuka = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", menuTerbuka);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


const tahun = document.getElementById("tahun");

if (tahun) {
    tahun.textContent = new Date().getFullYear();
}