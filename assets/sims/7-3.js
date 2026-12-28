// 7.3 Market memory (rho) vs network memory length k: AR(k) as LSTM/GRU proxy, walk-forward OOS
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const gauss = () => { let u = Math.random() || 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 1400, NTR = Math.floor(N * 0.7);
  let rho = 0.3, k = 5, seed = 11;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const series = () => {
    seed = 11; const r = [0];
    for (let t = 1; t < N; t++) {
      let u = rand() || 1e-9; const e = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand()) * 0.008;
      r.push(rho * r[t - 1] + e);
    }
    return r;
  };
  const solve = (A, b) => { // Gaussian elimination with partial pivoting
    const n = b.length, M = A.map((row, i) => row.concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
      [M[c], M[p]] = [M[p], M[c]];
      const d = M[c][c] || 1e-12;
      for (let j = c; j <= n; j++) M[c][j] /= d;
      for (let i = 0; i < n; i++) if (i !== c) { const f = M[i][c]; for (let j = c; j <= n; j++) M[i][j] -= f * M[c][j]; }
    }
    return M.map(row => row[n]);
  };
  const fitAR = (r, kk) => {
    const XtX = Array.from({ length: kk }, () => Array(kk).fill(0)), Xty = Array(kk).fill(0);
    let sse = 0, sst = 0;
    const yb = r.slice(Math.max(kk, 0), NTR).reduce((a, b) => a + b, 0) / (NTR - kk);
    for (let t = Math.max(kk, 1); t < NTR; t++) {
      const x = Array.from({ length: kk }, (_, j) => r[t - 1 - j]);
      for (let a = 0; a < kk; a++) { Xty[a] += x[a] * r[t]; for (let b = 0; b < kk; b++) XtX[a][b] += x[a] * x[b]; }
      sst += (r[t] - yb) ** 2;
    }
    const w = solve(XtX, Xty);
    const pred = t => w.reduce((a, v, j) => a + v * r[t - 1 - j], 0);
    for (let t = Math.max(kk, 1); t < NTR; t++) sse += (r[t] - pred(t)) ** 2;
    let sseO = 0, sstO = 0, sseN = 0, hit = 0, nO = 0;
    for (let t = NTR; t < N; t++) { const e = r[t] - pred(t); sseO += e * e; sseN += r[t] * r[t]; sstO += r[t] * r[t]; if (Math.sign(pred(t)) === Math.sign(r[t])) hit++; nO++; }
    return { w, pred, r2tr: 1 - sse / sst, r2oos: 1 - sseO / sstO, r2naive: 1 - sseN / sstO, dir: hit / nO };
  };
  const svg = s('svg', { viewBox: '0 0 640 300' });
  const svg2 = s('svg', { viewBox: '0 0 640 200' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    const r = series(), A1 = fitAR(r, 1), AK = fitAR(r, k);
    const m = mapper({ dx: [0, 5], dy: [-0.02, 0.12], box: { x: 60, y: 20, w: 556, h: 240 } });
    frame(svg, m, { xlabel: T('Mô hình', 'Model'), ylabel: 'R² (test)', ticksX: 0, ticksY: 4, tfmt: () => '', tfmtY: v => v.toFixed(2) });
    const bars = [
      { l: T('Naive (r̂ = 0)', 'Naive (r̂ = 0)'), v: A1.r2naive, c: C.mut },
      { l: T('AR(1)', 'AR(1)'), v: A1.r2oos, c: C.a },
      { l: `${T('LSTM/GRU ≈ AR', 'LSTM/GRU ≈ AR')}(${k})`, v: AK.r2oos, c: C.p }
    ];
    bars.forEach((b, i) => {
      const x = m.X(i * 1.6 + 1.2), y0 = m.Y(0);
      const yv = m.Y(Math.max(-0.02, Math.min(0.12, b.v)));
      svg.append(s('rect', { x: x - 55, y: Math.min(y0, yv), width: 110, height: Math.abs(y0 - yv), fill: b.c, opacity: 0.85, rx: 5 }));
      svg.append(s('text', { x, y: yv - 8, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: b.c }, (b.v * 100).toFixed(1) + '%'));
      svg.append(s('text', { x, y: 282, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.ink, 'font-weight': 600 }, b.l));
    });
    // directional accuracy as dots on the right axis
    // forecast vs actual in test (first 150 days)
    const m2 = mapper({ dx: [NTR, NTR + 150], dy: [-0.05, 0.05], box: { x: 60, y: 20, w: 556, h: 160 } });
    frame(svg2, m2, { xlabel: T('Ngày giao dịch (tập test)', 'Trading day (test)'), ylabel: T('Lợi suất log', 'Log return'), ticksX: 5, ticksY: 4, tfmt: v => Math.round(v), tfmtY: v => (v * 100).toFixed(0) + '%' });
    const ptsA = [], ptsP = [];
    for (let t = NTR; t < NTR + 150; t++) { ptsA.push(`${m2.X(t)},${m2.Y(Math.max(-0.05, Math.min(0.05, r[t])))}`); ptsP.push(`${m2.X(t)},${m2.Y(Math.max(-0.05, Math.min(0.05, AK.pred(t)) * 4))}`); }
    svg2.append(s('polyline', { points: ptsA.join(' '), fill: 'none', stroke: C.a, 'stroke-width': 1.4, opacity: 0.8 }));
    svg2.append(s('polyline', { points: ptsP.join(' '), fill: 'none', stroke: C.p, 'stroke-width': 2.2 }));
    svg2.append(s('text', { x: 330, y: 247, 'font-size': 12.5, fill: C.ink }, T('xanh: lợi suất thật · tím: dự báo mạng (×4 để dễ thấy)', 'blue: actual return · purple: network forecast (×4 for visibility)')));
    let msg;
    if (rho < 0.08) msg = T('Thị trường gần như không có trí nhớ (bước đi ngẫu nhiên): mọi mô hình đều quanh naive — đúng như VN-Index lợi suất hằng ngày.', 'The market has almost no memory (random walk): all models sit around naive — like daily VN-Index returns.');
    else if (k < Math.ceil(Math.log(0.05) / Math.log(Math.max(rho, 0.05)))) msg = T(`Trí nhớ mạng (k = ${k}) ngắn hơn trí nhớ thị trường (ρ = ${rho.toFixed(2)}): bỏ sót tín hiệu.`, `Network memory (k = ${k}) shorter than market memory (ρ = ${rho.toFixed(2)}): missing signal.`);
    else msg = T('Trí nhớ mạng đủ dài: dự báo OOS vượt naive — nhưng kiểm định DM mới khẳng định (bước 5).', 'Long enough memory: OOS forecast beats naive — but only a DM test confirms it (step 5).');
    note.innerHTML = `${T('Trí nhớ thị trường ρ', 'Market memory ρ')} = <b>${rho.toFixed(2)}</b> · k = <b>${k}</b> · R² train <b>${(AK.r2tr * 100).toFixed(1)}%</b> · R² test: naive <b>${(A1.r2naive * 100).toFixed(1)}%</b>, AR(1) <b>${(A1.r2oos * 100).toFixed(1)}%</b>, AR(k) <b style="color:${C.p}">${(AK.r2oos * 100).toFixed(1)}%</b> · ${T('đoán đúng chiều', 'direction hit')} <b>${(AK.dir * 100).toFixed(1)}%</b><br>${msg}`;
  };
  const slR = slider({ label: T('Trí nhớ thị trường ρ (0 = ngẫu nhiên)', 'Market memory ρ (0 = random)'), min: 0, max: 0.9, step: 0.05, value: rho, dp: 2, oninput: v => { rho = v; draw(); } });
  const slK = slider({ label: T('Độ dài trí nhớ mạng k (cửa sổ LSTM/GRU)', 'Network memory length k (LSTM/GRU window)'), min: 1, max: 20, step: 1, value: k, dp: 0, oninput: v => { k = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('mạng nhớ được bao xa, và thị trường nhớ được gì?', 'how far can the network remember — and what does the market remember?')),
    h('p', { class: 'sub' }, T('1.400 ngày lợi suất mô phỏng với trí nhớ ρ. LSTM/GRU được ví như hồi quy AR(k) trên cửa sổ k ngày; so với mốc naive trên 30% cuối (walk-forward).', '1,400 simulated daily returns with memory ρ. LSTM/GRU is proxied by AR(k) over a k-day window; compared with naive on the last 30% (walk-forward).')),
    slR.el, slK.el, svg, svg2, note));
  draw();
}
