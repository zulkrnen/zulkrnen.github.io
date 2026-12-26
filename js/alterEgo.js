// Desktop: three separate scrolls down on the home page open the void.
const ALTEREGO_URL = '/v2/alterEgo/index.html';

const dots = document.body.appendChild(document.createElement('div'));
dots.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:40;pointer-events:none';
dots.innerHTML = '<i></i><i></i><i></i>';
const msg = document.body.appendChild(document.createElement('div'));
msg.textContent = 'Welcome to the other side';
msg.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;background:#000;color:#94a3b8;font:12px monospace;letter-spacing:.4em;z-index:100;opacity:0;pointer-events:none;transition:opacity .8s';

let count = 0, last = 0, reset;
function paint() {
  [...dots.children].forEach((d, i) => {
    const on = i < count;
    d.style.cssText = `width:5px;height:5px;border-radius:50%;transition:all .4s;background:#94a3b8;opacity:${on ? .7 : count ? .15 : 0};box-shadow:${on ? '0 0 8px #94a3b8' : 'none'}`;
  });
}
paint();

window.addEventListener('wheel', e => {
  const busy = activeViewName !== 'home' || document.querySelector('dialog[open], #statement-modal.opacity-100, #colophon-modal.opacity-100');
  if (busy || e.ctrlKey || e.deltaY <= 0 || count >= 3) return;
  const now = Date.now(), newScroll = now - last > 350; // one trackpad flick fires many events
  last = now;
  if (!newScroll) return;
  count++;
  paint();
  clearTimeout(reset);
  if (count < 3) reset = setTimeout(() => { count = 0; paint(); }, 2500);
  else {
    msg.style.opacity = 1;
    setTimeout(() => (location.href = ALTEREGO_URL), 1400);
  }
}, { passive: true });

// reset if the visitor comes back with the Back button
window.addEventListener('pageshow', () => { count = 0; msg.style.opacity = 0; paint(); });
