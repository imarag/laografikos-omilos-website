{
const $ = id => document.getElementById(id);
const t = (el, en) => `data-en="${en}">${el}`;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Fill the page from content.js ---- */

$('dance-names').innerHTML = DANCES.map(d => `<li><button class="flex min-h-11 cursor-pointer items-center font-display text-base leading-tight transition max-sm:border max-sm:border-primary-content/50 max-sm:px-3.5 max-sm:before:hidden max-sm:aria-pressed:bg-primary-content max-sm:aria-pressed:text-primary sm:min-h-12 sm:w-full sm:py-1.5 sm:text-left sm:opacity-80 before:h-0.5 before:w-0 before:flex-none before:bg-current before:transition-all hover:opacity-100 aria-pressed:opacity-100 sm:text-[clamp(1.25rem,1.7vw,1.5rem)] sm:aria-pressed:before:mr-3 sm:aria-pressed:before:w-7" ${t(d[3], d[4])}</button></li>`).join('');
$('dance-texts').innerHTML = DANCES.map(d => `<div><p class="max-w-[38em]" ${t(d[5], d[6])}</p>
  <dl class="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-3">${d[7].map(f => `<div class="max-sm:grid max-sm:grid-cols-[6.5em_1fr] max-sm:items-baseline"><dt class="text-sm opacity-75" ${t(f[0], f[1])}</dt><dd ${t(f[2], f[3])}</dd></div>`).join('')}</dl></div>`).join('');
$('dance-media').insertAdjacentHTML('afterbegin', DANCES.map(d => d[1]
  ? `<video muted loop playsinline preload="none" poster="${d[0]}" src="${d[1]}" style="object-position:${d[2]}"></video>`
  : `<img alt="" src="${d[0]}" style="object-position:${d[2]}">`).join(''));

$('class-list').innerHTML = CLASSES.map(c => `<li class="grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1.5 py-5 md:gap-x-7 md:grid-cols-[1.1fr_1.6fr_1fr]">
  <h3 class="text-row" ${t(c[0], c[1])}</h3>
  <p class="max-md:order-last max-md:col-span-2" ${t(c[2], c[3])}</p>
  <div class="max-md:text-right"><b class="block font-display text-lg leading-tight font-normal">${c[6]}</b><span ${t(c[4], c[5])}</span></div></li>`).join('');

$('event-list').innerHTML = EVENTS.map(e => `<li class="grid items-baseline gap-x-7 gap-y-1 py-5 md:grid-cols-[9em_1.3fr_1fr]">
  <span class="max-md:text-sm max-md:opacity-75" ${t(e[0], e[1])}</span><h3 class="text-lg leading-snug xl:text-xl" ${t(e[2], e[3])}</h3><span class="max-md:text-sm max-md:opacity-75" ${t(e[4], e[5])}</span></li>`).join('');

$('contact-list').innerHTML = CONTACT.map(([a, b, v, w, url]) => {
  const look = !url ? '' : url.startsWith('tel') ? 'font-display text-lg leading-tight hover:underline' : 'underline underline-offset-4';
  return `<div class="relative grid grid-cols-[6.5em_1fr] gap-3 py-4 md:grid-cols-[8em_1fr]"><dt class="text-base-content/75" ${t(a, b)}</dt><dd class="min-w-0 break-words">${url ? `<a class="${look} after:absolute after:inset-0" href="${url}" ${t(v, w)}</a>` : `<span ${t(v, w)}</span>`}</dd></div>`;
}).join('');

$('photo-list').innerHTML = PHOTOS.map(([file, ratio, focus, a, b, c, d]) => `<figure class="carousel-item group/photo relative h-[clamp(21rem,62vh,37.5rem)] w-[min(82vw,calc(clamp(21rem,62vh,37.5rem)*var(--r)))] overflow-hidden after:absolute after:inset-0 after:bg-linear-to-b after:from-transparent after:from-50% after:to-(--shade)/85 after:to-90%" style="--r:${ratio}">
  <img class="size-full object-cover" loading="lazy" src="photo/${file}.jpg" alt="" style="object-position:${focus}">
  <figcaption class="absolute inset-x-6 bottom-5 z-1 text-base text-neutral-content text-lift"><b class="mb-1.5 block font-display text-[1.375rem] leading-tight font-normal" ${t(a, b)}</b><span ${t(c, d)}</span></figcaption></figure>`).join('');

/* ---- Language: Greek is in the page, English in data-en ---- */

const words = [...document.querySelectorAll('[data-en]')];
words.forEach(e => e.dataset.el = e.textContent);
const setLang = lang => {
  document.documentElement.lang = lang;
  words.forEach(e => e.textContent = e.dataset[lang]);
  $('lang').textContent = lang == 'el' ? 'EN' : 'ΕΛ';
  $('lang').setAttribute('aria-label', lang == 'el' ? 'Switch to English' : 'Αλλαγή σε ελληνικά');
  try { localStorage.lang = lang; } catch {}
};
$('lang').onclick = () => setLang(document.documentElement.lang == 'el' ? 'en' : 'el');
try { if (localStorage.lang == 'en') setLang('en'); } catch {}

/* ---- Navbar: see-through over the video, solid after it or when the menu is open ---- */

const bar = $('bar');
let past = false, opened = false;
const paintBar = () => {
  bar.toggleAttribute('data-solid', past || opened);
  bar.toggleAttribute('data-open', opened);
  $('menu').setAttribute('aria-expanded', opened);
};
const open = o => { opened = o; paintBar(); };
$('menu').onclick = () => open(!opened);
addEventListener('keydown', e => { if (e.key == 'Escape') open(false); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  open(false);
  $(a.hash.slice(1)).scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
});
const links = [...document.querySelectorAll('nav li a')];
const spy = new IntersectionObserver(es => es.forEach(e => links.forEach(a => {
  if (a.hash == '#' + e.target.id) a.toggleAttribute('data-here', e.isIntersecting);
})), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => spy.observe($(a.hash.slice(1))));

const onScroll = () => { past = scrollY >= $('top').offsetHeight - 160; paintBar(); };
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---- Play and pause buttons ---- */

const setIcon = (button, stopped) => {
  button.innerHTML = `<svg class="size-4 fill-current" viewBox="0 0 16 16" aria-hidden="true"><path d="${stopped ? 'M2 0l13 8-13 8z' : 'M2 0h4v16H2zM10 0h4v16h-4z'}"/></svg>`;
  button.setAttribute('aria-label', stopped ? 'Αναπαραγωγή βίντεο' : 'Παύση βίντεο');
};

/* ---- Hero video: stops when it is off screen, and does not start by itself with reduced motion ---- */

const hero = $('hero'), heroStop = $('hero-stop');
let heroPaused = still, heroInView = true;
const playHero = () => {
  if (heroInView && !heroPaused) hero.play().catch(e => { if (e.name == 'NotAllowedError') { heroPaused = true; setIcon(heroStop, true); } }); else hero.pause();
  setIcon(heroStop, heroPaused);
};
heroStop.onclick = () => { heroPaused = !heroPaused; playHero(); };
new IntersectionObserver(([e]) => { heroInView = e.isIntersecting; playHero(); }).observe(hero);

/* ---- Dances: point at a name, or tap it. A video plays only while it is on screen ---- */

const reel = $('dance-media'), media = [...reel.querySelectorAll('img, video')];
const names = [...$('dance-names').querySelectorAll('button')], lines = [...$('dance-texts').children], stop = $('stop');
let dance = -1, inView = false, paused = still;
const play = () => {
  media.forEach((m, i) => {
    if (!m.play) return;
    if (i == dance && inView && !paused) m.play().catch(() => {}); else m.pause();
  });
  stop.hidden = !media[dance].play;
  setIcon(stop, paused);
};
const show = i => {
  if (i == dance) return;
  media.forEach((m, k) => { m.toggleAttribute('data-was', k == dance); m.toggleAttribute('data-on', k == i); });
  lines.forEach((p, k) => p.toggleAttribute('data-on', k == i));
  names.forEach((b, k) => b.setAttribute('aria-pressed', k == i));
  dance = i;
  play();
};
let wait;
names.forEach((b, i) => {
  b.onclick = () => { clearTimeout(wait); show(i); };
  /* a short wait, so that a mouse just passing over the names changes nothing */
  b.onpointerenter = e => { if (e.pointerType == 'mouse') { clearTimeout(wait); wait = setTimeout(show, 150, i); } };
  b.onpointerleave = () => clearTimeout(wait);
});
stop.onclick = () => { paused = !paused; play(); };
show(2);
new IntersectionObserver(([e]) => { inView = e.isIntersecting; play(); }, { threshold: .25 }).observe(reel);

/* ---- Photos that appear slowly, once ---- */

const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.setAttribute('data-seen', ''); seen.unobserve(e.target); }
}), { threshold: .2 });
document.querySelectorAll('.appear').forEach(e => seen.observe(e));

/* ---- Photo carousel: arrows and arrow keys ---- */

const car = $('photo-list'), middle = f => f.offsetLeft + f.offsetWidth / 2;
const go = d => {
  const figs = [...car.children], now = car.scrollLeft + car.clientWidth / 2;
  let i = 0;
  figs.forEach((f, k) => { if (Math.abs(middle(f) - now) < Math.abs(middle(figs[i]) - now)) i = k; });
  car.scrollTo({ left: middle(figs[(i + d + figs.length) % figs.length]) - car.clientWidth / 2, behavior: still ? 'auto' : 'smooth' });
};
$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);
car.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(d); } };
}
