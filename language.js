
(() => {
  const translations = {
    fa: {
      "nav-home": "صفحه اصلی",
      "nav-tutorials": "آموزش‌ها",
      "nav-news": "اخبار",
      "nav-games": "گالری بازی‌ها",
      "nav-controller": "دسته",
      "nav-console": "کنسول",
      "nav-opl": "آموزش OPL",
      "nav-downloads": "دانلودها",
      "nav-about": "درباره ما",
      "language-label": "🇬🇧 English",
      "footer-created": "ساخته شده توسط Parham"
    },

    en: {
      "nav-home": "Home",
      "nav-tutorials": "Tutorials",
      "nav-news": "News",
      "nav-games": "Games Gallery",
      "nav-controller": "Controller",
      "nav-console": "Console",
      "nav-opl": "OPL Guide",
      "nav-downloads": "Downloads",
      "nav-about": "About Us",
      "language-label": "🇮🇷 فارسی",
      "footer-created": "Created by Parham"
    }
  };

  function applyLanguage(language) {
    const lang = language === "en" ? "en" : "fa";

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

    document.body.classList.toggle("english-mode", lang === "en");

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;

      if (translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll("[data-language-button]").forEach(button => {
      button.textContent = translations[lang]["language-label"];
    });

    localStorage.setItem("prm-language", lang);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const savedLanguage = localStorage.getItem("prm-language") || "fa";

    document.querySelectorAll("[data-language-button]").forEach(button => {
      button.addEventListener("click", () => {
        const currentLanguage = document.documentElement.lang || "fa";
        applyLanguage(currentLanguage === "fa" ? "en" : "fa");
      });
    });

    applyLanguage(savedLanguage);
  });

  window.PRMChangeLanguage = applyLanguage;
})();
