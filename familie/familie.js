/* Viewer-Familie: Menü-Knopf und Kopfhöhe. Quelle: viewer-familie/, nicht in den einzelnen Projekten ändern. */
(function () {
  "use strict";
  var root = document.documentElement;
  var header = document.querySelector(".site-header");
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (!header || !btn || !nav) return;
  root.classList.add("js");

  // Tatsächliche Kopfhöhe für alles, was darunter andockt (Suchleiste, Strukturbaum, Sprungmarken)
  function setHeight() { root.style.setProperty("--header-h", header.offsetHeight + "px"); }
  setHeight();
  if (window.ResizeObserver) new ResizeObserver(setHeight).observe(header);

  function toggle(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function () { toggle(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) toggle(false); });
  document.addEventListener("click", function (e) { if (!header.contains(e.target)) toggle(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { toggle(false); btn.focus(); }
  });
})();
