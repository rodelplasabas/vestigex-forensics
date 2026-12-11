/* Theme picker, mobile menu, full-size screenshot, release list and footer year.
   The theme choice is stored in localStorage (vx-theme) and applied before paint by the inline head script. */
(function () {
  var root = document.documentElement, KEY = "vx-theme";
  var buttons = document.querySelectorAll("[data-theme-set]");
  function current() { try { return localStorage.getItem(KEY) || "system"; } catch (e) { return "system"; } }
  function show(v) { for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute("aria-checked", buttons[i].getAttribute("data-theme-set") === v ? "true" : "false"); }
  function apply(v) {
    if (v === "light" || v === "dark") root.setAttribute("data-theme", v); else root.removeAttribute("data-theme");
    try { if (v === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch (e) {}
    show(v);
  }
  show(current());
  for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener("click", function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) { root.classList.add("theme-fade"); setTimeout(function () { root.classList.remove("theme-fade"); }, 350); }
    apply(this.getAttribute("data-theme-set"));
  });
  var group = document.querySelector(".theme-pick");
  if (group) group.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var list = Array.prototype.slice.call(buttons), at = list.indexOf(document.activeElement);
    if (at < 0) return;
    var next = list[(at + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
    next.focus(); next.click(); e.preventDefault();
  });
})();

(function () {
  var btn = document.getElementById("menu-btn"), nav = document.getElementById("nav");
  if (!btn || !nav) return;
  function close() { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { close(); btn.focus(); }
  });
})();

/* Full-size screenshot: the link works without JavaScript (opens the image); with it, a dialog. */
(function () {
  var dlg = document.getElementById("shot-full");
  if (!dlg || typeof HTMLDialogElement !== "function") return;
  var openers = document.querySelectorAll("[data-open-shot]");
  function open(e) { e.preventDefault(); dlg.showModal(); dlg.querySelector(".lb-close").focus(); }
  for (var i = 0; i < openers.length; i++) openers[i].addEventListener("click", open);
  dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
})();

(function () {
  var rows = document.querySelectorAll(".rel-fold"), btn = document.querySelector(".log-more"), keep = 5;
  if (!btn || rows.length <= keep) return;
  for (var i = keep; i < rows.length; i++) rows[i].hidden = true;
  btn.textContent = "Show all releases (" + (rows.length + 1) + ")";
  btn.hidden = false;
  btn.addEventListener("click", function () {
    for (var i = keep; i < rows.length; i++) rows[i].hidden = false;
    btn.hidden = true;
    rows[keep].querySelector("summary").focus();
  });
})();

/* A link to one release (releases.html#v2.1.0) opens and shows that release. */
(function () {
  function show() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (!el || !el.classList.contains("rel-fold")) return;
    var rows = document.querySelectorAll(".rel-fold"), more = document.querySelector(".log-more");
    if (el.hidden) { for (var i = 0; i < rows.length; i++) rows[i].hidden = false; if (more) more.hidden = true; }
    el.open = true;
    el.scrollIntoView();
  }
  show();
  window.addEventListener("hashchange", show);
})();

(function () {
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
