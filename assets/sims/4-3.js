// 4.3 Choosing k: elbow + silhouette
import { kmeans, silhouette } from '../kmeans.js';
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const COL = [C.a, C.p, C.o, C.g, C.c, C.r, '#84cc16', '#db2777'];
  let pts = [];
  const gen = () => {
    const cs = [[30, 6], [120, 25], [60, 40], [220, 8]];
    pts = []; cs.forEach(([x, y]) => { for (let i = 0; i < 60; i++) pts.push([Math.max(5, x + 22 * g()), Math.max(0, y + 6 * g())]); });
  };
  gen();
  let k = 3, res = null, curve = null;
  const computeCurve = () => { curve = []; for (let kk = 1; kk <= 8; kk++) { const r = kmeans(pts, kk, 7 + kk); curve.push({ k: kk, sse: r.sse, sil: kk < 2 ? null : silhouette(pts, r.assign, kk) }); } };
  const svg = s('svg', { viewBox: '0 0 640 330' }), svg2 = s('svg', { viewBox: '0 0 640 245' });
  const m = mapper({ dx: [0, 300], dy: [0, 60], box: { x: 60, y: 20, w: 556, h: 250 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    res = kmeans(pts, k, 7 + k);
    const sil = k < 2 ? null : silhouette(pts, res.assign, k);
    svg.innerHTML = ''; svg2.innerHTML = '';
    frame(svg, m, { xlabel: T('Chi tiêu / giao dịch (nghìn đồng)', 'Spend / transaction (thousand VND)'), ylabel: T('Giao dịch / tháng', 'Transactions / month'), ticksX: 6, ticksY: 6, tfmt: v => Math.round(v) });
    pts.forEach((p, i) => svg.append(s('circle', { cx: m.X(p[0]), cy: m.Y(p[1]), r: 4.5, fill: COL[res.assign[i]], opacity: 0.72 })));
    res.cents.forEach((c, j) => svg.append(s('path', { d: `M${m.X(c[0]) - 7} ${m.Y(c[1])}L${m.X(c[0]) + 7} ${m.Y(c[1])}M${m.X(c[0])} ${m.Y(c[1]) - 7}L${m.X(c[0])} ${m.Y(c[1]) + 7}`, stroke: C.ink, 'stroke-width': 3 })));
    // second chart: SSE (elbow) and silhouette
    const m2 = mapper({ dx: [0.5, 8.5], dy: [0, Math.max(...curve.map(c => c.sse)) * 1.05], box: { x: 60, y: 20, w: 556, h: 160 } });
    frame(svg2, m2, { xlabel: T('Số cụm k', 'Number of clusters k'), ylabel: T('SSE (inertia)', 'SSE (inertia)'), ticksX: 8, ticksY: 3, tfmt: v => Math.round(v) });
    const path = curve.map((c, i) => (i ? 'L' : 'M') + m2.X(c.k) + ' ' + m2.Y(c.sse)).join('');
    svg2.append(s('path', { d: path, stroke: C.r, fill: 'none', 'stroke-width': 3 }));
    curve.forEach(c => svg2.append(s('circle', { cx: m2.X(c.k), cy: m2.Y(c.sse), r: c.k === k ? 7 : 4.5, fill: c.k === k ? C.r : '#fca5a5' })));
    curve.forEach(c => { if (c.sil != null) svg2.append(s('text', { x: m2.X(c.k), y: 196, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: c.sil > 0.55 ? C.g : C.mut }, 's=' + c.sil.toFixed(2))); });
    svg2.append(s('text', { x: m2.X(8.5), y: 32, 'text-anchor': 'end', 'font-size': 12, fill: C.r, 'font-weight': 700 }, T('SSE theo k (tìm khuỷu tay)', 'SSE vs k (find the elbow)')));
    const bestK = curve.reduce((b, c) => (c.sil != null && c.sil > (b.sil ?? -1) ? c : b), { sil: -1 }).k;
    note.innerHTML = `k = <b>${k}</b> · SSE = <b>${res.sse.toFixed(0)}</b> · silhouette = <b style="color:${sil > 0.55 ? C.g : C.ink}">${sil == null ? '—' : sil.toFixed(2)}</b> · ${T('k có silhouette cao nhất:', 'k with highest silhouette:')} <b style="color:${C.g}">${bestK}</b>`;
  };
  const sl = slider({ label: 'k', min: 1, max: 8, step: 1, value: k, oninput: v => { k = v; draw(); } });
  computeCurve();
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('chọn số cụm hợp lý', 'choosing a sensible k')),
    h('p', { class: 'sub' }, T('Kéo k. Đồ thị dưới: SSE (đỏ) và silhouette "s=" cho từng k. Đường SSE thường "gãy" đúng tại k hợp lý.', 'Drag k. Lower chart: SSE (red) and silhouette "s=" per k. The SSE curve usually "bends" at a sensible k.')),
    svg, sl.el, svg2, note));
  draw();
}
