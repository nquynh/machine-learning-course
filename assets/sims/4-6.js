// 4.6 E-wallet churn: logistic regression, threshold metrics, permutation importance
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const NAMES = [T('Số ngày không giao dịch', 'Days since last tx'), T('Giao dịch 30 ngày qua', 'Tx in 30 days'), T('Đã liên kết thẻ', 'Card linked'), T('Hoàn tiền nhận được (nghìn đ)', 'Cashback (k VND)'), T('Số ví khác trên máy', 'Rival wallets'), T('Lần liên hệ CSKH', 'Support contacts')];
  const W = [-1.6, 1.9, 1.1, 1.0, -0.8, -0.6];
  let X = [], Y = []; const N = 2500;
  const gen = () => {
    X = []; Y = [];
    for (let i = 0; i < N; i++) {
      const x = [1.6 + g(), -0.6 + g(), (Math.random() < 0.6 ? 1 : 0) - 0.6 + 0.3 * g(), 0.3 + g(), -0.4 + g(), -0.8 + Math.abs(g())];
      const lg = -2.6 + W.reduce((t, w, j) => t + w * x[j], 0);
      X.push(x); Y.push(Math.random() < 1 / (1 + Math.exp(-lg)) ? 1 : 0);
    }
  };
  gen();
  const trI = X.map((_, i) => i).filter(i => i % 5 !== 0), teI = X.map((_, i) => i).filter(i => i % 5 === 0);
  // standardize with train stats
  const mu = Array(6).fill(0), sd = Array(6).fill(0);
  trI.forEach(i => X[i].forEach((v, j) => mu[j] += v / trI.length));
  trI.forEach(i => X[i].forEach((v, j) => sd[j] += (v - mu[j]) ** 2 / trI.length)); sd.forEach((v, j) => sd[j] = Math.sqrt(v) || 1);
  const Z = X.map(x => x.map((v, j) => (v - mu[j]) / sd[j]));
  // logistic regression (gradient descent)
  let beta = Array(7).fill(0);
  const prob = (z, b) => 1 / (1 + Math.exp(-(b[0] + z.reduce((t, v, j) => t + b[j + 1] * v, 0))));
  for (let it = 0; it < 600; it++) {
    const gr = Array(7).fill(0);
    trI.forEach(i => { const e = prob(Z[i], beta) - Y[i]; gr[0] += e; Z[i].forEach((v, j) => gr[j + 1] += e * v); });
    beta = beta.map((b, j) => b - 0.4 * gr[j] / trI.length);
  }
  const rate = trI.reduce((t, i) => t + Y[i], 0) / trI.length;
  const auc = (idx, scores) => { const srt = idx.map((i, k) => [scores[k], Y[i]]).sort((a, b) => a[0] - b[0]); let pos = 0, neg = 0, rk = 0, sumP = 0; srt.forEach(([sc, y], k) => { if (y) { pos++; sumP += k + 1; } else neg++; }); return (sumP - pos * (pos + 1) / 2) / (pos * neg); };
  // permutation importance on test AUC
  let rnd = 7; const rand = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
  const baseAuc = auc(teI, teI.map(i => prob(Z[i], beta)));
  const imp = Array(6).fill(0);
  for (let j = 0; j < 6; j++) {
    let tot = 0;
    for (let r = 0; r < 5; r++) {
      const perm = teI.map(() => teI[Math.floor(rand() * teI.length)]);
      tot += baseAuc - auc(teI, teI.map((i, k) => prob(Z[i].map((v, jj) => jj === j ? Z[perm[k]][jj] : v), beta)));
    }
    imp[j] = Math.max(0, tot / 5);
  }
  const totImp = imp.reduce((a, b) => a + b, 0) || 1;
  let th = 0.5;
  const svg = s('svg', { viewBox: '0 0 640 315' });
  const m = mapper({ dx: [0, 1], dy: [0, 1], box: { x: 190, y: 20, w: 426, h: 240 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const cm = h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Mức quan trọng (mất bao nhiêu AUC khi xáo trộn biến)', 'Importance (AUC lost when shuffled)'), ticksX: 5, ticksY: 0, tfmt: v => Math.round(v * 100) + '%' });
    const sorted = imp.map((v, j) => ({ j, v })).sort((a, b) => b.v - a.v);
    const bh = 230 / 6;
    sorted.forEach((d, r) => {
      const w = (d.v / Math.max(...imp, 1e-9)) * 0.85;
      svg.append(s('rect', { x: 190, y: 20 + r * bh + 6, width: m.X(w) - 190, height: bh - 12, rx: 5, fill: r === 0 ? C.r : r === 1 ? C.o : C.a, opacity: 0.85 }));
      svg.append(s('text', { x: 186, y: 20 + r * bh + bh / 2 + 4, 'text-anchor': 'end', 'font-size': 11, fill: C.ink }, NAMES[d.j]));
      svg.append(s('text', { x: m.X(w) + 8, y: 20 + r * bh + bh / 2 + 4, 'font-size': 12, 'font-weight': 700, fill: C.ink }, Math.round(d.v / totImp * 100) + '%'));
    });
    let TP = 0, FN = 0, FP = 0, TN = 0;
    teI.forEach(i => { const p = prob(Z[i], beta) >= th; if (Y[i]) p ? TP++ : FN++; else p ? FP++ : TN++; });
    const P = TP / Math.max(1, TP + FP), R = TP / Math.max(1, TP + FN), F1 = 2 * P * R / Math.max(1e-9, P + R);
    cm.innerHTML = '';
    [[T('Bắt đúng (TP)', 'Caught (TP)'), TP, '#f0fdf4'], [T('Bỏ sót (FN)', 'Missed (FN)'), FN, '#fef2f2'], [T('Cảnh báo oan (FP)', 'False alarms (FP)'), FP, '#fff7ed'], [T('Bỏ qua đúng (TN)', 'Correctly left (TN)'), TN, '#eff6ff']].forEach(([t, v, bg]) => cm.append(h('div', { style: { background: bg, border: '1px solid #e3e7ef', borderRadius: '10px', padding: '8px 10px' } }, h('div', { class: 'sim-note', style: 'font-size: 12px' }, t), h('div', { style: 'font-size: 22px; font-weight: 800' }, v))));
    note.innerHTML = `${T('Tỷ lệ churn', 'Churn rate')} = <b>${(rate * 100).toFixed(1)}%</b> · ${L.accuracy} = <b>${((TP + TN) / teI.length * 100).toFixed(1)}%</b> · Precision = <b>${P.toFixed(2)}</b> · Recall = <b>${R.toFixed(2)}</b> · F1 = <b>${F1.toFixed(2)}</b> · AUC = <b>${baseAuc.toFixed(3)}</b>`;
  };
  const sl = slider({ label: L.threshold, min: 0.1, max: 0.9, step: 0.02, value: th, dp: 2, fmt: v => v.toFixed(2), oninput: v => { th = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('ai sắp rời bỏ ví điện tử?', 'who is about to leave the e-wallet?')),
    h('p', { class: 'sub' }, T('2.500 người dùng (mô phỏng), 20% giữ làm test. Biểu đồ: biến nào quan trọng nhất. Bảng: kéo ngưỡng cảnh báo.', '2,500 users (simulated), 20% held out for test. Chart: which features matter most. Table: drag the alert threshold.')),
    svg, h('div', { class: 'sim-note' }, T('Biến quan trọng (permutation importance trên AUC test)', 'Feature importance (permutation importance on test AUC)')),
    sl.el, cm, note));
  draw();
}
