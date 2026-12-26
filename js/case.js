// Register each case study here: project id -> file name in data/cases/
const CASES = Object.fromEntries([
  'neurosense', 'school-system', 'aero-pendulum', 'air-quality', 'network-design', 'rf-transmission', 'fsm-diagnostics', 'attendance', 'voltage-detector'
].map(id => [id, id]));

const li = items => items.map(i => `<li>${i}</li>`).join('');
const blocks = {
  text: s => `<p>${s.body}</p>`,
  list: s => `<ul>${li(s.items)}</ul>`,
  steps: s => `<ol>${li(s.items)}</ol>`,
  table: s => `<div class="cs-scroll"><table><tr>${s.head.map(h => `<th>${h}</th>`).join('')}</tr>${s.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`,
  gantt: s => {
    const n = s.months.length, pc = v => (v / n * 100) + '%';
    return `<div class="cs-scroll"><div class="cs-gantt"><div class="cs-row"><span></span><div class="cs-months">${s.months.map(m => `<span>${m}</span>`).join('')}</div></div>${s.rows.map(([label, a, b]) => `<div class="cs-row"><span>${label}</span><div class="cs-track"><i style="left:${pc(a)};width:${pc(b - a)}"></i></div></div>`).join('')}</div></div>`;
  },
};

document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="css/case.css">');
const dialog = document.body.appendChild(document.createElement('dialog'));
dialog.className = 'cs custom-scrollbar';
dialog.addEventListener('click', e => { if (e.target === dialog || e.target.closest('.cs-close')) dialog.close(); });

async function openCase(id) {
  const { default: c } = await import(`../data/cases/${CASES[id]}.js`);
  dialog.innerHTML = `<article><button class="cs-close" aria-label="Close">✕</button>
    <p class="cs-kicker">${c.name}</p><h2>${c.title}</h2>
    <dl>${Object.entries(c.meta).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    ${c.sections.map(s => `<section><h3>${s.heading}</h3>${blocks[s.type](s)}</section>`).join('')}</article>`;
  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const id in CASES) {
  const card = document.getElementById(`project-${id}`);
  if (!card) continue;
  const { default: c } = await import(`../data/cases/${CASES[id]}.js`);
  if (c.showFullTitle) card.querySelector('h3').insertAdjacentHTML('afterend', `<p class="text-[11px] text-slate-300 mb-2">${c.title}</p>`);
  card.querySelector('[data-details] + span')?.remove();
  card.insertAdjacentHTML('beforeend', '<span class="text-[11px] font-mono text-cyan-400 mt-2">Read the case study →</span>');
  const open = e => { e.stopPropagation(); openCase(id); };
  card.addEventListener('click', open);
  card.addEventListener('keydown', e => { if (e.key === 'Enter') open(e); });
}
