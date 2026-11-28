// Japan in Numbers — small hand-written SVG charts.
//
// No chart library is used: each function takes plain numbers and
// returns an SVG string the views drop into the page. All charts are
// labelled for screen readers and scale to the width of their card.

function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 2, 5, 10]) if (m * p >= raw) return m * p;
  return 10 * p;
}

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// A line chart with labelled points. points: [{x: '2020', y: 126146}].
export function lineChart(points, opts) {
  const o = Object.assign({ width: 640, height: 260, unit: '', color: '#21406b', min: null }, opts || {});
  const values = points.map((p) => p.y);
  const rawMin = Math.min(...values), rawMax = Math.max(...values);
  const span = (rawMax - rawMin) || 1;
  const step = niceStep(span / 4);
  const lo = o.min === null ? Math.floor(rawMin / step) * step : o.min;
  const hi = Math.ceil(rawMax / step) * step;
  const padL = 64, padR = 16, padT = 18, padB = 30;
  const iw = o.width - padL - padR, ih = o.height - padT - padB;
  const xAt = (i) => padL + (iw * i) / (points.length - 1);
  const yAt = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const tickLabel = (v) => (step >= 1 ? fmtNum(Math.round(v)) : v.toFixed(1)) + o.unit;
  let grid = '';
  const tickCount = Math.round((hi - lo) / step);
  for (let t = 0; t <= tickCount; t += 1) {
    const v = lo + t * step;
    const y = yAt(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${o.width - padR}" y2="${y}" stroke="#e3ddd2" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b6558">${tickLabel(v)}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const dots = points.map((p, i) => {
    const anchor = i === 0 ? 'start' : (i === points.length - 1 ? 'end' : 'middle');
    const lx = i === 0 ? xAt(i) + 4 : (i === points.length - 1 ? xAt(i) - 4 : xAt(i));
    // A point near the top gets its label below it, so it never
    // collides with the top gridline's tick label.
    const ly = yAt(p.y) < padT + 26 ? yAt(p.y) + 18 : yAt(p.y) - 10;
    return `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="4" fill="#fff" stroke="${o.color}" stroke-width="2"/>`
    + `<text x="${lx}" y="${ly}" text-anchor="${anchor}" font-size="11" font-weight="700" fill="#1b2a4a">${fmtNum(p.y)}${o.unit}</text>`
    + `<text x="${xAt(i)}" y="${o.height - 8}" text-anchor="middle" font-size="11" fill="#6b6558">${esc(p.x)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${o.width} ${o.height}" role="img" aria-label="折れ線グラフ" width="100%">${grid}`
    + `<path d="${path}" fill="none" stroke="${o.color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`;
}

// A horizontal bar chart. items: [{label, value, note}]. Values are
// shown at the end of each bar; the longest bar fills the width.
export function barChart(items, opts) {
  const o = Object.assign({ width: 640, rowH: 34, unit: '', color: '#c8452c', max: null }, opts || {});
  const max = o.max === null ? Math.max(...items.map((i) => i.value)) : o.max;
  const labelW = 92, valueW = 92, padT = 6;
  const barW = o.width - labelW - valueW - 16;
  const height = padT + items.length * o.rowH + 8;
  const rows = items.map((item, i) => {
    const y = padT + i * o.rowH;
    const w = Math.max(2, (barW * item.value) / max);
    return `<text x="0" y="${y + 20}" font-size="12" fill="#1b2a4a">${esc(item.label)}</text>`
      + `<rect x="${labelW}" y="${y + 6}" width="${w}" height="18" rx="3" fill="${item.color || o.color}"/>`
      + `<text x="${labelW + w + 8}" y="${y + 20}" font-size="12" font-weight="700" fill="#1b2a4a">${fmtNum(item.value)}${o.unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${o.width} ${height}" role="img" aria-label="棒グラフ" width="100%">${rows}</svg>`;
}

// Grouped bars: two series side by side per category.
// series: [{label, color}], groups: [{label, a, b}].
export function groupedBars(groups, series, opts) {
  const o = Object.assign({ width: 640, rowH: 46, unit: '' }, opts || {});
  const max = Math.max(...groups.flatMap((g) => [g.a, g.b]));
  const labelW = 108, valueW = 8, padT = 8;
  const barW = o.width - labelW - valueW - 16;
  const height = padT + groups.length * o.rowH + 26;
  const rows = groups.map((g, i) => {
    const y = padT + i * o.rowH;
    const wa = Math.max(2, (barW * g.a) / max);
    const wb = Math.max(2, (barW * g.b) / max);
    return `<text x="0" y="${y + 14}" font-size="12" font-weight="700" fill="#1b2a4a">${esc(g.label)}</text>`
      + `<rect x="${labelW}" y="${y + 2}" width="${wa}" height="13" rx="3" fill="${series[0].color}"/>`
      + `<text x="${labelW + wa + 6}" y="${y + 13}" font-size="11" fill="#1b2a4a">${fmtNum(g.a)}${o.unit}</text>`
      + `<rect x="${labelW}" y="${y + 18}" width="${wb}" height="13" rx="3" fill="${series[1].color}"/>`
      + `<text x="${labelW + wb + 6}" y="${y + 29}" font-size="11" fill="#1b2a4a">${fmtNum(g.b)}${o.unit}</text>`;
  }).join('');
  const legend = series.map((s, i) =>
    `<rect x="${labelW + i * 150}" y="${height - 16}" width="12" height="12" rx="2" fill="${s.color}"/>`
    + `<text x="${labelW + i * 150 + 18}" y="${height - 5}" font-size="12" fill="#1b2a4a">${esc(s.label)}</text>`).join('');
  return `<svg viewBox="0 0 ${o.width} ${height}" role="img" aria-label="比較棒グラフ" width="100%">${rows}${legend}</svg>`;
}

// A three-part stacked bar for the age structure, with a legend.
export function ageStack(u15, w, o65, total) {
  const width = 640, height = 96;
  const p15 = (u15 / total) * 100, pw = (w / total) * 100, p65 = (o65 / total) * 100;
  const w15 = (width * u15) / total, ww = (width * w) / total, w65 = width - w15 - ww;
  const seg = (x, wd, fill, label) =>
    `<rect x="${x}" y="14" width="${wd}" height="30" fill="${fill}"/>`
    + `<text x="${x + wd / 2}" y="33" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${label}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="年齢構成の帯グラフ" width="100%">`
    + seg(0, w15, '#d98e32', `${p15.toFixed(1)}%`)
    + seg(w15, ww, '#21406b', `${pw.toFixed(1)}%`)
    + seg(w15 + ww, w65, '#c8452c', `${p65.toFixed(1)}%`)
    + `<text x="0" y="66" font-size="12" fill="#1b2a4a"><tspan fill="#d98e32">■</tspan> 15歳未満　`
    + `<tspan fill="#21406b">■</tspan> 15〜64歳　<tspan fill="#c8452c">■</tspan> 65歳以上</text>`
    + `<text x="0" y="88" font-size="11" fill="#6b6558">3つの割合の合計は、公表値の丸めのため100.0%にならない年があります。</text></svg>`;
}

export function fmtNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
