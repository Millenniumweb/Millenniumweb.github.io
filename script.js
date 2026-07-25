// Social Links Config
const socialConfig = {
    links: [
        { name: "Instagram", url: "https://instagram.com/millennium_web.official", enabled: true },
        { name: "LinkedIn", url: "https://linkedin.com/in/yourhandle", enabled: false },
        { name: "Email Us", url: "mailto:Millenniumweb78@gmail.com", enabled: true },   
        { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61592311416303", enabled: true }]
};

document.addEventListener("DOMContentLoaded", () => {
    initLanguageToggle();
    initThemeToggle();
    initModal();
});

/* --- LANGUAGE TOGGLE (EN / AR) --- */
function initLanguageToggle() {
    const langBtn = document.getElementById("langToggleBtn");
    
    // Check saved language or default to English
    let currentLang = localStorage.getItem("lang") || "en";
    applyLanguage(currentLang);

    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "ar" : "en";
        applyLanguage(currentLang);
        localStorage.setItem("lang", currentLang);
    });
}

function applyLanguage(lang) {
    const htmlElement = document.documentElement;
    const langBtn = document.getElementById("langToggleBtn");
    
    // Set Direction and Lang Attributes
    htmlElement.setAttribute("lang", lang);
    htmlElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    
    // Update button text
    langBtn.textContent = lang === "en" ? "عربي" : "English";

    // Loop through all elements with data-en and data-ar attributes
    const translatableElements = document.querySelectorAll("[data-en][data-ar]");
    translatableElements.forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });
}

/* --- THEME TOGGLE (Light / Dark) --- */
function initThemeToggle() {
    const themeBtn = document.getElementById("themeToggleBtn");
    const themeIcon = themeBtn.querySelector(".theme-icon");
    
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeIcon.textContent = savedTheme === "light" ? "☀️" : "🌙";

    themeBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        themeIcon.textContent = newTheme === "light" ? "☀️" : "🌙";
    });
}

/* --- MODAL LOGIC --- */
function initModal() {
    const modal = document.getElementById("contactModal");
    const closeBtn = document.getElementById("closeModalBtn");
    const socialGrid = document.getElementById("socialGrid");
    const openBtns = document.querySelectorAll(".open-modal-btn");

    // Populate buttons
    socialGrid.innerHTML = "";
    socialConfig.links.forEach(link => {
        if (link.enabled) {
            const a = document.createElement("a");
            a.href = link.url;
            a.className = "social-btn";
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            
            // Text adjusts slightly depending on RTL/LTR layout automatically due to flexbox
            a.innerHTML = `<span>${link.name}</span> <span style="color:var(--text-muted)">→</span>`;
            socialGrid.appendChild(a);
        }
    });

    openBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            modal.classList.add("active");
        });
    });

    closeBtn.addEventListener("click", () => modal.classList.remove("active"));
    
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    });
}
