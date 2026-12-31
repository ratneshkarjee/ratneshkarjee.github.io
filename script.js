// Mobile menu
const button = document.querySelector('.menu-button');
const menu = document.getElementById('menu');
const setMenu = open => {
  button.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
};
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); button.focus(); }
});

// Home photos: slide to the next one every 5 seconds
const hero = document.querySelector('.hero');
const photos = [...hero.querySelectorAll('.hero-photo')];
let shown = 0;
setInterval(() => {
  const next = (shown + 1) % photos.length;
  if (!photos[next].complete) return; // wait until the photo has loaded
  photos.forEach(p => p.classList.remove('off'));
  photos[shown].classList.replace('on', 'off');
  photos[next].classList.add('on');
  hero.classList.toggle('dark', 'dark' in photos[next].dataset);
  shown = next;
}, 5000);

// Mark the section being read in the navigation bar
const links = [...menu.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const mark = () => {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = i; });
  if (atEnd) current = sections.length - 1;
  links.forEach((a, i) => i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
let waiting = false;
const queue = () => {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => { waiting = false; mark(); });
};
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
mark();
