(function () {
  "use strict";

  const html = document.documentElement;
  html.classList.add("js");

  function setupTheme() {
    const toggle = document.getElementById("theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    let saved = null;
    try { saved = localStorage.getItem("portfolio-theme"); } catch (_) {}

    const apply = (theme) => {
      html.setAttribute("data-theme", theme);
      if (themeColor) themeColor.setAttribute("content", theme === "light" ? "#f4f7f9" : "#0b1118");
      if (toggle) {
        toggle.setAttribute("aria-pressed", String(theme === "light"));
        toggle.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
      }
    };

    apply(saved === "light" ? "light" : "dark");

    if (toggle) {
      toggle.addEventListener("click", () => {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next);
        try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
      });
    }
  }

  function setupNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    const setOpen = (open, returnFocus) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      if (!open && returnFocus) toggle.focus();
    };

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false, true);
    });
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
  }

  function setupReveal() {
    const targets = document.querySelectorAll(".reveal");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "120px 0px 120px 0px", threshold: 0.01 }
    );
    targets.forEach((el) => observer.observe(el));
    document.addEventListener("focusin", (e) => {
      const section = e.target.closest(".reveal");
      if (section) section.classList.add("is-visible");
    });
  }

  function setupDemo() {
    const panel = document.getElementById("demo-panel");
    const pauseBtn = document.getElementById("demo-pause");
    if (!panel) return;

    const stages = Array.from(panel.querySelectorAll(".stage"));
    const rows = Array.from(panel.querySelectorAll(".demo-row"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let step = 0;
    let paused = reduced;
    let timer = null;

    const update = () => {
      stages.forEach((s, i) => s.classList.toggle("is-active", i === step % stages.length));
      rows.forEach((r, i) => r.classList.toggle("is-active", i === Math.floor(step / 2) % rows.length));
      step += 1;
    };

    const start = () => {
      if (timer || paused || document.hidden) return;
      timer = window.setInterval(update, 1800);
    };
    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };

    if (pauseBtn) {
      if (reduced) {
        pauseBtn.textContent = "Static";
        pauseBtn.setAttribute("aria-label", "Demo animation disabled by reduced motion preference");
        pauseBtn.disabled = true;
      } else {
        pauseBtn.addEventListener("click", () => {
          paused = !paused;
          pauseBtn.textContent = paused ? "Play" : "Pause";
          pauseBtn.setAttribute("aria-label", paused ? "Play demo animation" : "Pause demo animation");
          paused ? stop() : start();
        });
      }
    }

    panel.addEventListener("mouseenter", stop);
    panel.addEventListener("mouseleave", start);
    panel.addEventListener("focusin", stop);
    panel.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    start();
  }

  setupTheme();
  setupNav();
  setupReveal();
  setupDemo();
})();
