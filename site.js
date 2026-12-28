const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tour = document.querySelector('#tour video');
const tabs = [...document.querySelectorAll('#tour [data-film]')];
const pause = document.querySelector('#tour .pause');
const films = [...document.querySelectorAll('video')];
const seen = new Set();
let paused = still;

const play = film => film.play().catch(() => {});

function settle() {
  if (pause) pause.textContent = paused ? 'Play' : 'Pause';
  for (const film of films) {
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

tour?.addEventListener('ended', () => {
  const at = tabs.findIndex(tab => tab.getAttribute('aria-pressed') === 'true');
  show(tabs[(at + 1) % tabs.length]);
});

pause?.addEventListener('click', () => {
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

for (const film of films) watch.observe(film);

for (const button of document.querySelectorAll('.copy')) {
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(button.parentElement.querySelector('pre').textContent);
    button.textContent = 'Copied';
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
}

for (const link of document.querySelectorAll('[href^="https://github.com/bachwm/bach"]')) {
  link.dataset.goatcounterClick = link.pathname.replace('/bachwm/bach', 'github') + link.hash;
  link.dataset.goatcounterTitle = link.textContent;
}
