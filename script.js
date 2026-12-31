const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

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

// Field photos: slide to the next one every 5 seconds
const slides = [...document.querySelectorAll('.slide')];
const pause = document.querySelector('.pause');
let shown = 0, timer = null;
const go = step => {
  const next = (shown + step + slides.length) % slides.length;
  slides[next].loading = 'eager';
  if (!slides[next].complete) { slides[next].addEventListener('load', () => go(step), { once: true }); return; }
  const from = slides[shown], to = slides[next];
  slides.forEach(s => s.getAnimations().forEach(a => a.finish()));
  to.classList.add('on');
  shown = next;
  if (calm) { from.classList.remove('on'); return; }
  const timing = { duration: 900, easing: 'ease-in-out' };
  to.animate({ transform: [`translateX(${step * 100}%)`, 'none'] }, timing);
  from.animate({ transform: ['none', `translateX(${step * -100}%)`] }, timing).onfinish = () => {
    if (slides[shown] !== from) from.classList.remove('on');
  };
};
const play = on => {
  clearInterval(timer);
  timer = on ? setInterval(() => go(1), 5000) : null;
  pause.textContent = on ? 'Pause' : 'Play';
};
pause.addEventListener('click', () => play(!timer));
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
  go(+b.dataset.go);
  if (timer) play(true);
}));
play(!calm);

// The bat follows the pointer (or a tap) over the home picture, then glides home
const hero = document.querySelector('.hero');
const bat = hero.querySelector('.bat');
const disc = hero.querySelector('.disc');
if (!calm) {
  const small = matchMedia('(max-width: 760px)');
  const home = () => small.matches
    ? { x: hero.clientWidth * .27, y: hero.clientHeight - 345 }
    : { x: hero.clientWidth * .55, y: hero.clientHeight * .17 };
  let at = home(), goal = home(), beat = 0, flying = false, back;
  const place = tilt => {
    bat.style.transform = `translate(${at.x}px, ${at.y}px) translate(-50%, -50%) rotate(${tilt}deg)`;
    disc.style.transform = `translate(${(at.x / hero.clientWidth - .5) * -14}px, ${(at.y / hero.clientHeight - .5) * -10}px)`;
  };
  const fly = () => {
    const dx = goal.x - at.x, dy = goal.y - at.y, far = Math.hypot(dx, dy);
    at.x += dx * .045; at.y += dy * .045 + Math.sin(beat * .5) * Math.min(far / 60, 1.4);
    beat += .28 + Math.min(far / 900, .3);
    bat.style.setProperty('--flap', far < 3 ? 1 : (.76 + .24 * Math.cos(beat)).toFixed(3));
    place(Math.max(-22, Math.min(22, dx * .06)));
    flying = far >= 3;
    if (flying) requestAnimationFrame(fly);
  };
  const send = p => { goal = p; if (!flying) { flying = true; requestAnimationFrame(fly); } };
  const follow = e => {
    const r = hero.getBoundingClientRect();
    send({ x: e.clientX - r.left + 70, y: Math.min(e.clientY - r.top - 70, r.height * .7) });
    clearTimeout(back);
    if (e.pointerType !== 'mouse') back = setTimeout(() => send(home()), 2500);
  };
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') follow(e); });
  hero.addEventListener('pointerdown', follow);
  hero.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') send(home()); });
  addEventListener('resize', () => { if (!flying) { at = home(); goal = home(); place(0); } });
  place(0);
}

// A centipede walks along the navigation bar as the page is scrolled
const bar = document.querySelector('.bar');
const NS = 'http://www.w3.org/2000/svg';
const make = (name, attrs, parent) => {
  const el = document.createElementNS(NS, name);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return parent.appendChild(el);
};
const centipede = make('svg', { class: 'centipede', viewBox: '0 0 170 28', 'aria-hidden': 'true' }, bar);
const legs = make('path', { fill: 'none', stroke: '#d9912f', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, centipede);
const feelers = make('path', { fill: 'none', stroke: '#a02c25', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, centipede);
const body = [...Array(21)].map((_, i) => make('ellipse', { rx: 4.3, ry: i === 20 ? 4.6 : 3.7, fill: i === 20 ? '#a02c25' : i % 2 ? '#5b2a1c' : '#7a3a22', stroke: '#24302a', 'stroke-width': .8 }, centipede));
let walked = 0, lastY = scrollY, facing = 1;
const walk = () => {
  const moved = scrollY - lastY;
  if (moved) facing = moved > 0 ? 1 : -1;
  lastY = scrollY;
  const whole = document.documentElement.scrollHeight - innerHeight;
  const x = (whole > 0 ? Math.min(1, Math.max(0, scrollY / whole)) : 0) * (bar.clientWidth - 170);
  walked = calm ? 0 : x * .22 + scrollY * .02;
  let d = '';
  const wave = i => 14 + Math.sin(i * .55 - walked * .5) * 1.8;
  body.forEach((seg, i) => {
    const cx = 14 + i * 6.6, cy = wave(i);
    seg.setAttribute('cx', cx); seg.setAttribute('cy', cy);
    if (i === 20) return;
    const swing = Math.sin(i * .8 - walked) * 3.2 - (i === 0 ? 6 : 1.5), reach = i === 0 ? 6 : 9;
    d += `M${cx} ${cy - 3}l${swing * .4} -4l${swing * .6} ${4 - reach}M${cx} ${cy + 3}l${-swing * .4 - 1.5} 4l${-swing * .6 - 1.5} ${reach - 4}`;
  });
  legs.setAttribute('d', d);
  const hy = wave(20);
  feelers.setAttribute('d', `M149 ${hy - 2}q7 -6 15 ${-5 + Math.sin(walked) * 2}M149 ${hy + 2}q7 6 15 ${5 - Math.sin(walked) * 2}`);
  centipede.style.transform = `translateX(${x}px) scaleX(${facing})`;
};

// Mark the section being read in the navigation bar, and the paper being read on the map
const links = [...menu.querySelectorAll('a')].filter(a => document.querySelector(a.getAttribute('href')));
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const papers = [...document.querySelectorAll('.pubs li')];
const pins = [...document.querySelectorAll('.pin')];
let chosen = null;
const point = paper => {
  if (paper === chosen) return;
  chosen = paper;
  papers.forEach(p => p.classList.toggle('on', p === paper));
  pins.forEach(p => p.classList.toggle('on', !!paper && p.dataset.place === paper.dataset.place));
};
papers.forEach(p => {
  p.addEventListener('pointerenter', () => point(p));
  p.addEventListener('focusin', () => point(p));
});
pins.forEach(pin => pin.addEventListener('click', e => {
  e.preventDefault();
  const paper = document.querySelector(pin.getAttribute('href'));
  held = Date.now() + 1200;
  paper.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  point(paper);
}));
let held = 0;
const mark = () => {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = i; });
  if (atEnd) current = sections.length - 1;
  links.forEach((a, i) => i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (Date.now() > held) {
    const reading = papers.find(p => { const r = p.getBoundingClientRect(); return r.top <= innerHeight * .45 && r.bottom > innerHeight * .45; });
    point(reading || (chosen || papers[0]));
  }
  walk();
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
