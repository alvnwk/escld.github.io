(() => {
  const searchInput = document.getElementById("member-search");
  const members = Array.from(document.querySelectorAll("[data-member]"));
  const count = document.getElementById("members-count");
  const emptyMessage = document.getElementById("members-empty");
  const clearButton = document.getElementById("clear-search");

  function filterMembers() {
    const query = (searchInput.value || "").trim().toLocaleLowerCase();
    let visibleCount = 0;

    members.forEach((member) => {
      const searchableText = (
        (member.dataset.search || "") + " " + member.textContent
      ).toLocaleLowerCase();
      const matches = searchableText.includes(query);
      member.hidden = !matches;
      if (matches) visibleCount++;
    });

    const fr = document.documentElement.lang === "fr";
    count.textContent = `${visibleCount} ${fr ? "profil" : "profile"}${visibleCount === 1 ? "" : "s"}`;
    emptyMessage.hidden = visibleCount !== 0;
    clearButton.hidden = query.length === 0;
  }

  searchInput.addEventListener("input", filterMembers);
  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    filterMembers();
    searchInput.focus();
  });
})();
