(() => {
  "use strict";
  const root = document.querySelector("[data-puppy-filters]");
  if (root) {
    const get = name => root.querySelector("[data-puppy-" + name + "]");
    const query = get("query"), access = get("access"), count = get("count"), clear = get("clear");
    const cards = [...document.querySelectorAll("[data-puppy]")];
    const chapters = [...document.querySelectorAll("[data-puppy-chapter]")];
    const empty = document.querySelector("[data-puppy-empty]");
    if (query && access && count && clear && empty) {
      const preset = new URLSearchParams(location.search).get("access");
      if (preset === "free" || preset === "full") access.value = preset;
      function update() {
        const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        let visible = 0;
        for (const card of cards) {
          const match = (!access.value || card.dataset.access === access.value) && words.every(word => /^\d{1,2}$/.test(word) ? Number(word) === Number(card.dataset.number) : card.dataset.search.includes(word));
          card.hidden = !match;
          if (match) visible++;
        }
        for (const chapter of chapters) {
          chapter.hidden = !chapter.querySelector("[data-puppy]:not([hidden])");
          const link = document.querySelector('.puppy-chapter-nav a[href="#' + chapter.id + '"]');
          if (link) link.hidden = chapter.hidden;
        }
        empty.hidden = visible !== 0;
        count.textContent = visible + " of " + cards.length + " puppies";
      }
      function reset() {
        query.value = ""; access.value = "";
        try { history.replaceState(history.state, "", location.pathname + location.hash); } catch {}
        update();
      }
      function revealHash() {
        const id = location.hash.slice(1);
        if (!/^puppy-\d{2}$/.test(id)) return;
        const target = document.getElementById(id);
        if (target?.hidden) {
          reset();
          requestAnimationFrame(() => target.scrollIntoView({block:"start"}));
        }
      }
      query.addEventListener("input", update);
      access.addEventListener("change", update);
      clear.addEventListener("click", () => { reset(); query.focus(); });
      window.addEventListener("hashchange", revealHash);
      root.hidden = false; update(); revealHash();
    }
  }
  const controls = document.querySelector("[data-pose-buttons]");
  const gallery = document.querySelector("[data-pose-gallery]");
  if (controls && gallery) {
    const buttons = [...controls.querySelectorAll("[data-pose-button]")];
    const panels = [...gallery.querySelectorAll("[data-pose]")];
    function select(pose) {
      if (!panels.some(panel => panel.dataset.pose === pose)) return;
      for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.poseButton === pose));
      for (const panel of panels) panel.hidden = panel.dataset.pose !== pose;
    }
    for (const b of buttons) b.addEventListener("click", () => select(b.dataset.poseButton));
    if (buttons.length && panels.length) { controls.hidden = false; gallery.classList.add("puppy-pose-active"); select(buttons[0].dataset.poseButton); }
  }
  const bond = document.querySelector("[data-bond]");
  if (bond) {
    const clears = bond.querySelector("[data-bond-clears]"), three = bond.querySelector("[data-bond-three]"), result = bond.querySelector("[data-bond-result]"), reset = bond.querySelector("[data-bond-reset]");
    if (!clears || !three || !result || !reset) return;
    const clamp = (value, max) => Math.min(max, Math.max(0, Math.floor(Number(value) || 0)));
    const thresholds = [0,2,5,9,14];
    function update(normalize = false) {
      const total = clamp(clears.value, 1000), bonus = clamp(three.value, total);
      three.max = String(total);
      if (normalize) { clears.value = String(total); three.value = String(bonus); }
      else if (Number(three.value) > total) three.value = String(bonus);
      const points = total + bonus;
      const level = thresholds.filter(t => points >= t).length;
      result.textContent = points + (points === 1 ? " point" : " points") + " · Bond level " + level + " of 5";
    }
    for (const field of [clears,three]) { field.addEventListener("input",()=>update()); field.addEventListener("change",()=>update(true)); }
    reset.addEventListener("click",()=>{clears.value="0";three.value="0";update(true);clears.focus();});
    bond.hidden = false; update(true);
  }
})();
