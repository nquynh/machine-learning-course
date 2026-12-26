// 5.2 Random shuffle vs time split on VN-Index-like prices -> leakage R²
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 1250;
  let P = [], mode = 'shuffle', idx = Array.from({ length: N }, (_, i) => i);
  const gen = () => {
    P = [960]; idx = Array.from({ length: N }, (_, i) => i);
    for (let t = 1; t < N; t++) { const drift = t < 500 ? 0.0008 : t < 560 ? -0.006 : 0.0004; P.push(Math.max(300, P[t - 1] * (1 + drift + 0.012 * g()))); }
  };
  gen();
  // k-nearest-neighbour regression (k=3) on the day index
  const fit = tr => {
    const xs = tr.map(i => i / N), ys = tr.map(i => P[i]);
    const f = x => { const q = x / N; const d = xs.map((v, k) => [Math.abs(v - q), ys[k]]).sort((a, b) => a[0] - b[0]).slice(0, 3); return d.reduce((a, v) => a + v[1], 0) / 3; };
    const r2 = I => { const my = I.reduce((a, i) => a + P[i], 0) / I.length; let ss = 0, st = 0; I.forEach(i => { ss += (P[i] - f(i)) ** 2; st += (P[i] - my) ** 2; }); return 1 - ss / st; };
    return { f, r2 };
  };
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, N], dy: [500, 1400], box: { x: 60, y: 20, w: 556, h: 260 } });
  const draw = () => {
    svg.innerHTML = '';
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    let tr, te; if (mode === 'shuffle') { tr = idx.slice(0, 875); te = idx.slice(875); } else { tr = Array.from({ length: 875 }, (_, i) => i); te = Array.from({ length: N - 875 }, (_, i) => i + 875); }
    const { f, r2 } = fit(tr);
    frame(svg, m, { xlabel: T('Ngày giao dịch', 'Trading day'), ylabel: 'VN-Index', ticksX: 10, ticksY: 3, tfmt: v => Math.round(v), tfmtY: v => Math.round(v) });
    svg.append(s('path', { d: P.map((v, i) => `${i ? 'L' : 'M'}${m.X(i).toFixed(1)},${m.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: C.ink, 'stroke-width': 1.3, opacity: 0.55 }));
    const teS = new Set(te);
    P.forEach((v, i) => svg.append(s('circle', { cx: m.X(i), cy: m.Y(v), r: 1.6, fill: teS.has(i) ? C.o : C.a, opacity: teS.has(i) ? 0.9 : 0.35 })));
    svg.append(s('path', { d: Array.from({ length: 200 }, (_, k) => { const x = k / 199 * N; return `${k ? 'L' : 'M'}${m.X(x).toFixed(1)},${m.Y(f(x)).toFixed(1)}`; }).join(''), fill: 'none', stroke: C.g, 'stroke-width': 2.4 }));
    if (mode === 'time') svg.append(s('line', { x1: m.X(875), y1: 20, x2: m.X(875), y2: 280, stroke: C.r, 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
    const a = r2(tr), b = r2(te);
    note.innerHTML = `<b style="color:${C.a}">●</b> Train · <b style="color:${C.o}">●</b> Test · <b style="color:${C.g}">—</b> ${T('mô hình (k-NN, k = 3)', 'model (k-NN, k = 3)')}<br>R² train = <b>${a.toFixed(3)}</b> · R² test = <b style="color:${b > 0.8 ? C.r : C.g}">${b.toFixed(3)}</b> — ${mode === 'shuffle' ? T('ẢO! Điểm test nằm rải khắp mọi thời kỳ, "hàng xóm" của chúng nằm trong train.', 'FAKE! Test points are spread across all periods; their "neighbours" are in train.') : T('TRUNG THỰC. Test là tương lai (sau vạch đỏ) mà mô hình chưa từng thấy.', 'HONEST. Test is the future (right of the red line) the model has never seen.')}`;
  };
  const bS = btn('Xáo trộn / Shuffle', () => set('shuffle')), bT = btn('Theo thời gian / Time split', () => set('time'));
  const set = v => { mode = v; bS.className = 'b ' + (v === 'shuffle' ? 'p' : ''); bT.className = 'b ' + (v === 'time' ? 'p' : ''); draw(); };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('điểm số ảo khi chia sai dữ liệu', 'the fake score from a wrong split')),
    h('p', { class: 'sub' }, T('Giá chỉ số mô phỏng 1.250 ngày (có đợt tăng mạnh, sụp năm 2020, phục hồi). Mô hình chỉ là "láng giềng gần nhất" theo ngày (k = 3). Đổi cách chia và so R² test.', 'Simulated 1,250-day index (rally, 2020 crash, recovery). The model is just a curve in time. Switch the split and compare test R².')),
    svg, h('div', { class: 'row' }, bS, bT), note));
  set('shuffle');
}
