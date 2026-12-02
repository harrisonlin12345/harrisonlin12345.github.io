const pages = [...document.querySelectorAll('.page')];
const navLinks = [...document.querySelectorAll('.nav-links a')];
function showPage() {
  const requested = location.hash.slice(1).toLowerCase();
  const page = pages.some(el => el.id === requested) ? requested : 'home';
  pages.forEach(el => el.classList.toggle('active', el.id === page));
  navLinks.forEach(el => {
    const active = el.dataset.page === page;
    el.classList.toggle('active', active);
    if (active) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);
showPage();
const evidence = document.querySelector('#original-evidence');
const photo = evidence.querySelector('img');
function revealEvidence() { if (photo.naturalWidth) evidence.hidden = false; }
photo.addEventListener('load', revealEvidence);
revealEvidence();
