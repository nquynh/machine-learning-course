// 7.1 Logistic vs a tiny MLP (hand-written backprop) on a synthetic credit-risk zone
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const gauss = () => { let u = Math.random() || 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const sig = z => 1 / (1 + Math.exp(-z));
  const N = 900, X = [], Y = [];
  for (let i = 0; i < N; i++) {
    const inc = gauss() * 1.1;              // income z-score
    const util = 0.4 * inc + gauss() * 1.0; // utilisation z-score
    const dIn = inc * inc, dUp = Math.max(0, 1.4 - util); // danger: middle income & high utilisation
    const p = sig(-1.6 + 4.2 * Math.exp(-(dIn / 0.55 + dUp * dUp * 9) / 2));
    X.push([inc, util]); Y.push(Math.random() < p ? 1 : 0);
  }
  let H = 8, lr = 0.3, mode = 'mlp', W1, b1, w2, b2, loss = [], epoch = 0, raf = null;
  const init = () => {
    const Hn = Math.max(H, 1);
    W1 = [0, 1].map(() => Array.from({ length: Hn }, () => (Math.random() - 0.5) * 2));
    b1 = Array(Hn).fill(0); w2 = Array(Hn).fill(0).map(() => (Math.random() - 0.5) * 1.5); b2 = 0;
    loss = []; epoch = 0;
  };
  const predict = (x) => {
    if (mode === 'log') return sig(b2 + x[0] * w2[0] + x[1] * w2[1]);
    const z1 = w1pre(x); return sig(b2 + z1.reduce((a, v, j) => a + Math.max(0, v) * w2[j], 0));
  };
  const w1pre = x => b1.map((b, j) => b + x[0] * W1[0][j] + x[1] * W1[1][j]);
  const step = () => {
    const Hn = H, n1 = mode === 'log' ? 2 : Hn;
    const dw1 = [0, 1].map(() => Array(n1).fill(0)), db1 = Array(n1).fill(0), dw2 = Array(n1).fill(0); let db2 = 0, ls = 0;
    for (let i = 0; i < N; i++) {
      const x = X[i], y = Y[i], z = w1pre(x).slice(0, n1), a = z.map(v => Math.max(0, v));
      let out = b2; for (let j = 0; j < n1; j++) out += a[j] * w2[j];
      const p = Math.min(1 - 1e-7, Math.max(1e-7, sig(out)));
      ls += -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
      const d = p - y;
      db2 += d; for (let j = 0; j < n1; j++) { dw2[j] += d * a[j]; const da = d * w2[j] * (z[j] > 0 ? 1 : 0); dw1[0][j] += da * x[0]; dw1[1][j] += da * x[1]; db1[j] += da; }
    }
    const k = lr / N;
    b2 -= k * db2; for (let j = 0; j < n1; j++) { w2[j] -= k * dw2[j]; W1[0][j] -= k * dw1[0][j]; W1[1][j] -= k * dw1[1][j]; b1[j] -= k * db1[j]; }
    loss.push(ls / N); epoch++;
  };
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const svgL = s('svg', { viewBox: '0 0 640 220' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [-3, 3], dy: [-3, 3], box: { x: 60, y: 20, w: 420, h: 320 } });
  const draw = () => {
    svg.innerHTML = ''; svgL.innerHTML = '';
    frame(svg, m, { xlabel: T('Thu nhập (z)', 'Income (z)'), ylabel: T('Tỷ lệ dùng hạn mức (z)', 'Utilisation (z)'), ticksX: 3, ticksY: 3 });
    // decision boundary via grid shading
    for (let gx = 0; gx < 42; gx++) for (let gy = 0; gy < 32; gy++) {
      const x0 = -3 + gx * 6 / 42, y0 = -3 + gy * 6 / 32;
      const p = predict([x0 + 0.07, y0 + 0.09]);
      svg.append(s('rect', { x: m.X(x0), y: m.Y(y0 + 6 / 32), width: 420 / 42 + 0.6, height: 320 / 32 + 0.6, fill: p > 0.5 ? C.r : C.a, opacity: 0.08 + Math.abs(p - 0.5) * 0.22 }));
    }
    X.forEach((x, i) => svg.append(s('circle', { cx: m.X(x[0]), cy: m.Y(x[1]), r: 3.2, fill: Y[i] ? C.r : C.a, opacity: 0.75 })));
    // loss curve
    if (loss.length) {
      const mL = mapper({ dx: [0, Math.max(100, loss.length)], dy: [0, 0.75], box: { x: 60, y: 20, w: 560, h: 160 } });
      frame(svgL, mL, { xlabel: T('Epoch', 'Epoch'), ylabel: 'BCE loss', ticksX: 5, ticksY: 3, tfmt: v => Math.round(v), tfmtY: v => v.toFixed(2) });
      const pts = loss.filter((_, i) => i % Math.max(1, Math.ceil(loss.length / 600)) === 0 || i === loss.length - 1);
      svgL.append(s('polyline', { points: pts.map((v, i) => `${mL.X(i * Math.max(1, Math.ceil(loss.length / 600)))},${mL.Y(v)}`).join(' '), fill: 'none', stroke: C.p, 'stroke-width': 2.5 }));
    }
    const acc = X.filter((x, i) => (predict(x) > 0.5 ? 1 : 0) === Y[i]).length / N;
    const last = loss.length ? loss[loss.length - 1] : NaN;
    note.innerHTML = `${T('Mô hình', 'Model')}: <b>${mode === 'log' ? 'Logistic (thẳng)' : `MLP · ${H} nơ-ron ẩn`}</b> · ${T('Độ chính xác', 'Accuracy')} = <b>${(acc * 100).toFixed(1)}%</b> · loss = <b>${isNaN(last) ? '…' : last.toFixed(3)}</b> · epoch = <b>${epoch}</b><br><b style="color:${C.r}">■</b> ${T('Vỡ nợ', 'Default')} <b style="color:${C.a}">■</b> ${T('Trả tốt', 'Good')} — ${mode === 'log' ? T('Ranh giới thẳng, bỏ sót "vùng nguy hiểm" giữa thu nhập trung bình.', 'A straight boundary that misses the danger zone at middle income.') : T('Nhiều nơ-ron ReLU ghép thành ranh giới cong quanh vùng nguy hiểm.', 'Several ReLU neurons combine into a curved boundary around the danger zone.')}`;
  };
  const reset = (auto = true) => { cancelAnimationFrame(raf); init(); draw(); if (auto) loop(); };
  const loop = () => { for (let k = 0; k < 4; k++) step(); draw(); if (epoch < 600) raf = requestAnimationFrame(loop); };
  const bM = btn('MLP', () => { mode = 'mlp'; bM.className = 'b p'; bG.className = 'b'; reset(); });
  const bG = btn(T('Logistic', 'Logistic'), () => { mode = 'log'; bG.className = 'b p'; bM.className = 'b'; reset(); });
  const slH = slider({ label: T('Số nơ-ron ẩn (MLP)', 'Hidden neurons (MLP)'), min: 1, max: 24, step: 1, value: H, dp: 0, oninput: v => { H = v; if (mode === 'mlp') reset(); } });
  const slLr = slider({ label: T('Tốc độ học', 'Learning rate'), min: 0.05, max: 5, step: 0.05, value: lr, dp: 2, oninput: v => { lr = v; reset(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('mạng nơ-ron vẽ ranh giới cong cho điểm tín dụng', 'a neural net draws a curved credit-score boundary')),
    h('p', { class: 'sub' }, T('900 hồ sơ mô phỏng (vỡ nợ khi thu nhập trung bình và dùng > 90% hạn mức). Mạng nhỏ huấn luyện ngay trong trình duyệt bằng quy tắc chuỗi.', '900 simulated credit files (default at middle income with > 90% utilisation). A tiny network trains right in the browser using the chain rule.')),
    svg, h('div', { class: 'row' }, bG, bM, btn(T('Huấn luyện lại', 'Retrain'), () => reset())), slH.el, slLr.el, svgL, note));
  bM.className = 'b p';
  reset();
}
