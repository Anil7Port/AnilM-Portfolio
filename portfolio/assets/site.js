/* Maya Chen — site interactions.
   Small, dependency-free enhancements: sticky header state, the mobile
   navigation, and the blog's search + category filters. Everything works
   as plain links and content without JavaScript. */
(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");

  // A hairline appears under the header once the page has moved.
  if (header) {
    const setHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    setHeaderState();
    window.addEventListener("scroll", setHeaderState, { passive: true });
  }

  // Mobile navigation.
  if (navToggle && mobileMenu) {
    const setOpen = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      mobileMenu.hidden = !open;
    };

    navToggle.addEventListener("click", () => {
      setOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        navToggle.focus();
      }
    });

    const desktop = window.matchMedia("(min-width: 861px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setOpen(false);
    };
    if (desktop.addEventListener) desktop.addEventListener("change", closeOnDesktop);
    else desktop.addListener(closeOnDesktop);
  }

  // Blog filtering. The markup is complete without this; the controls simply
  // narrow the already-rendered list.
  const blog = document.querySelector("[data-blog]");
  if (!blog) return;

  const cards = [...blog.querySelectorAll("[data-post]")];
  const filterButtons = [...blog.querySelectorAll("[data-filter]")];
  const searchInput = blog.querySelector("[data-search]");
  const clearButton = blog.querySelector("[data-search-clear]");
  const resetButton = blog.querySelector("[data-reset]");
  const resultsCount = blog.querySelector("[data-results-count]");
  const resultsLabel = blog.querySelector("[data-results-label]");
  const emptyState = blog.querySelector("[data-empty]");
  const list = blog.querySelector("[data-blog-list]");

  if (!cards.length || !filterButtons.length) return;

  const params = new URLSearchParams(window.location.search);
  let category = (params.get("category") || "all").toLowerCase();
  let query = (params.get("q") || "").trim();

  if (!filterButtons.some((button) => button.dataset.filter === category)) category = "all";
  if (searchInput) searchInput.value = query;

  const normalise = (value) => value.toLowerCase().replace(/\s+/g, " ").trim();

  const update = ({ updateUrl = true } = {}) => {
    const needle = normalise(query);
    let visible = 0;

    cards.forEach((card) => {
      const cardCategory = (card.dataset.category || "").toLowerCase();
      const haystack = normalise(card.dataset.search || card.textContent || "");
      const categoryMatch = category === "all" || cardCategory === category;
      const queryMatch = !needle || haystack.includes(needle);
      const show = categoryMatch && queryMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    });

    if (resultsCount) resultsCount.textContent = String(visible);
    if (resultsLabel) resultsLabel.textContent = visible === 1 ? "note" : "notes";
    if (emptyState) emptyState.hidden = visible !== 0;
    if (list) list.hidden = visible === 0;
    if (clearButton) clearButton.hidden = query.length === 0;

    if (updateUrl) {
      const next = new URLSearchParams();
      if (category !== "all") next.set("category", category);
      if (query) next.set("q", query);
      const suffix = next.toString() ? `?${next.toString()}` : "";
      history.replaceState(null, "", `${window.location.pathname}${suffix}${window.location.hash}`);
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      category = button.dataset.filter || "all";
      update();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      query = searchInput.value;
      update();
    });

    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        searchInput.value = "";
        query = "";
        update();
      }
    });
  }

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      query = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      update();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      category = "all";
      query = "";
      if (searchInput) searchInput.value = "";
      update();
      if (searchInput) searchInput.focus();
    });
  }

  update({ updateUrl: false });
})();
