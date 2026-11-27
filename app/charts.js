// NusaData charts — small dependency-free SVG chart builders.
// Each function returns an SVG string drawn from plain arrays, so the site
// needs no chart library and no network. Colours come from the site palette.

const PALETTE = ['#0e7a6d', '#e8a33d', '#3f6fb5', '#c4544a', '#7a5fb0', '#4d9e57', '#b5659e', '#5b8a8a', '#8a6d3b', '#607d8b', '#90a4ae', '#a1887f'];

function svgEl(tag, attrs) {
  const parts = Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ');
  return `<${tag} ${parts}/>`;
}

function niceMin(values) {
  const m = Math.min(...values);
  return m >= 0 ? 0 : Math.floor(m * 1.15);
}
function niceMax(values) {
  const m = Math.max(...values);
  return m <= 0 ? 0 : Math.ceil(m * 1.12);
}

// Line/area chart for a yearly series. opts: {unit, color, height}
function lineChart(series, opts = {}) {
  const w = 640, h = opts.height || 260, padL = 46, padR = 14, padT = 14, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const lo = niceMin(series.values), hi = niceMax(series.values);
  const x = i => padL + (iw * i) / (series.values.length - 1);
  const y = v => padT + ih - ((v - lo) / (hi - lo)) * ih;
  let out = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Line chart">`;
  for (let g = 0; g <= 4; g++) {
    const gv = lo + ((hi - lo) * g) / 4, gy = y(gv);
    out += svgEl('line', { x1: padL, y1: gy, x2: w - padR, y2: gy, class: 'grid' });
    out += `<text x="${padL - 6}" y="${gy + 4}" class="axis" text-anchor="end">${gv.toFixed(1)}</text>`;
  }
  const pts = series.values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  out += `<polygon points="${padL},${y(lo)} ${pts} ${x(series.values.length - 1)},${y(lo)}" class="area" fill="${opts.color || PALETTE[0]}" opacity="0.14" stroke="none"/>`;
  out += `<polyline points="${pts}" fill="none" stroke="${opts.color || PALETTE[0]}" stroke-width="2.5" stroke-linejoin="round"/>`;
  series.values.forEach((v, i) => {
    out += svgEl('circle', { cx: x(i), cy: y(v), r: 3.5, fill: opts.color || PALETTE[0] });
    out += `<text x="${x(i)}" y="${y(v) - 9}" class="point" text-anchor="middle">${v}</text>`;
    out += `<text x="${x(i)}" y="${h - 8}" class="axis" text-anchor="middle">${series.years[i]}</text>`;
  });
  out += '</svg>';
  return out;
}

// Horizontal bar chart for labelled values. opts: {unit, max}
function barChart(rows, opts = {}) {
  const rowH = 30, padL = 168, padR = 56, w = 640;
  const h = rows.length * rowH + 8;
  const max = opts.max || Math.max(...rows.map(r => r[1]));
  let out = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Bar chart">`;
  rows.forEach((r, i) => {
    const y0 = i * rowH + 4, bw = Math.max(2, ((w - padL - padR) * r[1]) / max);
    out += `<text x="${padL - 8}" y="${y0 + 15}" class="bar-label" text-anchor="end">${r[0]}</text>`;
    out += svgEl('rect', { x: padL, y: y0 + 3, width: bw, height: 16, rx: 3, fill: PALETTE[i % PALETTE.length] });
    out += `<text x="${padL + bw + 7}" y="${y0 + 15}" class="bar-value">${r[1]}${opts.unit || ''}</text>`;
  });
  out += '</svg>';
  return out;
}

// Donut chart from [label, value] rows; returns svg + legend html.
function donutChart(rows, centerLabel) {
  const size = 240, cx = size / 2, cy = size / 2, rO = 108, rI = 68;
  const total = rows.reduce((s, r) => s + r[1], 0);
  let angle = -Math.PI / 2, out = `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="Donut chart">`;
  rows.forEach((row, i) => {
    const frac = row[1] / total, a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const p = (a, r) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    out += `<path d="M ${p(angle, rO)} A ${rO} ${rO} 0 ${large} 1 ${p(a1, rO)} L ${p(a1, rI)} A ${rI} ${rI} 0 ${large} 0 ${p(angle, rI)} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
    angle = a1;
  });
  out += `<text x="${cx}" y="${cy - 2}" class="donut-center" text-anchor="middle">${centerLabel}</text>`;
  out += `<text x="${cx}" y="${cy + 18}" class="donut-sub" text-anchor="middle">share of total</text></svg>`;
  const legend = rows.map((r, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${r[0]} — <strong>${r[1]}%</strong></li>`).join('');
  return `<div class="donut-wrap">${out}<ul class="legend">${legend}</ul></div>`;
}

// Population pyramid: rows of [group, male %, female %].
function pyramidChart(rows) {
  const rowH = 21, w = 640, mid = w / 2, maxV = 5;
  const h = rows.length * rowH + 26;
  const scale = v => (v / maxV) * (mid - 70);
  let out = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Population pyramid">`;
  out += `<text x="${mid - 76}" y="14" class="pyr-head" text-anchor="end">Male %</text>`;
  out += `<text x="${mid + 76}" y="14" class="pyr-head">Female %</text>`;
  rows.forEach((r, i) => {
    const y0 = 20 + i * rowH;
    out += svgEl('rect', { x: mid - scale(r[1]), y: y0 + 2, width: scale(r[1]), height: rowH - 6, fill: '#3f6fb5' });
    out += svgEl('rect', { x: mid, y: y0 + 2, width: scale(r[2]), height: rowH - 6, fill: '#c4544a' });
    out += `<text x="${mid - scale(r[1]) - 6}" y="${y0 + 14}" class="axis" text-anchor="end">${r[1]}</text>`;
    out += `<text x="${mid + scale(r[2]) + 6}" y="${y0 + 14}" class="axis">${r[2]}</text>`;
    out += `<text x="${mid}" y="${y0 + 14}" class="pyr-group" text-anchor="middle">${r[0]}</text>`;
  });
  out += '</svg>';
  return out;
}
