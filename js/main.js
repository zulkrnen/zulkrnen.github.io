import views from '../data/views.js';
import projects from '../data/projects.js';
import skills from '../data/skills.js';
import render from './render.js';

const data = { projects, skills };

// Backlinks: each skill collects the projects that mention its id
skills.forEach(s => s.used = projects.filter(p => p.skills?.includes(s.id)));

// 1. Put the HTML pieces into the page
await Promise.all([...document.querySelectorAll('[data-include]')].map(async slot => {
  const res = await fetch(slot.dataset.include);
  if (!res.ok) throw new Error(`Missing file: ${slot.dataset.include}`);
  slot.outerHTML = await res.text();
}));

// 2. Fill data-driven grids
document.querySelectorAll('[data-render]').forEach(el => {
  const name = el.dataset.render;
  el.innerHTML = data[name].map(render[name]).join('');
});

// 3. Start behaviour, in order
window.VIEW_THEMES = views;
for (const name of ['background', 'router', 'drawers', 'effects', 'modals']) {
  await new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = `js/${name}.js`;
    s.onload = resolve;
    s.onerror = reject;
    document.body.append(s);
  });
}

// Expand cards, follow backlinks
function toggle(card, open) {
  const details = card.querySelector('[data-details]');
  if (!details) return;
  const show = open ?? details.classList.contains('hidden');
  details.classList.toggle('hidden', !show);
  if (!projects.find(p => `project-${p.id}` === card.id).wide) card.classList.toggle('md:col-span-2', show);
}

document.addEventListener('click', e => {
  const link = e.target.closest('[data-open]');
  if (link) {
    switchView('projects');
    const card = document.getElementById(`project-${link.dataset.open}`);
    toggle(card, true);
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }
  const card = e.target.closest('[data-project]');
  if (card) toggle(card);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('[data-project]')) toggle(e.target);
});

import('./case.js');
import('./mobile.js');
import('./alterEgo.js');