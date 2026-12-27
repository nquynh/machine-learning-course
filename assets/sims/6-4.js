// 6.4 Double ML (Robinson) vs OLS: consumer loan -> spending, non-linear income effect
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 4000, TE = 2.0;
  let nl = 0.8, mode = 'dml', X = [], W = [], Y = [];
  const gfun = (inc, age, hist) => 1.0 * inc + nl * (0.08 * Math.max(0, inc - 18) ** 2 + 0.05 * (age - 40) ** 2 / 4 + 0.6 * Math.sin(hist / 6));
  const gen = () => {
    X = []; W = []; Y = [];
    for (let i = 0; i < N; i++) {
      const inc = 15 + 6 * g(), age = 36 + 10 * g(), hist = 6 + 3 * g();
      const lg = -2.6 + 0.45 * (inc - 15) - 0.12 * (age - 36) + 0.08 * (hist - 6);
      const w = Math.random() < 1 / (1 + Math.exp(-lg)) ? 1 : 0;
      X.push([inc, age, hist]); W.push(w);
      Y.push(gfun(inc, age, hist) + TE * w + 1.2 * g());
    }
  };
  gen();
  const ols = () => {
    // Y ~ 1 + W + X (linear)
    const f = i => [1, W[i], X[i][0], X[i][1], X[i][2]];
    const k = 5, A = Array.from({ length: k }, () => Array(k).fill(0)), b = Array(k).fill(0);
    for (let i = 0; i < N; i++) { const p = f(i); for (let r = 0; r < k; r++) { b[r] += p[r] * Y[i]; for (let c = 0; c < k; c++) A[r][c] += p[r] * p[c]; } }
    for (let i = 0; i < k; i++) { let pv = i; for (let r = i + 1; r < k; r++) if (Math.abs(A[r][i]) > Math.abs(A[pv][i])) pv = r; [A[i], A[pv]] = [A[pv], A[i]]; [b[i], b[pv]] = [b[pv], b[i]]; for (let r = i + 1; r < k; r++) { const q = A[r][i] / A[i][i]; for (let c = i; c < k; c++) A[r][c] -= q * A[i][c]; b[r] -= q * b[i]; } }
    const co = Array(k).fill(0); for (let i = k - 1; i >= 0; i--) { let sm = b[i]; for (let c = i + 1; c < k; c++) sm -= A[i][c] * co[c]; co[i] = sm / A[i][i]; }
    return co[1];
  };
  // cross-fitted Robinson residuals with polynomial(3) nuisance models
  const dml = () => {
    const F = 5, th = [];
    let pooled = [];
    for (let f = 0; f < F; f++) {
      const tr = [], te = [];
      for (let i = 0; i < N; i++) (i % F === f ? te : tr).push(i);
      const feats = X.map(x => x);
      // g(X) = spline/hinge basis in 3 features via design matrix + normal eq (numpy-free)
      const design = x => { const [a, b, c] = x; return [1, a, a * a, a * a * a, Math.max(0, a - 18) ** 2, b, b * b, b * b * b, c, c * c, Math.sin(c / 6), Math.cos(c / 6), a * b]; };
      const fit = (idx, yv) => { const k = 13, A = Array.from({ length: k }, () => Array(k).fill(0)), bb = Array(k).fill(0); idx.forEach(i => { const p = design(feats[i]); for (let r = 0; r < k; r++) { bb[r] += p[r] * yv[i]; for (let c = 0; c < k; c++) A[r][c] += p[r] * p[c]; } }); for (let r = 0; r < k; r++) A[r][r] += 1e-6; return gauss(A, bb); };
      const gauss = (A, bb) => { const k = bb.length; A = A.map(r => r.slice()); bb = bb.slice(); for (let i = 0; i < k; i++) { let pv = i; for (let r = i + 1; r < k; r++) if (Math.abs(A[r][i]) > Math.abs(A[pv][i])) pv = r; [A[i], A[pv]] = [A[pv], A[i]]; [bb[i], bb[pv]] = [bb[pv], bb[i]]; for (let r = i + 1; r < k; r++) { const q = A[r][i] / (A[i][i] || 1e-12); for (let c = i; c < k; c++) A[r][c] -= q * A[i][c]; bb[r] -= q * bb[i]; } } const co = Array(k).fill(0); for (let i = k - 1; i >= 0; i--) { let sm = bb[i]; for (let c = i + 1; c < k; c++) sm -= A[i][c] * co[c]; co[i] = sm / (A[i][i] || 1e-12); } return co; };
      const gm = fit(tr, Y), em = fit(tr, W);
      te.forEach(i => { const p = design(feats[i]), dot = co => co.reduce((a, v, k) => a + v * p[k], 0); pooled.push([Y[i] - dot(gm), W[i] - dot(em)]); });
    }
    const num = pooled.reduce((a, [yr, wr]) => a + yr * wr, 0), den = pooled.reduce((a, [_, wr]) => a + wr * wr, 0);
    const t = num / den;
    const se = Math.sqrt(pooled.reduce((a, [yr, wr]) => a + (yr - t * wr) ** 2, 0) / pooled.length / den);
    return { t, lo: t - 1.96 * se, hi: t + 1.96 * se };
  };
  const histRes = []; let runs = 0;
  const compute = () => { const d = dml(); histRes.push({ nl, ols: ols(), dml: d.t, lo: d.lo, hi: d.hi }); runs++; };
  const svg = s('svg', { viewBox: '0 0 640 330' }), svg2 = s('svg', { viewBox: '0 0 640 170' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, 1], dy: [-1, 6], box: { x: 60, y: 20, w: 556, h: 260 } });
  const m2 = mapper({ dx: [0, 1], dy: [-1, 6], box: { x: 60, y: 15, w: 556, h: 110 } });
  const curve = (mm, key, col, lab) => {
    const pts = histRes.map(d => d[key]);
    svg2.append(s('path', { d: pts.map((v, k) => `${k ? 'L' : 'M'}${mm.X(histRes[k].nl).toFixed(1)},${mm.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: col, 'stroke-width': 2.2 }));
    if (pts.length) svg2.append(s('text', { x: mm.X(histRes[pts.length - 1].nl) + 6, y: mm.Y(pts[pts.length - 1]) + 4, 'font-size': 12, 'font-weight': 700, fill: col }, lab));
  };
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    const cur = histRes[histRes.length - 1];
    frame(svg, m, { ylabel: T('Ước lượng hiệu ứng (triệu đ)', 'Effect estimate (m VND)'), ticksX: 0, ticksY: 7, tfmt: () => '', tfmtY: v => v.toFixed(1) });
    [['ols', T('Hồi quy tuyến tính', 'Linear regression'), C.r], ['dml', T('Double ML (phân dư, cross-fitting)', 'Double ML (residuals, cross-fitting)'), C.g]].forEach(([k, lab, col], j) => {
      const x = m.X(0.3 + j * 0.4);
      svg.append(s('rect', { x: x - 40, y: m.Y(cur[k]), width: 80, height: m.Y(0) - m.Y(cur[k]), fill: col, opacity: 0.85, rx: 6 }));
      if (k === 'dml') svg.append(s('line', { x1: x - 40, y1: m.Y(cur.lo), x2: x + 40, y2: m.Y(cur.lo), stroke: C.ink, 'stroke-width': 2 })), svg.append(s('line', { x1: x - 40, y1: m.Y(cur.hi), x2: x + 40, y2: m.Y(cur.hi), stroke: C.ink, 'stroke-width': 2 })), svg.append(s('line', { x1: x, y1: m.Y(cur.lo), x2: x, y2: m.Y(cur.hi), stroke: C.ink, 'stroke-width': 2 }));
      svg.append(s('text', { x, y: m.Y(Math.max(cur[k], k === 'dml' ? cur.hi : cur[k])) - 8, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: C.ink }, cur[k].toFixed(2)));
      svg.append(s('text', { x, y: 300, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600 }, lab));
    });
    svg.append(s('line', { x1: 60, y1: m.Y(2), x2: 616, y2: m.Y(2), stroke: C.a, 'stroke-dasharray': '6 4' }));
    svg.append(s('text', { x: 610, y: m.Y(2) - 5, 'text-anchor': 'end', 'font-size': 12, 'fill': C.a, 'font-weight': 700 }, T('θ thật = 2,0 triệu', 'true θ = 2.0 m')));
    frame(svg2, m2, { xlabel: T('Độ phi tuyến của quan hệ thu nhập–chi tiêu', 'Non-linearity of income–spending relation'), ticksX: 10, ticksY: 2, tfmt: v => v.toFixed(1), tfmtY: v => v.toFixed(1) });
    svg2.append(s('line', { x1: 60, y1: m2.Y(2), x2: 616, y2: m2.Y(2), stroke: C.a, 'stroke-dasharray': '6 4' }));
    curve(m2, 'ols', C.r, 'OLS'); curve(m2, 'dml', C.g, 'DML');
    svg2.append(s('text', { x: 66, y: 26, 'font-size': 12, 'font-weight': 700, fill: C.ink }, T('Ước lượng theo từng lần chạy (phải → trái = giảm phi tuyến)', 'Estimates per run (right → left = less non-linear)')));
    const bias = cur.ols - TE;
    note.innerHTML = `${T('Độ phi tuyến', 'Non-linearity')} = <b>${nl.toFixed(1)}</b> · OLS = <b style="color:${C.r}">${cur.ols.toFixed(2)}</b> (${T('lệch', 'bias')} ${bias >= 0 ? '+' : ''}${bias.toFixed(2)}) · DML = <b style="color:${C.g}">${cur.dml.toFixed(2)}</b> [${cur.lo.toFixed(2)}; ${cur.hi.toFixed(2)}] · ${T('n = 4.000, 5 fold', 'n = 4,000, 5 folds')}<br>${T('Nhóm vay thường thu nhập cao → OLS gán "lợi thế" của người giàu cho khoản vay. DML trừ phần dư ở cả Y và W.', 'Borrowers are high earners → OLS gives their income advantage to the loan. DML residualises both Y and W.')}`;
  };
  const sl = slider({ label: T('Độ phi tuyến của thu nhập–chi tiêu', 'Income–spending non-linearity'), min: 0, max: 2, step: 0.2, value: nl, dp: 1, oninput: v => { nl = v; gen(); compute(); draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('khoản vay làm tăng chi tiêu bao nhiêu?', 'how much does a loan raise spending?')),
    h('p', { class: 'sub' }, T('4.000 khách mô phỏng, hiệu ứng thật = +2,0 triệu. Kéo độ phi tuyến để xem hồi quy tuyến tính bị lệch còn Double ML giữ đúng.', '4,000 simulated customers, true effect = +2.0 million. Drag non-linearity to see linear regression drift while Double ML stays right.')),
    svg, h('div', { class: 'sim-note' }, T('Ước lượng theo độ phi tuyến (đỏ: OLS, xanh: DML, đứt: θ thật)', 'Estimates vs non-linearity (red: OLS, green: DML, dashed: true θ)')), svg2, sl.el,
    h('div', { class: 'row' }, btn(L.newData, () => { gen(); compute(); draw(); }, 'p'), btn(T('Xóa lịch sử', 'Clear history'), () => { histRes.length = 0; compute(); draw(); })),
    note));
  compute(); draw();
}
