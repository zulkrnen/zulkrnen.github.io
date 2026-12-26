// Mobile only (below 640px): text labels and swipe gestures. Desktop is untouched.
import me from '../data/profile.js';

const VOID_URL = 'alterEgo/index.html';
const phone = window.matchMedia('(max-width: 639px)');

document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300&display=swap"><style>
@media (max-width: 639px) {
  .m-text { width: auto !important; min-width: 5.5rem; height: 2.25rem; padding: 0 .75rem;
    font: 11px ui-monospace, monospace; letter-spacing: .2em; text-transform: uppercase; white-space: nowrap; }
  #mobile-nav-menu, #mobile-social-menu { align-items: flex-end; }
  #mobile-nav-toggle { min-width: 5.5rem; }
  #mobile-social-toggle { left: auto !important; }
  #mobile-credit-menu { padding-left: 6.25rem !important; }
  .m-spacer { visibility: hidden !important; }
  #statement-carousel { height: 68dvh; min-height: 0 !important; }
  .statement-slide { top: 0; height: 100%; overflow-y: auto; justify-content: flex-start !important; }
  .statement-slide > * { flex-shrink: 0; }
  .statement-slide > :first-child { margin-top: auto; }
  .statement-slide > :last-child { margin-bottom: auto; }
  #statement-modal .statement-slide h3 { font-size: clamp(11px, 3.1vw, 14px) !important; letter-spacing: .18em; margin-bottom: 14px; }
  #statement-modal .statement-slide :is(p, ul, li) { font-size: clamp(13px, 3.7vw, 16px) !important; line-height: 1.6 !important; }
  #statement-modal .statement-slide p { margin-bottom: 12px; }

  /* bare text buttons: no box, no glow */
  .m-text, #mobile-nav-toggle, #mobile-social-toggle { background: none !important; border: 0 !important; box-shadow: none !important;
    backdrop-filter: none !important; -webkit-backdrop-filter: none !important; transform: none !important; }
  .m-text { font: 300 10px 'IBM Plex Mono', ui-monospace, monospace !important; letter-spacing: .18em; color: #64748b !important;
    justify-content: flex-end; min-width: 2.75rem !important; padding: 0 .25rem !important; }
  #mobile-nav-toggle { min-width: 2.75rem !important; font-size: 18px !important; letter-spacing: 0; z-index: 60 !important; }
  #mobile-social-toggle { z-index: 60 !important; }
  #mobile-nav-menu .m-text, #mobile-social-menu .m-text { color: #e2e8f0 !important; }
  #mobile-nav-toggle { color: #94a3b8 !important; }
  body:has(#view-home:not(.hidden)) #mobile-nav-toggle { visibility: hidden; }
  #mobile-credit-toggle, #mobile-credit-menu { display: none !important; }
  #main-viewport { transition: opacity .25s; }
  body:has(#mobile-nav-menu.collapsible-open) #main-viewport { opacity: .08; }
}
html, body { overscroll-behavior-y: contain; } /* stops pull-to-refresh stealing swipe down */
.me { width: min(320px, 88vw); max-height: 85dvh; margin: auto; padding: 24px; text-align: center; color: #cbd5e1; font-size: 13px;
  background: #0c0f16; border: 1px solid rgba(255,255,255,.1); border-radius: 16px; }
.me::backdrop { background: rgba(5,6,8,.75); backdrop-filter: blur(10px); }
.me img { width: 84px; height: 84px; object-fit: cover; border-radius: 50%; margin: 0 auto 12px; }
.me h2 { color: #fff; font-size: 17px; } .me a { display: block; color: #67e8f9; margin-top: 6px; }
.hint { position: fixed; z-index: 30; pointer-events: none; border-radius: 9px; background: #64748b;
  box-shadow: 0 0 14px 4px #475569; opacity: 0; animation: hint 2.5s infinite; display: none; }
@keyframes hint { 10% { opacity: .35; } 20%, 100% { opacity: 0; } }
.hint-left { left: 3px; top: 45%; width: 3px; height: 10%; } .hint-right { right: 3px; top: 45%; width: 3px; height: 10%; }
.hint-up { bottom: 3px; left: 42%; width: 16%; height: 3px; } .hint-down { top: 3px; left: 42%; width: 16%; height: 3px; }
@media (pointer: coarse) { .hint.on { display: block; } }
@media (prefers-reduced-motion: reduce) { .hint { animation: none; opacity: .15; } }
</style>`);

function label(el, text) {
  if (!el) return;
  el.textContent = text;
  el.classList.add('m-text');
}

if (phone.matches) {
  label(document.getElementById('mobile-nav-toggle'), '≡');
  label(document.getElementById('mobile-social-toggle'), 'Contact');

  // first and last items sit underneath the toggle buttons, so keep them as invisible spacers
  const nav = [...document.getElementById('mobile-nav-menu').children];
  nav.forEach((el, i) => {
    const view = el.getAttribute('onclick')?.match(/switchView\('(\w+)'\)/)?.[1];
    label(el, view ?? '');
    if (i === 0) el.classList.add('m-spacer');
  });

  const names = { 'mailto:': 'Mail', 'wa.me': 'WhatsApp', 'instagram': 'Instagram', 'linkedin': 'LinkedIn' };
  const social = [...document.getElementById('mobile-social-menu').children];
  social.forEach((el, i) => {
    const key = Object.keys(names).find(k => el.getAttribute('href')?.includes(k));
    label(el, names[key] ?? '');
    if (i === social.length - 1) el.classList.add('m-spacer');
  });
}

// Profile card
const card = document.body.appendChild(document.createElement('dialog'));
card.className = 'me';
card.innerHTML = `${me.photo ? `<img src="${me.photo}" alt="${me.name}" onerror="this.remove()">` : ''}
  <h2>${me.name}</h2><p>${me.role}${me.age ? ' · ' + me.age : ''}</p><p style="margin:12px 0">${me.intro}</p>
  <p>${me.location}<br>${me.languages}</p>
  <a href="mailto:${me.email}">${me.email}</a><a href="tel:${me.phone.replace(/\s/g, '')}">${me.phone}</a>`;
card.addEventListener('click', e => { if (e.target === card) card.close(); });

// Dim pulsing hints, each one disappears once that swipe has been used
const hints = {};
for (const d of ['left', 'right', 'up', 'down']) {
  hints[d] = document.body.appendChild(document.createElement('div'));
  hints[d].className = `hint hint-${d}`;
}
const isOpen = id => document.getElementById(id)?.classList.contains('opacity-100');
const navOpen = () => document.getElementById('mobile-nav-menu').classList.contains('collapsible-open');
const touchDevice = window.matchMedia('(pointer: coarse), (max-width: 639px)');
const used = new Set();
setInterval(() => {
  const home = activeViewName === 'home' && !card.open && !navOpen() && !isOpen('statement-modal') && !isOpen('colophon-modal');
  for (const d in hints) hints[d].classList.toggle('on', home && !used.has(d));
}, 500);

// Swipes. Each name is the direction your finger moves.
let start = null;
document.addEventListener('touchstart', e => {
  const t = e.touches[0];
  const edge = t.clientX < 24 || t.clientX > innerWidth - 24; // browser back gesture
  start = e.touches.length === 1 && !edge ? { x: t.clientX, y: t.clientY, target: e.target } : null;
}, { passive: true });

document.addEventListener('touchend', e => {
  if (!start || !touchDevice.matches) return;
  const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y;
  const { target } = start;
  start = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 70) return;
  const dir = Math.abs(dx) > 1.5 * Math.abs(dy) ? (dx < 0 ? 'left' : 'right')
            : Math.abs(dy) > 1.5 * Math.abs(dx) ? (dy < 0 ? 'up' : 'down') : null;
  if (!dir) return;
  const scrolled = el => { for (; el && el !== document.body; el = el.parentElement) if (el.scrollTop > 0) return true; return false; };

  // something is open: only its closing swipe does anything
  if (card.open) { if (dir === 'up' && !scrolled(target)) card.close(); return; }
  if (isOpen('statement-modal')) return; // the modal handles its own slide swipes
  if (isOpen('colophon-modal')) { if (dir === 'right' || (dir === 'down' && !scrolled(target))) toggleColophonModal(); return; }
  if (navOpen()) { if (dir === 'down' || dir === 'right') toggleMobileNav(); return; }
  // project details: swipe right goes back to the list (a sideways-scrolled table scrolls first)
  const study = document.querySelector('dialog.cs[open]');
  if (study) {
    let el = target;
    while (el && el !== study && !(el.scrollLeft > 0)) el = el.parentElement;
    if (dir === 'right' && (!el || el === study)) study.close();
    return;
  }

  // other sections: right goes home, up and down just scroll
  if (activeViewName !== 'home') {
    if (dir === 'right') switchView('home');
    return;
  }

  used.add(dir);
  ({ right: toggleStatementModal, left: toggleColophonModal, up: toggleMobileNav, down: () => card.showModal() })[dir]();
}, { passive: true });

// Three quick taps on the name open the other side; one dot lights per tap
const tapDots = document.body.appendChild(document.createElement('div'));
tapDots.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:40;pointer-events:none';
tapDots.innerHTML = '<i></i><i></i><i></i>';
let taps = 0, timer;
const paintTaps = () => [...tapDots.children].forEach((d, i) => {
  d.style.cssText = `width:5px;height:5px;border-radius:50%;background:#94a3b8;transition:all .3s;opacity:${i < taps ? .8 : taps ? .15 : 0};box-shadow:${i < taps ? '0 0 8px #94a3b8' : 'none'}`;
});
paintTaps();
const name = document.getElementById('hero-title');
name.style.touchAction = 'manipulation'; // no double-tap zoom
name.style.userSelect = 'none';
name.addEventListener('click', () => {
  clearTimeout(timer);
  taps++;
  paintTaps();
  if (taps === 3) return setTimeout(() => (location.href = VOID_URL), 500);
  timer = setTimeout(() => { taps = 0; paintTaps(); }, 900);
});
window.addEventListener('pageshow', () => { taps = 0; paintTaps(); });
