// kit.js — small helpers shared by every interactive simulation.
export const C = {
  a:'#2563eb', o:'#f97316', g:'#16a34a', r:'#dc2626', p:'#7c3aed',
  y:'#eab308', c:'#0891b2', grid:'#e5e7eb', ink:'#14213d', mut:'#6b7280', soft:'#dbe3f0'
};
const NS = 'http://www.w3.org/2000/svg';

// Create an HTML element: h('div', {class:'x', onclick:fn}, child...)
export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (v !== undefined && v !== null) el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) {
    if (kid == null) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

// Create an SVG element: s('circle', {cx:10, cy:10, r:5, fill:'red'})
export function s(tag, attrs = {}, ...kids) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) {
    if (kid == null) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

export function btn(label, fn, cls = '') {
  return h('button', { class: 'b ' + cls, onclick: fn }, label);
}

// slider({label, min, max, step, value, oninput}) -> {el, input, get}
export function slider(o) {
  const val = h('span', { class: 'val' });
  const input = h('input', { type: 'range', min: o.min, max: o.max, step: o.step ?? 1, value: o.value });
  const show = v => (val.textContent = o.fmt ? o.fmt(+v) : (+v).toFixed(o.dp ?? 0));
  show(o.value);
  input.addEventListener('input', () => { show(input.value); o.oninput && o.oninput(+input.value); });
  const el = h('div', { class: 'ctl' }, h('label', {}, o.label), input, val);
  return { el, input, get: () => +input.value, set: v => { input.value = v; show(v); } };
}

export function rnd(a, b) { return a + Math.random() * (b - a); }
export function fmt(x, d = 1) { return (+x).toFixed(d); }
export function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

// Map data coordinates to SVG pixel coordinates inside a box.
export function mapper({ dx = [0, 1], dy = [0, 1], box = { x: 56, y: 20, w: 560, h: 330 } } = {}) {
  const X = v => box.x + (v - dx[0]) / (dx[1] - dx[0]) * box.w;
  const Y = v => box.y + box.h - (v - dy[0]) / (dy[1] - dy[0]) * box.h;
  const Xi = px => dx[0] + (px - box.x) / box.w * (dx[1] - dx[0]);
  const Yi = py => dy[0] + (box.y + box.h - py) / box.h * (dy[1] - dy[0]);
  return { X, Y, Xi, Yi, box, dx, dy };
}

// Draw axes, grid and labels into an existing svg.
export function frame(svg, m, { xlabel = '', ylabel = '', ticksX = 5, ticksY = 5, tfmt = v => (+v).toFixed(1), tfmtY = null } = {}) {
  const fy = tfmtY || tfmt;
  const { box, dx, dy } = m;
  const g = s('g');
  for (let i = 0; i <= (ticksX > 0 ? ticksX : -1); i++) {
    const v = dx[0] + (dx[1] - dx[0]) * i / ticksX, x = m.X(v);
    g.append(s('line', { x1: x, y1: box.y, x2: x, y2: box.y + box.h, stroke: C.grid }));
    g.append(s('text', { x, y: box.y + box.h + 18, 'text-anchor': 'middle', 'font-size': 12, fill: C.mut }, tfmt(v)));
  }
  for (let i = 0; i <= (ticksY > 0 ? ticksY : -1); i++) {
    const v = dy[0] + (dy[1] - dy[0]) * i / ticksY, y = m.Y(v);
    g.append(s('line', { x1: box.x, y1: y, x2: box.x + box.w, y2: y, stroke: C.grid }));
    g.append(s('text', { x: box.x - 8, y: y + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.mut }, fy(v)));
  }
  g.append(s('line', { x1: box.x, y1: box.y + box.h, x2: box.x + box.w, y2: box.y + box.h, stroke: C.ink, 'stroke-width': 1.5 }));
  g.append(s('line', { x1: box.x, y1: box.y, x2: box.x, y2: box.y + box.h, stroke: C.ink, 'stroke-width': 1.5 }));
  if (xlabel) g.append(s('text', { x: box.x + box.w / 2, y: box.y + box.h + 40, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600 }, xlabel));
  if (ylabel) g.append(s('text', { x: 16, y: box.y + box.h / 2, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600, transform: `rotate(-90 16 ${box.y + box.h / 2})` }, ylabel));
  svg.append(g);
}

export function dot(m, x, y, r = 5, fill = C.a, extra = {}) {
  return s('circle', { cx: m.X(x), cy: m.Y(y), r, fill, ...extra });
}
export function txt(x, y, str, o = {}) {
  return s('text', { x, y, 'font-size': 13, fill: C.ink, ...o }, str);
}

export function mean(v) { return v.reduce((a, b) => a + b, 0) / v.length; }
export function std(v) {
  const mu = mean(v);
  return Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / v.length);
}
export function pearson(x, y) {
  const mx = mean(x), my = mean(y);
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < x.length; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
  return sxy / Math.sqrt(sxx * syy);
}
export function polyfit(x, y, deg) {
  // least squares via normal equations with small ridge term
  const n = deg + 1;
  const A = Array.from({ length: n }, () => Array(n).fill(0)), b = Array(n).fill(0);
  for (let i = 0; i < x.length; i++) {
    const p = Array.from({ length: n }, (_, k) => x[i] ** k);
    for (let r = 0; r < n; r++) { b[r] += p[r] * y[i]; for (let c = 0; c < n; c++) A[r][c] += p[r] * p[c]; }
  }
  // gaussian elimination
  for (let i = 0; i < n; i++) {
    let piv = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
    [A[i], A[piv]] = [A[piv], A[i]]; [b[i], b[piv]] = [b[piv], b[i]];
    for (let r = i + 1; r < n; r++) {
      const f = A[r][i] / (A[i][i] || 1e-12);
      for (let c = i; c < n; c++) A[r][c] -= f * A[i][c];
      b[r] -= f * b[i];
    }
  }
  const co = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sm = b[i]; for (let c = i + 1; c < n; c++) sm -= A[i][c] * co[c];
    co[i] = sm / (A[i][i] || 1e-12);
  }
  return co;
}
export function polyval(co, x) { return co.reduce((s2, c, k) => s2 + c * x ** k, 0); }

// UI strings used inside simulations
export const UI = {
  vi: { tryit: 'Thử ngay', newData: 'Dữ liệu mới', reset: 'Đặt lại', level: 'San bằng', mean: 'Trung bình', addOutlier: 'Thêm giá trị bất thường', removeOutlier: 'Bỏ giá trị bất thường', addStudent: 'Thêm dữ liệu', noise: 'Mức nhiễu', steps: 'Bước', showLine: 'Hiện đường hồi quy', hideLine: 'Ẩn đường hồi quy', train: 'Huấn luyện', test: 'Kiểm định', next: 'Bước tiếp', predict: 'Dự đoán', correct: 'Đúng', wrong: 'Sai', positive: 'Dương tính', negative: 'Âm tính' },
  en: { tryit: 'Try it', newData: 'New data', reset: 'Reset', level: 'Level the bars', mean: 'Mean', addOutlier: 'Add an outlier', removeOutlier: 'Remove outlier', addStudent: 'Add a point', noise: 'Noise level', steps: 'Steps', showLine: 'Show regression line', hideLine: 'Hide regression line', train: 'Training', test: 'Test', next: 'Next step', predict: 'Predict', correct: 'Correct', wrong: 'Wrong', positive: 'Positive', negative: 'Negative' }
};
