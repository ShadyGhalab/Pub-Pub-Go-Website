(() => {
  "use strict";
  const filters = document.querySelector("[data-world-filters]");
  if (!filters) return;
  const get = name => filters.querySelector("[data-world-" + name + "]");
  const query = get("query"), access = get("access"), style = get("style");
  const duration = get("duration"), photos = get("photos"), special = get("special"), count = get("count");
  const worlds = [...document.querySelectorAll("[data-world]")];
  const chapters = [...document.querySelectorAll("[data-world-chapter]")];
  const empty = document.querySelector("[data-world-empty]");
  if (![query, access, style, duration, photos, special, count, empty].every(Boolean)) return;

  // Only predefined filters are read from the URL; search text is not stored or transmitted.
  const params = new URLSearchParams(location.search);
  function preset(select, value) {
    if ([...select.options].some(option => option.value === value)) select.value = value;
  }
  preset(access, params.get("access"));
  preset(style, params.get("style"));
  preset(duration, params.get("duration"));
  photos.checked = params.get("photos") === "1";
  special.checked = params.get("special") === "1";

  function update() {
    const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0, secondsTotal = 0, freeCount = 0;
    for (const world of worlds) {
      const seconds = Number(world.dataset.seconds);
      const numeric = term => /^\d{1,2}$/.test(term) ? Number(term) === Number(world.id.slice(6)) : world.dataset.search.includes(term);
      const match = (!access.value || world.dataset.access === access.value)
        && (!style.value || world.dataset.style === style.value)
        && (!duration.value || (duration.value === "short" ? seconds <= 120 : seconds > 120))
        && (!photos.checked || world.dataset.photo === "yes")
        && (!special.checked || world.dataset.special === "yes")
        && terms.every(numeric);
      world.hidden = !match;
      if (match) { shown++; secondsTotal += seconds; if (world.dataset.access === "free") freeCount++; }
    }
    for (const chapter of chapters) {
      chapter.hidden = !chapter.querySelector("[data-world]:not([hidden])");
      const link = document.querySelector('.native-chapter-nav a[href="#' + chapter.id + '"]');
      if (link) link.hidden = chapter.hidden;
    }
    empty.hidden = shown !== 0;
    count.textContent = shown + " of " + worlds.length + " worlds · " + freeCount + " free · " + Math.floor(secondsTotal / 60) + "m " + String(secondsTotal % 60).padStart(2, "0") + "s combined base course time";
  }
  function clear() {
    query.value = ""; access.value = ""; style.value = ""; duration.value = ""; photos.checked = false; special.checked = false;
    update();
    try { history.replaceState(history.state, "", location.pathname + location.hash); } catch {}
  }
  function revealHash() {
    const id = location.hash.slice(1);
    if (!/^world-\d{2}$/.test(id)) return;
    const target = document.getElementById(id);
    if (target?.hidden) {
      clear();
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
  }
  query.addEventListener("input", update);
  for (const control of [access, style, duration, photos, special]) control.addEventListener("change", update);
  get("clear").addEventListener("click", () => { clear(); query.focus(); });
  window.addEventListener("hashchange", revealHash);
  filters.hidden = false;
  update();
  revealHash();
})();
