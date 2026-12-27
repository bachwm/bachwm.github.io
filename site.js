const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tour = document.querySelector('#tour video');
const tabs = [...document.querySelectorAll('#tour [data-film]')];
const pause = document.querySelector('#tour .pause');
const films = [...document.querySelectorAll('.film')];
const seen = new Set();
let paused = still;

const play = film => film.play().catch(() => {});

function settle() {
  pause.textContent = paused ? 'Play' : 'Pause';
  for (const film of [tour, ...films]) {
    if (!paused && seen.has(film)) play(film);
    else film.pause();
  }
}

function show(tab) {
  for (const other of tabs) other.setAttribute('aria-pressed', String(other === tab));
  tour.poster = `films/${tab.dataset.film}.jpg`;
  tour.src = `films/${tab.dataset.film}.mp4`;
  tour.setAttribute('aria-label', tab.dataset.label);
  settle();
}

for (const tab of tabs) tab.addEventListener('click', () => show(tab));

tour.addEventListener('ended', () => {
  const at = tabs.findIndex(tab => tab.getAttribute('aria-pressed') === 'true');
  show(tabs[(at + 1) % tabs.length]);
});

pause.addEventListener('click', () => {
  paused = !paused;
  settle();
});

const watch = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) seen.add(target);
    else seen.delete(target);
  }
  settle();
}, { threshold: 0.2 });

for (const film of [tour, ...films]) watch.observe(film);
