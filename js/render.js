const tag = t => `<span class="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950/60 text-cyan-300 border border-cyan-800/40">${t}</span>`;

export default {
  projects: p => `<div id="project-${p.id}" data-project tabindex="0" class="cursor-pointer glass-card p-5 rounded-xl border border-white/10 hover:border-cyan-400/40 transition-all flex flex-col justify-between${p.wide ? ' md:col-span-2' : ''}">
  <div>
    <div class="flex justify-between items-start mb-2">
      <span class="text-xs font-mono text-cyan-400 tracking-widest uppercase">${p.category}</span>
      <span class="text-[10px] font-mono text-slate-500">${p.period ?? ''}</span>
    </div>
    <h3 class="font-outfit text-lg font-medium text-white mb-2">${p.title}</h3>
    <p class="text-xs text-slate-400 font-light leading-relaxed mb-3">${p.summary}</p>
  </div>
  ${p.details?.length ? `<div data-details class="hidden space-y-3 mb-3">${p.details.map(d => `<div><h4 class="text-xs text-white font-medium mb-1">${d.heading}</h4><p class="text-xs text-slate-400 font-light leading-relaxed">${d.text}</p></div>`).join('')}</div>
  <span class="text-[10px] font-mono text-cyan-400 mb-2">Click for details</span>` : ''}
  <div class="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">${(p.tags ?? []).map(tag).join('')}</div>
</div>`,

  skills: s => `<div class="glass-card p-5 rounded-xl border border-white/10 hover:border-emerald-400/30 transition-all${s.wide ? ' md:col-span-2 lg:col-span-2' : ''}">
  <div class="flex items-center space-x-2 mb-3 pb-2 border-b border-white/5">
    <i class="${s.icon} text-emerald-400 text-sm"></i>
    <h3 class="font-mono text-xs text-emerald-400 uppercase tracking-widest">${s.title}</h3>
  </div>
  ${s.blocks
    ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 font-light">${s.blocks.map(b => `<div><h4 class="text-white font-medium mb-1">${b.heading}</h4><p class="text-slate-400">${b.text}</p></div>`).join('')}</div>`
    : `<ul class="space-y-2 text-xs text-slate-300 font-light">${(s.points ?? []).map(x => `<li${s.spread ? ' class="flex justify-between"' : ''}>${x}</li>`).join('')}</ul>`}
  ${s.used?.length ? `<div class="mt-3 pt-2 border-t border-white/5 flex flex-wrap gap-1.5">${s.used.map(p => `<button data-open="${p.id}" class="px-2 py-0.5 rounded text-[10px] font-mono text-emerald-300 border border-emerald-800/40">↗ ${p.title}</button>`).join('')}</div>` : ''}
</div>`,
};
