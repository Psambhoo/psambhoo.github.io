(() => {
  "use strict";
  const select = document.getElementById("demo-bill");
  const toggle = document.getElementById("demo-toggle");
  const log = document.getElementById("demo-log");
  if (!select || !toggle || !log) return;
  const samples = {
    mobility: { previous:"Introduced", current:"Referred to committee", detail:"The review report flags a status change. Existing analyst notes remain untouched." },
    ai: { previous:"Original text", current:"Amended text", detail:"The report identifies a new text version for human review; it does not replace the analyst's policy assessment." }
  };
  function update(){
    const sample = samples[select.value];
    document.getElementById("demo-prev").textContent = sample.previous;
    document.getElementById("demo-current").textContent = sample.current;
    document.getElementById("demo-detail").textContent = sample.detail;
  }
  select.addEventListener("change",update);
  toggle.addEventListener("click",()=>{
    log.hidden = !log.hidden;
    toggle.setAttribute("aria-expanded",String(!log.hidden));
    toggle.firstChild.textContent = log.hidden ? "See change log " : "Hide change log ";
  });
  update();
})();
