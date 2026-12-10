"use strict";

const filterPanel = document.querySelector("[data-project-filter]");

if (filterPanel) {
  const input = document.querySelector("#project-filter");
  const clearButton = document.querySelector("[data-clear-filter]");
  const noResults = document.querySelector("[data-no-results]");
  const cards = Array.from(document.querySelectorAll("[data-project-title]"));

  function updateProjects() {
    const query = input.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.dataset.projectTitle.toLocaleLowerCase();
      const matches = title.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    clearButton.disabled = query.length === 0;
    noResults.hidden = visibleCount > 0;
  }

  input.addEventListener("input", updateProjects);
  clearButton.addEventListener("click", () => {
    input.value = "";
    updateProjects();
    input.focus();
  });

  filterPanel.hidden = false;
  updateProjects();
}
