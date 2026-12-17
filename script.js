document.addEventListener("DOMContentLoaded", function () {
  var filterButtons = document.querySelectorAll(".filter-btn");
  var searchInput = document.getElementById("searchInput");
  var cards = document.querySelectorAll(".program-card");
  var resultCount = document.getElementById("resultCount");
  var emptyState = document.getElementById("emptyState");

  var activeFilter = "all";

  function updateCards() {
    var query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    var visible = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute("data-category") || "";
      var searchText = (card.getAttribute("data-search") || "").toLowerCase();
      var titleText = (card.querySelector("h3")?.textContent || "").toLowerCase();

      var matchesCategory = activeFilter === "all" || category === activeFilter;
      var matchesQuery =
        query === "" ||
        searchText.indexOf(query) !== -1 ||
        titleText.indexOf(query) !== -1;

      if (matchesCategory && matchesQuery) {
        card.style.display = "flex";
        visible += 1;
      } else {
        card.style.display = "none";
      }
    });

    if (resultCount) {
      resultCount.textContent = visible + " of " + cards.length + " shown";
    }

    if (emptyState) {
      emptyState.hidden = visible > 0;
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (item) {
        item.classList.remove("active");
      });
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter") || "all";
      updateCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", updateCards);
  }

  updateCards();
});
