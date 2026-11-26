// NusaData chart helpers: small dependency-free SVG charts drawn from the
// series in data.js. Each helper returns an SVG string with labelled axes,
// value labels and a title, so charts stay readable in screenshots and for
// screen readers (role="img" with an aria-label summary).

const NS = '';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function axisLabel(x, y, text, anchor = 'middle') {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="ax">${esc(text)}</text>`;
}

// Vertical bar chart for a [{year, value}] series. Handles negative values.
export function barChart(series, { width = 640, height = 300, unit = '', color = 'var(--teal)' } = {}) {
  const pad = { l: 44, r: 10, t: 16, b: 30 };
  const values = series.map((d) => d.value);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const span = max - min || 1;
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const y = (v) => pad.t + ((max - v) / span) * ih;
  const step = iw / series.length;
  const bw = Math.max(6, step * 0.62);
  let out = `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Bar chart, values from ${series[0].year} to ${series[series.length - 1].year}${NS}">`;
  for (let i = 0; i <= 4; i++) {
    const v = min + (span * i) / 4;
    out += `<line x1="${pad.l}" x2="${width - pad.r}" y1="${y(v)}" y2="${y(v)}" class="grid"/>`;
    out += axisLabel(pad.l - 6, y(v) + 4, v.toFixed(Math.abs(span) < 10 ? 1 : 0), 'end');
  }
  out += `<line x1="${pad.l}" x2="${width - pad.r}" y1="${y(0)}" y2="${y(0)}" class="zero"/>`;
  series.forEach((d, i) => {
    const cx = pad.l + step * i + step / 2;
    const top = y(Math.max(0, d.value));
    const bottom = y(Math.min(0, d.value));
    out += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${d.value < 0 ? 'var(--rust)' : color}"><title>${d.year}: ${d.value}${unit}</title></rect>`;
    if (series.length <= 12) out += axisLabel(cx, height - 8, String(d.year));
    else if (i % 2 === 0) out += axisLabel(cx, height - 8, String(d.year));
  });
  return out + '</svg>';
}

// Line chart with dots and an end label, for a [{year, value}] series.
export function lineChart(series, { width = 640, height = 300, unit = '', color = 'var(--teal)' } = {}) {
  const pad = { l: 44, r: 52, t: 16, b: 30 };
  const values = series.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const slack = (max - min || 1) * 0.15;
  const lo = min - slack;
  const hi = max + slack;
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const x = (i) => pad.l + (i / (series.length - 1)) * iw;
  const y = (v) => pad.t + ((hi - v) / (hi - lo)) * ih;
  let out = `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Line chart from ${series[0].year} to ${series[series.length - 1].year}">`;
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    out += `<line x1="${pad.l}" x2="${width - pad.r}" y1="${y(v)}" y2="${y(v)}" class="grid"/>`;
    out += axisLabel(pad.l - 6, y(v) + 4, v.toFixed(1), 'end');
  }
  const points = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  series.forEach((d, i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="3.5" fill="${color}"><title>${d.year}: ${d.value}${unit}</title></circle>`;
    if (i % Math.ceil(series.length / 6) === 0 || i === series.length - 1) out += axisLabel(x(i), height - 8, String(d.year));
  });
  const last = series[series.length - 1];
  out += `<text x="${(x(series.length - 1) + 8).toFixed(1)}" y="${(y(last.value) + 4).toFixed(1)}" class="endlabel">${last.value}${esc(unit)}</text>`;
  return out + '</svg>';
}

// Horizontal bars for labelled shares (sectors, provinces, HDI…).
export function hbarChart(rows, { width = 640, rowH = 30, unit = '%', max = null, color = 'var(--teal)' } = {}) {
  const labelW = 168;
  const valueW = 58;
  const top = 6;
  const height = top * 2 + rows.length * rowH;
  const peak = max ?? Math.max(...rows.map((r) => r.value));
  const iw = width - labelW - valueW;
  let out = `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Horizontal bar chart of ${esc(rows[0].label)} and ${rows.length - 1} more">`;
  rows.forEach((r, i) => {
    const yy = top + i * rowH;
    const w = Math.max(2, (r.value / peak) * iw);
    out += `<text x="${labelW - 8}" y="${yy + rowH / 2 + 4}" text-anchor="end" class="hlabel">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${yy + 4}" width="${w.toFixed(1)}" height="${rowH - 9}" rx="3" fill="${r.color || color}"><title>${esc(r.label)}: ${r.value}${unit}</title></rect>`;
    out += `<text x="${(labelW + w + 7).toFixed(1)}" y="${yy + rowH / 2 + 4}" class="hvalue">${r.value}${esc(unit)}</text>`;
  });
  return out + '</svg>';
}

// Population pyramid: mirrored horizontal bars from AGE_GROUPS rows.
export function pyramidChart(groups, { width = 640, rowH = 21 } = {}) {
  const mid = width / 2;
  const labelW = 44;
  const peak = Math.max(...groups.flatMap((g) => [g.male, g.female]));
  const half = (mid - labelW / 2 - 34) / peak;
  const height = groups.length * rowH + 26;
  let out = `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Population pyramid by age group and sex, percent of population">`;
  out += `<text x="${mid - labelW / 2 - 8}" y="14" text-anchor="end" class="hlabel">Male</text>`;
  out += `<text x="${mid + labelW / 2 + 8}" y="14" class="hlabel">Female</text>`;
  groups.forEach((g, i) => {
    const yy = 20 + i * rowH;
    const mw = g.male * half;
    const fw = g.female * half;
    out += `<rect x="${(mid - labelW / 2 - mw).toFixed(1)}" y="${yy + 2}" width="${mw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="var(--teal)"><title>Age ${g.group}, male: ${g.male}%</title></rect>`;
    out += `<rect x="${(mid + labelW / 2).toFixed(1)}" y="${yy + 2}" width="${fw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="var(--gold)"><title>Age ${g.group}, female: ${g.female}%</title></rect>`;
    out += `<text x="${mid}" y="${yy + rowH / 2 + 3}" text-anchor="middle" class="hlabel">${esc(g.group)}</text>`;
    out += `<text x="${(mid - labelW / 2 - mw - 5).toFixed(1)}" y="${yy + rowH / 2 + 3}" text-anchor="end" class="hvalue">${g.male}</text>`;
    out += `<text x="${(mid + labelW / 2 + fw + 5).toFixed(1)}" y="${yy + rowH / 2 + 3}" class="hvalue">${g.female}</text>`;
  });
  return out + '</svg>';
}

// Donut of two or more shares that sum to 100.
export function donutChart(parts, { size = 220 } = {}) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  let offset = 0;
  let out = `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="Donut chart: ${parts.map((p) => `${esc(p.label)} ${p.value}%`).join(', ')}">`;
  for (const p of parts) {
    const len = (p.value / 100) * c;
    out += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p.color}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"><title>${esc(p.label)}: ${p.value}%</title></circle>`;
    offset += len;
  }
  out += `<text x="${size / 2}" y="${size / 2 - 2}" text-anchor="middle" class="donutbig">${parts[0].value}%</text>`;
  out += `<text x="${size / 2}" y="${size / 2 + 18}" text-anchor="middle" class="ax">${esc(parts[0].label)}</text>`;
  return out + '</svg>';
}
