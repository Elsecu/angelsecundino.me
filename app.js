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

  // Mobile navigation stays in one horizontal, touch-scrollable row.
  // On page changes, keep the current page visible without scrolling the body.
  function setupMobileNavigation() {
    const nav = document.querySelector(".site-nav");
    if (!nav) return;
    const current = nav.querySelector('[aria-current="page"]');
    if (!current) return;
    const narrow = window.matchMedia("(max-width: 760px)");
    const keepCurrentVisible = () => {
      if (!narrow.matches || nav.scrollWidth <= nav.clientWidth) return;
      const viewport = nav.getBoundingClientRect();
      const item = current.getBoundingClientRect();
      const inset = 5;
      if (item.left < viewport.left + inset) {
        nav.scrollLeft += item.left - viewport.left - inset;
      } else if (item.right > viewport.right - inset) {
        nav.scrollLeft += item.right - viewport.right + inset;
      }
    };
    const schedule = () => {
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(keepCurrentVisible);
      } else {
        keepCurrentVisible();
      }
    };
    schedule();
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("pageshow", schedule);
    languageButtons.forEach(button => button.addEventListener("click", schedule));
  }
  setupMobileNavigation();

  // Native dialog keeps project screenshots in the current tab. If the
  // browser has no dialog support, the ordinary image links remain usable.
  function setupProjectLightbox() {
    const dialog = document.getElementById("project-lightbox");
    if (!dialog || typeof dialog.showModal !== "function") return;
    const title = document.getElementById("lightbox-title");
    const image = document.getElementById("lightbox-image");
    const stage = document.getElementById("lightbox-stage");
    const zoomButton = document.getElementById("lightbox-zoom");
    const zoomLabel = document.getElementById("lightbox-zoom-label");
    const closeButton = document.getElementById("lightbox-close");
    if (!title || !image || !stage || !zoomButton || !zoomLabel || !closeButton) return;
    let opener = null;

    function setZoom(zoomed) {
      stage.classList.toggle("is-zoomed", zoomed);
      zoomButton.setAttribute("aria-pressed", String(zoomed));
      zoomLabel.textContent = language === "es"
        ? (zoomed ? "Ajustar" : "Ampliar")
        : (zoomed ? "Fit" : "Zoom");
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }

    document.querySelectorAll(".project-cover-link").forEach(link => {
      link.addEventListener("click", event => {
        // Respect explicit modified clicks and assistive technology.
        if (event.defaultPrevented || event.button > 0 || event.metaKey ||
            event.ctrlKey || event.shiftKey || event.altKey || dialog.open) return;
        const source = link.getAttribute("href");
        if (!source) return;
        const project = link.closest(".project-card");
        const projectTitle = project?.querySelector("h3")?.textContent?.trim();
        title.textContent = projectTitle || (language === "es" ? "Imagen del proyecto" : "Project image");
        image.alt = language === "es" ? (link.dataset.imageEs || title.textContent)
                                      : (link.dataset.imageEn || title.textContent);
        image.src = source;
        image.hidden = false;
        setZoom(false);
        try {
          dialog.showModal();
        } catch (_) {
          image.hidden = true;
          image.removeAttribute("src");
          return;
        }
        event.preventDefault();
        opener = link;
        root.classList.add("lightbox-open");
        closeButton.focus({ preventScroll: true });
      });
    });
    zoomButton.addEventListener("click", () => {
      setZoom(zoomButton.getAttribute("aria-pressed") !== "true");
    });
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
    // The native Escape/cancel behavior closes the dialog, too. All close
    // paths restore scrolling and keyboard focus to the original cover.
    dialog.addEventListener("close", () => {
      root.classList.remove("lightbox-open");
      image.hidden = true;
      image.removeAttribute("src");
      setZoom(false);
      if (opener) opener.focus({ preventScroll: true });
      opener = null;
    });
  }
  setupProjectLightbox();

  // Enhance the content with a short reveal when it comes into view.
  // The unenhanced site remains fully visible when JS or IntersectionObserver
  // is unavailable, or when the visitor prefers reduced motion.
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  function setupReveals() {
    if (motionPreference.matches || typeof IntersectionObserver !== "function") return;
    const elements = document.querySelectorAll(
      ".section-heading, .about-story, .about-direction, .work-row, .project-card, " +
      ".repo-card, .stack-card, .timeline-item, .credential-group, .resource-link, " +
      ".contact-links a, .home-note"
    );
    const pending = new Set();
    const reveal = (element) => {
      element.classList.remove("reveal-pending");
      element.classList.add("reveal-visible");
      pending.delete(element);
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) reveal(target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

    elements.forEach((element, index) => {
      // Animate items on entry, but never conceal anything already visible,
      // including a directly linked project on load.
      const rect = element.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top < window.innerHeight) {
        if (rect.bottom > 0) {
          element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
          element.classList.add("reveal-visible");
        }
        return;
      }
      pending.add(element);
      element.classList.add("reveal-pending");
      element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
      observer.observe(element);
      element.addEventListener("focusin", () => {
        if (pending.has(element)) reveal(element);
      }, { once: true });
    });
    motionPreference.addEventListener?.("change", (event) => {
      if (event.matches) {
        pending.forEach(element => {
          element.classList.remove("reveal-pending");
          observer.unobserve(element);
        });
        pending.clear();
        observer.disconnect();
      }
    });
    // Also restore any pending content when the viewport is resized.
    window.addEventListener("resize", () => {
      pending.forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight) reveal(element);
      });
    }, { passive: true });
  }
  setupReveals();

  // Lightweight reading progress; only a single update per animation frame.
  // The CSS indicator is hidden by default and does not intercept clicks.
  const readingProgress = document.querySelector(".reading-progress");
  if (readingProgress && typeof window.requestAnimationFrame === "function") {
    let frameRequested = false;
    const refreshProgress = () => {
      const scrollable = Math.max(0, root.scrollHeight - window.innerHeight);
      const progress = scrollable > 0
        ? Math.max(0, Math.min(1, window.scrollY / scrollable))
        : 0;
      readingProgress.style.setProperty("--reading-progress", progress.toFixed(4));
      frameRequested = false;
    };
    const queueProgress = () => {
      if (!frameRequested) {
        frameRequested = true;
        window.requestAnimationFrame(refreshProgress);
      }
    };
    window.addEventListener("scroll", queueProgress, { passive: true });
    window.addEventListener("resize", queueProgress, { passive: true });
    window.addEventListener("pageshow", queueProgress);
    document.addEventListener("toggle", queueProgress, true);
    // Language changes can alter the page height.
    languageButtons.forEach(button => button.addEventListener("click", queueProgress));
    refreshProgress();
  }
})();
