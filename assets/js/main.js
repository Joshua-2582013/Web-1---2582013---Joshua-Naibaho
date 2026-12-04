document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }

    const themeToggleButtons = document.querySelectorAll("[data-theme-toggle]");
    const root = document.documentElement;

    function applyTheme(isDark) {
        root.classList.toggle("dark", isDark);
        themeToggleButtons.forEach((btn) => {
            btn.textContent = isDark ? "Light" : "Dark";
            btn.setAttribute("aria-pressed", String(isDark));
        });
    }

    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme === "dark");

    themeToggleButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const isDark = !root.classList.contains("dark");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            applyTheme(isDark);
        });
    });
});
