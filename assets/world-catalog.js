(() => {
  "use strict";
  const filters = document.querySelector("[data-world-filters]");
  if (!filters) return;
  const query = filters.querySelector("[data-world-query]");
  const access = filters.querySelector("[data-world-access]");
  const style = filters.querySelector("[data-world-style]");
  const count = filters.querySelector("[data-world-count]");
  const worlds = [...document.querySelectorAll("[data-world]")];
  const chapters = [...document.querySelectorAll("[data-world-chapter]")];
  const empty = document.querySelector("[data-world-empty]");
  function update() {
    const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const world of worlds) {
      const match = (!access.value || world.dataset.access === access.value)
        && (!style.value || world.dataset.style === style.value)
        && terms.every(term => world.dataset.search.includes(term));
      world.hidden = !match;
      if (match) shown++;
    }
    for (const chapter of chapters) {
      chapter.hidden = !chapter.querySelector("[data-world]:not([hidden])");
      const link = document.querySelector('.native-chapter-nav a[href="#' + chapter.id + '"]');
      if (link) link.hidden = chapter.hidden;
    }
    empty.hidden = shown !== 0;
    count.textContent = shown + " of " + worlds.length + " worlds";
  }
  query.addEventListener("input", update);
  access.addEventListener("change", update);
  style.addEventListener("change", update);
  filters.querySelector("[data-world-clear]").addEventListener("click", () => {
    query.value = ""; access.value = ""; style.value = ""; update(); query.focus();
  });
  filters.hidden = false;
  update();
})();
