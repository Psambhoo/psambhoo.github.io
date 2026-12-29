(() => {
  "use strict";
  const config = window.NEWSLETTER || {};
  const writing = window.WRITING || {};

  function safeUrl(value, externalOnly = false) {
    if (typeof value !== "string" || !value.trim()) return null;
    const clean = value.trim();
    if (clean.startsWith("https://")) {
      try {
        const url = new URL(clean);
        return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
      } catch { return null; }
    }
    if (externalOnly || clean.startsWith("//") || clean.includes("\\") || clean.startsWith("/") || /[:?#]/.test(clean)) return null;
    return /^(?:\.\/)?[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_.-]+)*\.(?:html?)$/.test(clean)
      && !clean.split("/").includes("..") ? clean : null;
  }

  function make(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  }
  const format = new Intl.DateTimeFormat("en-US", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC"
  });
  function validEntry(item) {
    if (!item || typeof item.title !== "string" || !item.title.trim() ||
      !safeUrl(item.url) || typeof item.date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) return false;
    const date = new Date(item.date + "T00:00:00Z");
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === item.date;
  }
  function renderList(listId, countId, entries, noun, meta) {
    const list = document.getElementById(listId);
    if (!list) return;
    const sorted = (Array.isArray(entries) ? entries : []).filter(validEntry)
      .sort((a, b) => b.date.localeCompare(a.date));
    if (!sorted.length) return;
    list.replaceChildren();
    sorted.forEach(item => {
      const row = make("article", "article-row");
      const date = make("time", "", format.format(new Date(item.date + "T00:00:00Z")));
      date.setAttribute("datetime", item.date);
      const detail = make("div");
      const link = make("a", "", item.title);
      link.href = safeUrl(item.url);
      if (link.href.startsWith("https://")) {
        const arrow = make("span", "external-arrow", " ↗");
        arrow.setAttribute("aria-hidden", "true");
        link.append(arrow);
      }
      detail.append(link);
      const label = meta(item);
      if (label) detail.append(make("p", "article-meta", label));
      row.append(date, detail);
      list.append(row);
    });
    const counter = countId && document.getElementById(countId);
    if (counter) counter.textContent = sorted.length + " " + noun + (sorted.length === 1 ? "" : "s");
  }

  const signup = safeUrl(config.signupUrl, true);
  const button = document.getElementById("subscribe-link");
  if (button && signup) {
    button.href = signup;
    button.hidden = false;
    document.getElementById("signup-pending").hidden = true;
    document.getElementById("signup-note").textContent = "The newsletter provider handles registration and unsubscribing.";
  }
  renderList("reporting-list", "reporting-count", writing.reporting, "article", item =>
    item.coauthor ? "With " + item.coauthor : "By Prasad Sambhoo");
  renderList("essay-list", null, writing.essays, "essay", item => item.publication || "");
  renderList("issue-list", "issue-count", config.issues, "issue", item =>
    typeof item.description === "string" ? item.description : "");
})();
