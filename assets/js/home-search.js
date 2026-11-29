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
      .toLowerCase()
      .trim();
  }

  function updateResources() {
    const query = normalize(input.value);
    let visible = 0;

    cards.forEach(card => {
      const haystack = normalize([
        card.innerText,
        card.dataset.search || "",
        card.getAttribute("href") || ""
      ].join(" "));

      const typeMatches =
        activeFilter === "all" ||
        card.dataset.resourceType === activeFilter;

      const textMatches =
        !query || haystack.includes(query);

      const show = typeMatches && textMatches;

      card.hidden = !show;

      if (show) visible++;
    });

    empty.style.display = visible ? "none" : "block";

    status.textContent =
      document.documentElement.lang === "fr"
          ? `${visible} ressource${visible === 1 ? "" : "s"} trouvée${visible === 1 ? "" : "s"}`
          : `${visible} resource${visible === 1 ? "" : "s"} found`;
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

  updateResources();
})();
