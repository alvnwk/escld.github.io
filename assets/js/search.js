(() => {
  const input = document.getElementById("resourceSearch");

  const cards = [
    ...document.querySelectorAll(".resource-card")
  ];

  const buttons = [
    ...document.querySelectorAll(".resource-filter")
  ];

  const empty = document.getElementById("resourceEmpty");
  const status = document.getElementById("resourceStatus");

  if (!input || !cards.length) return;

  let activeFilter = "all";

  function normalize(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, " ")
      .toLowerCase()
      .trim();
  }

  function updateResources() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let visible = 0;

    cards.forEach(card => {
      const haystack = normalize(card.textContent + " " + (card.dataset.search || ""));

      const typeMatches =
        activeFilter === "all" ||
        card.dataset.resourceType === activeFilter;

      const textMatches = words.every(word => haystack.includes(word));

      const show = typeMatches && textMatches;

      card.hidden = !show;

      if (show) visible++;
    });

    empty.style.display = visible ? "none" : "block";

    status.textContent =
      document.documentElement.lang === "fr"
          ? `${visible} résultat${visible > 1 ? "s" : ""}`
          : `${visible} result${visible === 1 ? "" : "s"}`;
  }

  input.addEventListener("input", updateResources);

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.resourceFilter;

      buttons.forEach(item => {
        const selected = item === button;

        item.classList.toggle("active", selected);

        item.setAttribute(
          "aria-pressed",
          String(selected)
        );
      });

      updateResources();
    });
  });

  // The search can be opened with a word already filled in: /search/?q=litigation
  input.value = new URLSearchParams(location.search).get("q") || "";
  updateResources();
})();
