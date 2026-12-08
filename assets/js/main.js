// jalanin kode pas seluruh halaman HTML sudah selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    // buat buka/tutup menu navigasi di tampilan HP
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }

    // ambil semua tombol toggle dark mode (desktop & mobile)
    const themeToggleButtons = document.querySelectorAll("[data-theme-toggle]");
    const root = document.documentElement;

    // pasang atau lepas class dark di tag <html> dan ubah teks tombolnya
    function applyTheme(isDark) {
        root.classList.toggle("dark", isDark);
        themeToggleButtons.forEach((btn) => {
            btn.textContent = isDark ? "Light" : "Dark";
            btn.setAttribute("aria-pressed", String(isDark));
        });
    }

    // ngecek tema yang terakhir disimpan di localStorage
    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme === "dark");

    // simpan pilihan tema setiap kali tombol dark mode diklik
    themeToggleButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const isDark = !root.classList.contains("dark");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            applyTheme(isDark);
        });
    });
});
