// Topic filter buttons for the Writing page.
// Without JavaScript, no buttons appear and every card stays visible.
(() => {
  "use strict";
  const list = document.getElementById("reporting-list");
  const counter = document.getElementById("reporting-count");
  if (!list) return;

  const cards = Array.from(list.querySelectorAll(".article-card"));
  const topicOf = card => card.querySelector(".card-topic")?.textContent.trim() || "";

  // Count each topic in the order it first appears on the page.
  const counts = new Map();
  cards.forEach(card => {
    const topic = topicOf(card);
    if (topic) counts.set(topic, (counts.get(topic) || 0) + 1);
  });
  if (counts.size < 2) return;

  const group = document.createElement("div");
  group.className = "topic-filters";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "Filter articles by topic");

  function makeButton(label, count) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button";
    button.dataset.topic = label;
    button.setAttribute("aria-pressed", "false");
    button.append(label + " ");
    const number = document.createElement("span");
    number.className = "filter-count";
    number.setAttribute("aria-hidden", "true");
    number.textContent = count;
    button.append(number);
    return button;
  }

  const buttons = [makeButton("All", cards.length)];
  counts.forEach((count, topic) => buttons.push(makeButton(topic, count)));
  buttons.forEach(button => group.append(button));
  list.before(group);

  if (counter) {
    counter.setAttribute("aria-live", "polite");
    counter.setAttribute("aria-atomic", "true");
  }

  function show(topic) {
    let shown = 0;
    cards.forEach(card => {
      const match = topic === "All" || topicOf(card) === topic;
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.topic === topic));
    });
    if (counter) {
      counter.textContent = topic === "All"
        ? `${cards.length} articles`
        : `${shown} of ${cards.length} articles`;
    }
  }

  group.addEventListener("click", event => {
    const button = event.target.closest(".filter-button");
    if (button) show(button.dataset.topic);
  });

  show("All");
})();
