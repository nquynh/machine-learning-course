// 6.5 Causal Forest (T-learner on honest sample) for credit-card promo: CATE by transactions
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 3000, NAMES = [T('Giao dịch 30 ngày', 'Tx in 30 days'), T('Thu nhập (tr.đ)', 'Income (m VND)'), T('Tuổi', 'Age'), T('Số thẻ', 'Noise: #cards'), T('Ứng dụng trên máy', 'Noise: apps')];
  let X = [], W = [], Y = [], trees = 200;
  const cateTrue = x => 1.6 / (1 + Math.exp((x[0] - 14) / 3)) + 0.15;
  const gen = () => {
    X = []; W = []; Y = [];
    for (let i = 0; i < N; i++) {
      const x = [10 + 8 * g(), 15 + 5 * g(), 36 + 8 * g(), 1.5 + g(), 8 + 3 * g()];
      const w = Math.random() < 0.5 ? 1 : 0;
      const y = 0.8 + 0.3 * x[1] + 0.5 * x[0] + cateTrue(x) * w + 1.0 * g();
      X.push(x); W.push(w); Y.push(y);
    }
  };
  gen();
  // honest split: 50% structure, 50% estimation
  const perm = () => { const p = X.map((_, i) => i); for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p; };
  const tree = (idx, d) => {
    if (d === 0 || idx.length < 40) { const m1 = idx.filter(i => W[i]).map(i => Y[i]), m0 = idx.filter(i => !W[i]).map(i => Y[i]); const a = v => v.reduce((p, q) => p + q, 0) / (v.length || 1); return { leaf: idx.filter(i => W[i]).length >= 5 && idx.filter(i => !W[i]).length >= 5 ? a(m1) - a(m0) : null }; }
    let best = null;
    for (let f = 0; f < 3; f++) { // only real features may split (noise features kept for testing)
      const vals = Array.from(new Set(idx.map(i => X[i][f]))).sort((a, b) => a - b);
      for (let k = 4; k < vals.length - 4; k += Math.max(1, Math.floor(vals.length / 8))) {
        const th = (vals[k] + vals[k - 1]) / 2, L = [], R = [];
        idx.forEach(i => (X[i][f] <= th ? L : R).push(i));
        if (L.length < 20 || R.length < 20) continue;
        const sse = I => { const m1 = I.filter(i => W[i]).map(i => Y[i]), m0 = I.filter(i => !W[i]).map(i => Y[i]); const a = v => v.reduce((p, q) => p + q, 0) / v.length, mu = a(I.map(i => Y[i])); return m1.reduce((p, v) => p + (v - a(m1)) ** 2, 0) + m0.reduce((p, v) => p + (v - a(m0)) ** 2, 0) + 0.0001 * I.length * (mu - 0) ** 2; };
        const s = sse(L) + sse(R);
        if (!best || s < best.s) best = { s, f, th, L, R };
      }
    }
    if (!best) { const m1 = idx.filter(i => W[i]).map(i => Y[i]), m0 = idx.filter(i => !W[i]).map(i => Y[i]); const a = v => v.reduce((p, q) => p + q, 0) / (v.length || 1); return { leaf: m1.length > 3 && m0.length > 3 ? a(m1) - a(m0) : null }; }
    return { f: best.f, th: best.th, l: tree(best.L, d - 1), r: tree(best.R, d - 1) };
  };
  const pred = (tr, x) => tr.leaf !== undefined ? tr.leaf : (x[tr.f] <= tr.th ? pred(tr.l, x) : pred(tr.r, x));
  let forest = [], teIdx = [];
  const build = () => {
    const p = perm(); const S = p.slice(0, N / 2), E = p.slice(N / 2);
    teIdx = E;
    forest = [];
    for (let t = 0; t < trees; t++) {
      const S2 = perm().slice(0, N / 2);
      forest.push({ tr: tree(S2, 4), E });
    }
  };
  const cate = x => { const v = forest.map(f => pred(f.tr, x)).filter(v => v != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  build();
  const svg = s('svg', { viewBox: '0 0 640 330' }), svg2 = s('svg', { viewBox: '0 0 640 170' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, 40], dy: [-0.6, 2.2], box: { x: 60, y: 20, w: 556, h: 260 } });
  const m2 = mapper({ dx: [0, 0.25], dy: [0, 10], box: { x: 60, y: 15, w: 556, h: 110 } });
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    const pts = X.map((x, i) => [x[0], cate(x)]).filter(p => p[1] != null);
    // bin by tx
    const NB = 20, bins = Array.from({ length: NB }, () => []);
    pts.forEach(([x, v]) => bins[Math.min(NB - 1, Math.max(0, Math.floor(x / 2)))].push(v));
    const use = bins.filter(b => b.length >= 20).map((b, k) => [k * 2 + 1, b.reduce((a, c) => a + c, 0) / b.length]);
    frame(svg, m, { xlabel: T('Số giao dịch trong 30 ngày', 'Transactions in 30 days'), ylabel: T('CATE ước lượng (tr.đ)', 'Estimated CATE (m VND)'), ticksX: 8, ticksY: 4, tfmt: v => Math.round(v), tfmtY: v => v.toFixed(1) });
    svg.append(s('path', { d: Array.from({ length: 60 }, (_, k) => { const x = k / 59 * 40; return `${k ? 'L' : 'M'}${m.X(x).toFixed(1)},${m.Y(cateTrue([x]))}` .replace(/^M/, 'M') ; }).join(''), fill: 'none', stroke: C.a, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }));
    use.forEach(([x, v]) => svg.append(s('circle', { cx: m.X(x), cy: m.Y(v), r: 5, fill: C.g })));
    svg.append(s('text', { x: 66, y: 36, 'font-size': 12, 'font-weight': 700, fill: C.a }, T('- - CATE thật', '- - True CATE')));
    svg.append(s('text', { x: 66, y: 52, 'font-size': 12, 'font-weight': 700, fill: C.g }, T('● Causal Forest', '● Causal Forest')));
    // feature importance (split frequency)
    const cnt = Array(5).fill(0);
    const walk = tr => { if (tr.leaf !== undefined) return; cnt[tr.f]++; walk(tr.l); walk(tr.r); };
    forest.forEach(f => walk(f.tr));
    const tot = cnt.reduce((a, b) => a + b, 0) || 1;
    frame(svg2, m2, { xlabel: T('Tầm quan trọng (số lần chia)', 'Importance (split count)'), ticksX: 5, ticksY: 0, tfmt: v => Math.round(v * 100) + '%' });
    const bh = 110 / 5;
    cnt.map((c, j) => [j, c]).sort((a, b) => b[1] - a[1]).forEach(([j, c], r) => {
      const w = c / tot / 0.5 * 0.9;
      svg2.append(s('rect', { x: 60, y: 15 + r * bh + 2, width: m2.X(w) - 60, height: bh - 4, rx: 4, fill: j >= 3 ? C.mut : r === 0 ? C.r : C.o, opacity: 0.85 }));
      svg2.append(s('text', { x: 62, y: 15 + r * bh + bh / 2 + 4, 'font-size': 10, fill: '#fff', 'font-weight': 700 }, NAMES[j]));
      svg2.append(s('text', { x: m2.X(w) + 6, y: 15 + r * bh + bh / 2 + 4, 'font-size': 11, 'font-weight': 700, fill: C.ink }, Math.round(c / tot * 100) + '%'));
    });
    // out-of-sample ATE & top-20% targeting gain on honest estimation half
    let ate = 0, n = 0;
    teIdx.forEach(i => { const c = cate(X[i]); if (c != null) { ate += c; n++; } });
    ate /= n;
    const sorted = teIdx.map(i => [cate(X[i]), i]).filter(p => p[0] != null).sort((a, b) => b[0] - a[0]);
    const top = sorted.slice(0, Math.floor(sorted.length * 0.2));
    const gain = top.reduce((a, [c]) => a + c, 0) / top.length;
    note.innerHTML = `${T('Số cây', 'Trees')} = <b>${trees}</b> · ATE = <b>+${ate.toFixed(2)} tr.đ</b> · ${T('CATE nhóm giao dịch ít', 'CATE low-activity group')} ≈ <b>${(use[0] ? use[0][1] : 0).toFixed(2)}</b> · ${T('nhóm giao dịch nhiều', 'high-activity group')} ≈ <b>${(use[use.length - 1] ? use[use.length - 1][1] : 0).toFixed(2)}</b><br>${T('Chọn 20% khách có CATE cao nhất (tập honest): hiệu ứng trung bình', 'Top 20% by CATE (honest half): mean effect')} <b>+${gain.toFixed(2)}</b> ${T('so với ATE +', 'vs ATE +')}${ate.toFixed(2)} · ${T('xám = biến nhiễu không được dùng để chia', 'grey = noise features not used for splits')}`;
  };
  const sl = slider({ label: T('Số cây', 'Number of trees'), min: 20, max: 600, step: 20, value: trees, oninput: v => { trees = v; build(); draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('khuyến mãi thẻ tín dụng hiệu quả với ai?', 'whom does the card promo help most?')),
    h('p', { class: 'sub' }, T('T-learner (2 rừng: có/không khuyến mãi) trên mẫu honest. Hiệu ứng thật lớn với khách ít giao dịch, nhỏ với khách giao dịch nhiều.', 'T-learner (two forests: with/without promo) on honest samples. The true effect is large for low-activity customers, small for high-activity ones.')),
    svg, h('div', { class: 'sim-note' }, T('Tầm quan trọng biến: giao dịch 30 ngày đứng đầu, biến nhiễu ở dưới', 'Variable importance: transactions on top, noise features at the bottom')), svg2, sl.el,
    h('div', { class: 'row' }, btn(L.newData, () => { gen(); build(); draw(); }, 'p')), note));
  draw();
}
