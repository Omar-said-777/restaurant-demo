/* Small interactions: mobile menu, menu filtering, header state. */
(function () {
  "use strict";

  var header = document.getElementById("header");
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var tabs = document.querySelectorAll(".tab");
  var dishes = document.querySelectorAll(".dish");
  var year = document.getElementById("year");

  // Solid header once the page scrolls past the hero top.
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu.
  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "فتح القائمة");
  }

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "قفل القائمة" : "فتح القائمة");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeNav();
  });

  // Menu category filter.
  function showCategory(filter) {
    tabs.forEach(function (tab) {
      var active = tab.dataset.filter === filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    dishes.forEach(function (dish) {
      dish.classList.toggle("is-hidden", dish.dataset.category !== filter);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      showCategory(tab.dataset.filter);
    });
  });

  // Start on the category marked as active in the HTML.
  if (tabs.length) showCategory(tabs[0].dataset.filter);

  // Current year in the footer.
  if (year) year.textContent = new Date().getFullYear();
})();
