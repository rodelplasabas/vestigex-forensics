const menu = document.querySelector('.mobile-nav');
const nav = document.querySelector('.mast-links');
function closeMenu() {
  nav.classList.remove('visible');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(nav.classList.toggle('visible')));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('visible')) {
    closeMenu();
    menu.focus();
  }
});
nav.addEventListener('click', closeMenu);
const views = document.querySelectorAll('[data-screen]');
views.forEach(button => button.addEventListener('click', () => {
  const image = document.getElementById('work-screen');
  const path = 'assets/screens/' + button.dataset.screen + '.png';
  image.src = path;
  image.alt = button.dataset.title + ' in VESTIGEX';
  document.querySelector('.screen').href = path;
  document.querySelector('.full-screen').href = path;
  document.getElementById('stage-note').textContent = button.dataset.note;
  document.getElementById('work-caption').textContent = button.dataset.title;
  views.forEach(view => view.setAttribute('aria-pressed', String(view === button)));
}));
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  document.querySelectorAll('[data-edition]').forEach(row => {
    row.hidden = button.dataset.filter !== 'all' && row.dataset.edition !== button.dataset.filter;
  });
}));
// Preserve the established download registration on its own server.
// Preview installations send visitors to the first-party download page.
if (['vestigex-forensics.com', 'www.vestigex-forensics.com'].includes(location.hostname)) {
  const formScript = document.createElement('script');
  formScript.src = 'assets/site-forms.js';
  document.body.appendChild(formScript);
} else {
  document.querySelectorAll('.dl-link').forEach(link => {
    link.href = 'https://vestigex-forensics.com/#download';
    link.removeAttribute('download');
    link.textContent = link.textContent.replace(/^Download/, 'Get') + ' on VESTIGEX';
  });
}

const appearance = document.getElementById("appearance");
// Glass black is the default. A choice is stored only when the visitor makes one;
// an explicit Light or Dark from the old vx-theme key is carried over.
function storedAppearance() {
  try {
    let value = localStorage.getItem("vx-appearance");
    if (!value) { const old = localStorage.getItem("vx-theme"); if (old === "light" || old === "dark") value = old; }
    return ["glass", "dark", "light", "system"].includes(value) ? value : "glass";
  } catch { return "glass"; }
}
function showAppearance(value) {
  if (value === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = value;
}
appearance.value = storedAppearance();
showAppearance(appearance.value);
appearance.addEventListener("change", () => {
  showAppearance(appearance.value);
  try { localStorage.setItem("vx-appearance", appearance.value); localStorage.removeItem("vx-theme"); } catch {}
});
const movedSections = {download:'download.html', hunt:'tour.html', acquire:'resources.html#formats', ai:'trust.html#network', free:'editions.html', who:'editions.html', workflow:'tour.html', capabilities:'tour.html', changelog:'releases.html'};
if (document.querySelector('.mast-hero')) {
  const followOldLink = () => {
    const page = movedSections[location.hash.slice(1)];
    if (typeof page === 'string') location.replace(page);
  };
  followOldLink();
  window.addEventListener('hashchange', followOldLink);
}
