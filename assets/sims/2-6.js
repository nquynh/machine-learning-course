// 2.6 Case study: VN-Index next-week return, multivariate regression train/test
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame, rnd } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (u === 0) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  let data;
  const gen = () => { data = Array.from({ length: 120 }, (_, i) => { const x1 = g(), x2 = g(), x3 = g(); const y = 0.15 * x1 - 0.1 * x2 + 0.02 * x3 + g() * 1.4; return { i, x: [x1, x2, x3], y }; }); };
  gen();
  const train = () => data.slice(0, 90), test = () => data.slice(90);
  const ols = (set, cols) => {
    const n = cols.length + 1, A = Array.from({ length: n }, () => Array(n).fill(0)), b = Array(n).fill(0);
    set.forEach(d => { const p = [1, ...cols.map(c => d.x[c])]; for (let r = 0; r < n; r++) { b[r] += p[r] * d.y; for (let c = 0; c < n; c++) A[r][c] += p[r] * p[c]; } });
    for (let i = 0; i < n; i++) for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; }
    const co = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let sm = b[i]; for (let c = i + 1; c < n; c++) sm -= A[i][c] * co[c]; co[i] = sm / A[i][i]; }
    return co;
  };
  let nv = 1;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [-1, 1], dy: [-6, 6], box: { x: 56, y: 20, w: 560, h: 300 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:48px' });
  const r2 = (co, set, cols) => {
    const ys = set.map(d => d.y), mu = ys.reduce((a, b) => a + b, 0) / ys.length;
    const sse = set.reduce((t, d) => t + (d.y - (co[0] + cols.reduce((a, c, k) => a + co[k + 1] * d.x[c], 0))) ** 2, 0);
    const sst = ys.reduce((t, y) => t + (y - mu) ** 2, 0);
    return { r2: 1 - sse / sst, rmse: Math.sqrt(sse / set.length), mu };
  };
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: ['', L.x1, L.x2, L.x3][nv] + T(' (chuẩn hóa)', ' (standardized)'), ylabel: L.y + ' (%)', ticksX: 4, ticksY: 6, tfmt: v => (+v).toFixed(1) });
    const cols = Array.from({ length: nv }, (_, k) => k);
    const co = ols(train(), cols);
    const xs = data.map(d => d.x[nv - 1]), mn = Math.min(...xs), mx = Math.max(...xs);
    let d = '';
    for (let i = 0; i <= 50; i++) { const x = mn + (mx - mn) * i / 50; d += (i ? 'L' : 'M') + m.X(x).toFixed(1) + ' ' + m.Y(co[0] + co[nv] * x).toFixed(1); }
    svg.append(s('path', { d, stroke: C.p, fill: 'none', 'stroke-width': 3 }));
    train().forEach(p => svg.append(s('circle', { cx: m.X(p.x[nv - 1]), cy: m.Y(p.y), r: 4, fill: C.a, opacity: 0.7 })));
    test().forEach(p => svg.append(s('circle', { cx: m.X(p.x[nv - 1]), cy: m.Y(p.y), r: 4.5, fill: C.o, opacity: 0.9 })));
    const a = r2(co, test(), cols), b = r2(co, train(), cols);
    const baseSse = test().reduce((t, p) => t + (p.y - a.mu) ** 2, 0);
    const bse = test().reduce((t, p) => t + (p.y - (co[0] + cols.reduce((s2, c, k) => s2 + co[k + 1] * p.x[c], 0))) ** 2, 0);
    note.innerHTML = `${T('Biến dùng:', 'Variables:')} <b>${[L.x1, L.x2, L.x3].slice(0, nv).join(', ')}</b><br>` +
      `${T('Train R²', 'Train R²')} = ${b.r2.toFixed(3)} · <b>${L.r2} = ${a.r2.toFixed(3)}</b> · ${T('RMSE test', 'Test RMSE')} = ${a.rmse.toFixed(2)}% · ` +
      (bse < baseSse ? `<b style="color:${C.g}">${T('tốt hơn mốc cơ bản', 'beats the baseline')}</b>` : `<b style="color:${C.r}">${T('không tốt hơn đoán bằng trung bình', 'no better than predicting the mean')}</b>`);
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('dự đoán lợi suất tuần sau', 'forecasting next week\'s return')),
    h('p', { class: 'sub' }, T('Chấm xanh: 90 tuần train. Chấm cam: 30 tuần test. Đường tím: mô hình học từ train.', 'Blue: 90 training weeks. Orange: 30 test weeks. Purple line: model learned from train.')),
    svg, note,
    h('div', { class: 'sim-row' },
      btn(L.addVar, () => { nv = nv % 3 + 1; draw(); }, 'go'),
      btn(T('Chỉ 1 biến', 'Only 1 variable'), () => { nv = 1; draw(); }),
      btn(L.newData, () => { gen(); draw(); }))));
  draw();
}
