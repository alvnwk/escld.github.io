(() => {
  const search = document.getElementById("pub-search");
  const council = document.getElementById("pub-council");
  const count = document.getElementById("pub-count");
  const empty = document.getElementById("pub-empty");
  const cards = Array.from(document.querySelectorAll(".publication-grid [data-publication]"));
  const normalize = (value) => (value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

  // Pre-select a council from the address, e.g. publications.html?council=constitutional-law
  const requested = new URLSearchParams(location.search).get("council");
  if (requested && [...council.options].some((option) => option.value === requested)) council.value = requested;

  function update() {
    const term = normalize(search.value);
    let visible = 0;
    cards.forEach((card) => {
      const match = (council.value === "all" || card.dataset.council === council.value)
        && (term === "" || normalize(card.textContent).includes(term));
      card.hidden = !match;
      if (match) visible += 1;
    });
    count.textContent = `${visible} ${visible === 1 ? "publication" : "publications"}`;
    empty.style.display = visible === 0 ? "block" : "none";
  }

  search.addEventListener("input", update);
  council.addEventListener("change", update);
  update();
})();
