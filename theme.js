(() => {
  "use strict";
  const key = "prasad-color-theme";
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let saved = null;
  try {
    const value = localStorage.getItem(key);
    if (value === "light" || value === "dark") saved = value;
  } catch {}
  let theme = saved || (system.matches ? "dark" : "light");
  function apply(next) {
    theme = next;
    root.dataset.theme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = next === "dark" ? "#141518" : "#fafaf9";
    const button = document.getElementById("theme-toggle");
    if (!button) return;
    const dark = next === "dark";
    button.textContent = dark ? "☀ Light" : "☾ Dark";
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    button.hidden = false;
  }
  apply(theme);
  document.addEventListener("DOMContentLoaded", () => {
    apply(theme);
    const button = document.getElementById("theme-toggle");
    button?.addEventListener("click", () => {
      saved = theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(key, saved); } catch {}
      apply(saved);
    });
  });
  const followSystem = event => { if (!saved) apply(event.matches ? "dark" : "light"); };
  if (system.addEventListener) system.addEventListener("change", followSystem);
  else if (system.addListener) system.addListener(followSystem);
})();

