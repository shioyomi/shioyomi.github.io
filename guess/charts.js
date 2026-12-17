/* 結算頁の図（site/GUESS_SPEC.md）。素の SVG と HTML だけ、ライブラリなし。
   作法は dataviz の型：一本の軸、細い線（2px）、点は直径 8px 以上で紙色の縁、目盛りと格子は控えめ、
   数値は文字のインクで書く（系列の色にしない）、線の図にはホバーで縦線と吹き出し、表でも読めるようにする。 */
(function (root) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PAD = { l: 44, r: 14, t: 16, b: 30 };

  /* line(opts): {w: drawing width in px (text stays 12px on phones), values: [number], log: bool, max, ticks: [number], fmt: v => text, mark: {i, label}, tip: i => html, xlabel} */
  function line(o) {
    const W = o.w || 560, n = o.values.length, Hh = o.h || 190, iw = W - PAD.l - PAD.r, ih = Hh - PAD.t - PAD.b;
    const lo = o.log ? 0 : 0, hi = o.log ? Math.log10(o.max) : o.max;
    const yv = v => o.log ? Math.log10(Math.max(1, v)) : v;
    const x = i => PAD.l + (n > 1 ? i * iw / (n - 1) : iw / 2), y = v => PAD.t + ih - (yv(v) - lo) / (hi - lo || 1) * ih;
    let s = `<svg viewBox="0 0 ${W} ${Hh}" class="gl" role="img" aria-label="${esc(o.label || '')}">`;
    for (const t of o.ticks) s += `<line class="grid" x1="${PAD.l}" x2="${W - PAD.r}" y1="${y(t)}" y2="${y(t)}"/><text class="tk" x="${PAD.l - 8}" y="${y(t) + 4}" text-anchor="end">${esc(o.fmt(t))}</text>`;
    s += `<line class="base" x1="${PAD.l}" x2="${W - PAD.r}" y1="${PAD.t + ih}" y2="${PAD.t + ih}"/>`;
    const every = Math.max(1, Math.ceil(n / 10));
    for (let i = 0; i < n; i += every) s += `<text class="tk" x="${x(i)}" y="${Hh - 10}" text-anchor="middle">${i === 0 ? (o.zero || '0') : i}</text>`;
    if (o.mark && o.mark.i < n) {
      const mx = x(o.mark.i);
      s += `<line class="mk" x1="${mx}" x2="${mx}" y1="${PAD.t}" y2="${PAD.t + ih}"/><text class="mkt" x="${mx + (mx > W * 0.7 ? -6 : 6)}" y="${PAD.t + 11}" text-anchor="${mx > W * 0.7 ? 'end' : 'start'}">${esc(o.mark.label)}</text>`;
    }
    s += `<path class="ln" d="${o.values.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ')}"/>`;
    o.values.forEach((v, i) => { s += `<circle class="pt${o.mark && i === o.mark.i ? ' on' : ''}" cx="${x(i)}" cy="${y(v)}" r="4"/>`; });
    s += `<line class="hv" x1="0" x2="0" y1="${PAD.t}" y2="${PAD.t + ih}" visibility="hidden"/><rect class="hit" x="${PAD.l}" y="0" width="${iw}" height="${Hh}"/></svg>`;
    const box = document.createElement('div'); box.className = 'gch'; box.innerHTML = s + '<div class="gtip" hidden></div>';
    const svg = box.querySelector('svg'), hv = svg.querySelector('.hv'), tip = box.querySelector('.gtip');
    const move = e => {
      const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W;
      const i = Math.max(0, Math.min(n - 1, Math.round((px - PAD.l) / (iw / Math.max(1, n - 1)))));
      hv.setAttribute('x1', x(i)); hv.setAttribute('x2', x(i)); hv.setAttribute('visibility', 'visible');
      tip.innerHTML = o.tip(i); tip.hidden = false;
      const left = x(i) / W * r.width;
      tip.style.left = Math.min(Math.max(0, left - 90), r.width - 190) + 'px';
    };
    svg.querySelector('.hit').addEventListener('pointermove', move);
    svg.querySelector('.hit').addEventListener('pointerdown', move);
    svg.addEventListener('pointerleave', () => { hv.setAttribute('visibility', 'hidden'); tip.hidden = true; });
    return box;
  }

  /* meters(rows): [{label, sub, value 0..1, text}] — a name, a bar and a figure per row */
  function meters(rows) {
    return `<div class="gm">${rows.map(r => `<div class="gmr"><div class="gml">${esc(r.label)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</div>
      <div class="gmb"><span style="width:${Math.max(3, Math.round(r.value * 100))}%"></span></div><div class="gmv">${esc(r.text)}</div></div>`).join('')}</div>`;
  }

  /* segbar(parts): [{label, n, color, ink}] — one whole split into ordered parts, labels inside where they fit, legend below */
  function segbar(parts) {
    const tot = parts.reduce((s, p) => s + p.n, 0) || 1, on = parts.filter(p => p.n > 0);
    return `<div class="gs" role="img" aria-label="${esc(on.map(p => p.label + ' ' + p.n).join('、'))}">${on.map(p =>
      `<span style="flex:${p.n};background:${p.color};color:${p.ink}" title="${esc(p.label)} ${p.n}">${p.n / tot >= 0.1 ? p.n : ''}</span>`).join('')}</div>
      <div class="gsl">${parts.map(p => `<span><i style="background:${p.color}"></i>${esc(p.label)} <b>${p.n}</b></span>`).join('')}</div>`;
  }

  root.GuessCharts = { line, meters, segbar, esc };
})(window);
