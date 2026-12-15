(() => {
  "use strict";
  const root = document.documentElement;
  const oldSections = {
    "#about": "about.html", "#projects": "projects.html", "#github-projects": "projects.html#github-projects",
    "#stack": "skills.html", "#experience": "experience.html", "#contact": "contact.html",
    "#resilium": "projects.html#resilium", "#hybrid-cloud-dr": "projects.html#hybrid-cloud-dr",
    "#lamp-on-rhel": "projects.html#lamp-on-rhel", "#mini-servicios": "projects.html#mini-servicios",
    "#stock-flow": "projects.html#stock-flow", "#monitor-camaras": "projects.html#monitor-camaras"
  };
  if (root.dataset.page === "home" && Object.prototype.hasOwnProperty.call(oldSections, location.hash)) {
    location.replace(oldSections[location.hash]);
    return;
  }
  const readPreference = (key) => {
    try { return localStorage.getItem(key); }
    catch { return null; }
  };
  const savePreference = (key, value) => {
    try { localStorage.setItem(key, value); }
    catch { /* The site still works if storage is disabled. */ }
  };

  const translated = Array.from(document.querySelectorAll("[data-es]"), element => ({
    element,
    en: element.textContent,
    es: element.dataset.es
  }));
  const translatedLabels = Array.from(document.querySelectorAll("[data-es-label]"), element => ({
    element,
    en: element.getAttribute("aria-label"),
    es: element.dataset.esLabel
  }));
  const cvLink = document.getElementById("cv-link");
  // When the official public CVs are supplied, set their relative paths here.
  // Keep null while no document has been approved for publication.
  const cvFiles = { en: null, es: null };
  const languageButtons = document.querySelectorAll("[data-language]");
  const themeToggle = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let language = readPreference("portfolio-language") === "es" ? "es" : "en";
  let themePreference = readPreference("portfolio-theme");
  let theme = ["light", "dark"].includes(themePreference)
    ? themePreference
    : (media.matches ? "dark" : "light");

  function updateThemeLabel() {
    const label = language === "es"
      ? (theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro")
      : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }

  function setLanguage(next, persist = true) {
    language = next === "es" ? "es" : "en";
    root.lang = language;
    translated.forEach(({ element, en, es }) => { element.textContent = language === "es" ? es : en; });
    translatedLabels.forEach(({ element, en, es }) => {
      element.setAttribute("aria-label", language === "es" ? es : en);
    });
    languageButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    const cvFile = cvFiles[language];
    if (cvLink) {
      cvLink.hidden = !cvFile;
      if (cvFile) cvLink.href = cvFile;
      else cvLink.removeAttribute("href");
    }
    updateThemeLabel();
    if (persist) savePreference("portfolio-language", language);
  }

  function setTheme(next, persist = true) {
    theme = next === "dark" ? "dark" : "light";
    root.dataset.theme = theme;
    themeMeta.content = theme === "dark" ? "#181b19" : "#fcfcfb";
    updateThemeLabel();
    if (persist) {
      themePreference = theme;
      savePreference("portfolio-theme", theme);
    }
  }

  languageButtons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  themeToggle.addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark"));
  media.addEventListener?.("change", event => {
    if (!["light", "dark"].includes(themePreference)) setTheme(event.matches ? "dark" : "light", false);
  });

  setTheme(theme, false);
  setLanguage(language, false);
})();
