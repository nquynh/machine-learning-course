// 5.4 Monthly CPI: naive vs seasonal naive vs gradient-boosted stumps
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 240, NT = 60;
  let y = [], seas = 0.5, mode = 'gb';
  const gen = () => {
    y = [];
    for (let t = 0; t < N; t++) {
      const mo = t % 12, s1 = (mo === 0 || mo === 1) ? seas * 1.6 : mo === 8 ? seas * 0.8 : 0;
      y.push(3.0 + 0.6 * Math.sin(t / 40) + s1 + 0.4 * g() + (t > 150 ? 0.8 : 0));
    }
  };
  gen();
  // feature matrix: lags 1,2,3,12, ma3, month
  const feats = t => [y[t - 1], y[t - 2], y[t - 3], y[t - 12], (y[t - 1] + y[t - 2] + y[t - 3]) / 3, t % 12];
  // gradient boosting with depth-2 stumps (fast)
  const buildTree = (X, r, d, idx) => {
    if (d === 0 || idx.length < 20) return { leaf: idx.reduce((a, i) => a + r[i], 0) / idx.length };
    let best = null;
    const nf = X[0].length;
    for (let f = 0; f < nf; f++) {
      const vals = Array.from(new Set(idx.map(i => X[i][f]))).sort((a, b) => a - b);
      const step = Math.max(1, Math.floor(vals.length / 10));
      for (let k = step; k < vals.length; k += step) {
        const th = (vals[k] + vals[k - 1]) / 2;
        const L = [], R = [];
        idx.forEach(i => (X[i][f] <= th ? L : R).push(i));
        if (L.length < 10 || R.length < 10) continue;
        const mL = L.reduce((a, i) => a + r[i], 0) / L.length, mR = R.reduce((a, i) => a + r[i], 0) / R.length;
        const sse = L.reduce((a, i) => a + (r[i] - mL) ** 2, 0) + R.reduce((a, i) => a + (r[i] - mR) ** 2, 0);
        if (!best || sse < best.sse) best = { sse, f, th, L, R };
      }
    }
    if (!best) return { leaf: idx.reduce((a, i) => a + r[i], 0) / idx.length };
    return { f: best.f, th: best.th, l: buildTree(X, r, d - 1, best.L), r: buildTree(X, r, d - 1, best.R) };
  };
  const predT = (tr, x) => tr.leaf !== undefined ? tr.leaf : x[tr.f] <= tr.th ? predT(tr.l, x) : predT(tr.r, x);
  const fitGB = (lr, M) => {
    const I = []; for (let t = 12; t < N - NT; t++) I.push(t);
    const X = I.map(feats), yt = I.map(t => y[t]);
    const mu = yt.reduce((a, b) => a + b, 0) / yt.length;
    let F = yt.map(() => mu); const trees = [];
    for (let m = 0; m < M; m++) {
      const r = yt.map((v, k) => v - F[k]);
      const tr = buildTree(X, r, 2, I.map((_, k) => k));
      trees.push(tr);
      I.forEach((_, k) => F[k] += lr * predT(tr, X[k]));
    }
    const f = t => trees.reduce((a, tr) => a + lr * predT(tr, feats(t)), mu);
    return { f, I };
  };
  const gb = fitGB(0.15, 200);
  const methods = {
    naive: t => y[t - 1],
    seas: t => y[t - 12],
    gb: t => gb.f(t)
  };
  const teI = Array.from({ length: NT }, (_, k) => N - NT + k);
  const stats = { naive: [], seas: [], gb: [] };
  Object.entries(methods).forEach(([k, f]) => {
    let ae = 0, ap = 0;
    teI.forEach(t => { const e = Math.abs(y[t] - f(t)); ae += e / NT; ap += e / Math.abs(y[t]) / NT; });
    let aet = 0; gb.I.forEach(t => aet += Math.abs(y[t] - f(t)) / gb.I.length);
    stats[k] = [k === 'gb' ? aet : null, ae, ap * 100];
  });
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, N], dy: [0, 8], box: { x: 60, y: 20, w: 556, h: 260 } });
  const NAMES = { naive: T('Naive (tháng trước)', 'Naive (last month)'), seas: T('Theo mùa (cùng tháng năm ngoái)', 'Seasonal (same month last year)'), gb: T('Gradient Boosting (ML)', 'Gradient Boosting (ML)') };
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Tháng (20 năm, minh họa)', 'Month (20 years, illustrative)'), ylabel: T('CPI (%/năm)', 'CPI (% y/y)'), ticksX: 10, ticksY: 4, tfmt: v => Math.round(v), tfmtY: v => v.toFixed(1) });
    svg.append(s('rect', { x: m.X(N - NT), y: 20, width: 556 - (m.X(N - NT) - 60), height: 260, fill: '#fff7ed', opacity: 0.8 }));
    svg.append(s('text', { x: m.X(N - NT) + 6, y: 36, 'font-size': 11, fill: C.o, 'font-weight': 700 }, 'TEST'));
    svg.append(s('path', { d: y.map((v, i) => `${i ? 'L' : 'M'}${m.X(i).toFixed(1)},${m.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }));
    const f = methods[mode];
    svg.append(s('path', { d: teI.map((t, k) => `${k ? 'L' : 'M'}${m.X(t).toFixed(1)},${m.Y(f(t)).toFixed(1)}`).join(''), fill: 'none', stroke: mode === 'gb' ? C.g : mode === 'seas' ? C.p : C.a, 'stroke-width': 2.6 }));
    const rows = Object.entries(stats).map(([k, v]) => `<tr><td style="text-align:left">${NAMES[k]}</td><td>${v[0] == null ? '–' : v[0].toFixed(2)}</td><td><b>${v[1].toFixed(2)}</b></td><td>${v[2].toFixed(1)}%</td></tr>`).join('');
    note.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="text-align:left">${T('Mô hình', 'Model')}</th><th>MAE train</th><th>MAE test</th><th>MAPE test</th></tr>${rows}</table><div style="margin-top:6px">${T('Đang xem', 'Viewing')}: <b>${NAMES[mode]}</b>${mode === 'gb' ? ' — ' + T('ML thắng vì bắt được mùa vụ Tết (tháng 1–2) và mức tăng gần đây.', 'ML wins because it captures Tet seasonality (Jan–Feb) and the recent uptick.') : ''}</div>`;
  };
  const sl = slider({ label: T('Độ mạnh mùa vụ Tết', 'Tet seasonality strength'), min: 0, max: 1.5, step: 0.1, value: seas, dp: 1, oninput: v => { seas = v; gen(); genStats(); draw(); } });
  const genStats = () => {
    // re-fit when data changes
    const gb2 = fitGB(0.15, 200); Object.assign(gb, gb2);
    Object.entries(methods).forEach(([k, f]) => { let ae = 0, ap = 0; teI.forEach(t => { const e = Math.abs(y[t] - f(t)); ae += e / NT; ap += e / Math.abs(y[t]) / NT; }); let aet = 0; gb.I.forEach(t => aet += Math.abs(y[t] - f(t)) / gb.I.length); stats[k] = [k === 'gb' ? aet : null, ae, ap * 100]; });
  };
  const B = { naive: btn('Naive'), seas: btn(T('Theo mùa', 'Seasonal')), gb: btn('Gradient Boosting') };
  Object.entries(B).forEach(([k, b]) => { b.onclick = () => { mode = k; Object.entries(B).forEach(([k2, b2]) => b2.className = 'b ' + (k2 === k ? 'p' : '')); draw(); }; });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('ai dự báo lạm phát tốt hơn?', 'who forecasts inflation better?')),
    h('p', { class: 'sub' }, T('CPI tháng mô phỏng 20 năm (mùa vụ Tết tháng 1–2). 60 tháng cuối làm test. So MAE với hai mốc cơ bản.', 'Simulated 20 years of monthly CPI (Tet seasonality in Jan–Feb). Last 60 months are the test. Compare MAE with two baselines.')),
    svg, h('div', { class: 'row' }, B.naive, B.seas, B.gb), sl.el, note));
  Object.entries(B).forEach(([k, b2]) => b2.className = 'b ' + (k === 'gb' ? 'p' : ''));
  B.gb.className = 'b p';
  draw();
}
