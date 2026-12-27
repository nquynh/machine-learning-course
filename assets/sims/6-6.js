// 6.6 Uplift modelling: e-wallet reactivation voucher, conversion model vs uplift, ROI
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 20000, COST = 20200, REV = 250000, FRAC = 0.1;
  let sp = 0.35, sd = 0.15, X = [], W = [], Y = [], mode = 'conv';
  const sig = z => 1 / (1 + Math.exp(-z));
  const gen = () => {
    X = []; W = []; Y = [];
    const t1 = 0.3 + sd * 4, t2 = t1 + sp * 4; // x1 thresholds: lost <0.3, sleeping [0.3,t1), persuadable [t1,t2), sure >= t2
    for (let i = 0; i < N; i++) {
      const x1 = Math.random() * 3;
      let base = 0.04, up = 0.005;
      if (x1 < 0.3) { base = 0.02; up = 0.003; }
      else if (x1 < t1) { base = 0.05; up = -0.08 + 0.01 * g(); }
      else if (x1 < t2) { base = 0.05; up = 0.16 + 0.01 * g(); }
      else { base = 0.11; up = 0.002; }
      base += 0.01 * g();
      const x0 = sig(base * 18 - 1.2);
      X.push([x0, x1]);
      const w = Math.random() < 0.5 ? 1 : 0;
      W.push(w);
      Y.push(Math.random() < Math.max(0.001, base + (w ? up : 0)) ? 1 : 0);
    }
    fit();
  };
  // logistic fits: conversion model (P(Y=1|X)) and two-arm T-learner
  const fitLog = idx => {
    let b0 = 0, b1 = 0, b2 = 0;
    for (let it = 0; it < 300; it++) { let g0 = 0, g1 = 0, g2 = 0; idx.forEach(i => { const e = sig(b0 + b1 * X[i][0] + b2 * X[i][1]) - Y[i]; g0 += e; g1 += e * X[i][0]; g2 += e * X[i][1]; }); b0 -= 0.3 * g0 / idx.length; b1 -= 0.3 * g1 / idx.length; b2 -= 0.3 * g2 / idx.length; }
    return x => sig(b0 + b1 * x[0] + b2 * x[1]);
  };
  const tree = (idx, d) => {
    if (d === 0 || idx.length < 60) return { leaf: idx.reduce((a, i) => a + Y[i], 0) / idx.length };
    let best = null;
    for (let f = 0; f < 2; f++) {
      const vals = Array.from(new Set(idx.map(i => X[i][f]))).sort((a, b) => a - b);
      for (let k = 10; k < vals.length - 10; k += 5) {
        const th = (vals[k] + vals[k - 1]) / 2, L = [], R = [];
        idx.forEach(i => (X[i][f] <= th ? L : R).push(i));
        if (L.length < 30 || R.length < 30) continue;
        const mL = L.reduce((a, i) => a + Y[i], 0) / L.length, mR = R.reduce((a, i) => a + Y[i], 0) / R.length;
        const s = L.reduce((a, i) => a + (Y[i] - mL) ** 2, 0) + R.reduce((a, i) => a + (Y[i] - mR) ** 2, 0);
        if (!best || s < best.s) best = { s, f, th, L, R };
      }
    }
    if (!best) return { leaf: idx.reduce((a, i) => a + Y[i], 0) / idx.length };
    return { f: best.f, th: best.th, l: tree(best.L, d - 1), r: tree(best.R, d - 1) };
  };
  const pt = (t, x) => t.leaf !== undefined ? t.leaf : x[t.f] <= t.th ? pt(t.l, x) : pt(t.r, x);
  let conv, t1, t0, segs;
  const fit = () => {
    // split: 90% train, 10% test
    const p = X.map((_, i) => i); for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    const tr = p.slice(0, N * 0.9), te = p.slice(N * 0.9);
    conv = fitLog(tr);
    t1 = tree(tr.filter(i => W[i]), 6); t0 = tree(tr.filter(i => !W[i]), 6);
    const scores = k => k === 'conv' ? i => conv(X[i]) : i => pt(t1, X[i]) - pt(t0, X[i]);
    const res = {};
    Object.keys({ conv: 1, up: 1 }).forEach(k => {
      const sc = scores(k);
      const sorted = te.slice().sort((a, b) => sc(b) - sc(a));
      const top = sorted.slice(0, Math.floor(te.length * FRAC));
      let reactT = 0, reactC = 0, nT = 0, nC = 0;
      te.forEach(i => { if (W[i]) { nT++; reactT += Y[i]; } else { nC++; reactC += Y[i]; } });
      const prT = reactT / nT, prC = reactC / nC;
      // estimated incremental reactivations in the top group
      let inc = 0;
      top.forEach(i => { inc += W[i] ? (Y[i] ? 1 : 0) : 0; });
      // simple model-based estimate: expected uplift
      let up = 0; top.forEach(i => { up += k === 'conv' ? Math.max(0, sc(i) - 0) * 0 : (pt(t1, X[i]) - pt(t0, X[i])); });
      // empirical on holdout: fraction treated in top & treated reactivation vs all-control reactivation
      const nTt = top.filter(i => W[i]).length, rTt = top.reduce((a, i) => a + (W[i] ? Y[i] : 0), 0);
      const incRate = (rTt / Math.max(1, nTt)) - prC;
      res[k] = { reactAll: k === 'conv' ? prT * 0 : 0, prT, prC, nTt, incRate };
    });
    segs = res;
    // overall treated/control on holdout
    segs.prT = Object.values(res)[0].prT; segs.prC = Object.values(res)[0].prC;
  };
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, 5.2], dy: [0, 6], box: { x: 60, y: 20, w: 556, h: 260 } });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { ylabel: T('ROI (lợi nhuận / chi phí)', 'ROI (profit / cost)'), ticksX: 0, ticksY: 6, tfmt: () => '', tfmtY: v => v.toFixed(0) + 'x' });
    const bars = [
      ['conv', T('Mô hình chuyển đổi', 'Conversion model'), C.r],
      ['up', T('Uplift model', 'Uplift model'), C.g]
    ].map(([k, lab, col]) => {
      const s2 = segs[k];
      const per = s2.incRate; // incremental reactivation rate among targeted
      const profit = FRAC * (per * REV - COST);
      const cost = FRAC * COST;
      return { k, lab, col, roi: profit / cost, inc: per * 100 };
    });
    const mx = Math.max(1, ...bars.map(b => Math.abs(b.roi)));
    bars.forEach((b, j) => {
      const x = m.X(j * 2 + 1), hgt = Math.max(2, Math.abs(b.roi) / mx * 4);
      svg.append(s('rect', { x: x - 70, y: m.Y(hgt), width: 140, height: m.Y(0) - m.Y(hgt), fill: b.col, opacity: 0.85, rx: 8 }));
      svg.append(s('text', { x, y: m.Y(hgt) - 8, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: C.ink }, b.roi.toFixed(1) + 'x'));
      svg.append(s('text', { x, y: 290, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 700 }, b.lab));
      svg.append(s('text', { x, y: 308, 'text-anchor': 'middle', 'font-size': 12, fill: C.mut }, T('tăng thêm', 'incremental') + ' ' + b.inc.toFixed(1) + ' ' + T('điểm %', 'pp')));
    });
    svg.append(s('text', { x: 66, y: 36, 'font-size': 12, fill: C.ink, 'font-weight': 700 }, T('Tấn công 10% khách (trên tập test 10%)', 'Targeting top 10% (on a 10% test set)')));
    const c = bars[0], u = bars[1];
    note.innerHTML = `${T('Nhạy cảm', 'Persuadable')} = <b>${Math.round(sp * 100)}%</b> · ${T('ngược (sleeping dog)', 'sleeping dogs')} = <b>${Math.round(sd * 100)}%</b> · ${T('chắc chắn', 'sure things')} = 30%<br>ROI ${T('chuyển đổi', 'conversion')} = <b style="color:${C.r}">${c.roi.toFixed(1)}x</b> · ROI uplift = <b style="color:${C.g}">${u.roi.toFixed(1)}x</b> · ${u.roi > c.roi ? T('uplift chọn đúng "persuadables" — cùng ngân sách, lợi nhuận cao hơn.', 'uplift finds the "persuadables" — same budget, more profit.') : T('Khi có ít "persuadables" và nhiều "sleeping dogs", lợi thế uplift giảm.', 'With few persuadables and many sleeping dogs, uplift\'s edge shrinks.')}`;
  };
  gen();
  const s1 = slider({ label: T('Tỷ lệ nhạy cảm', 'Share persuadable'), min: 0.1, max: 0.6, step: 0.05, value: sp, dp: 2, oninput: v => { sp = v; gen(); draw(); } });
  const s2 = slider({ label: T('Tỷ lệ ngược (sleeping dog)', 'Share sleeping dogs'), min: 0, max: 0.4, step: 0.05, value: sd, dp: 2, oninput: v => { sd = v; gen(); draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('voucher kích hoạt lại ví: gửi cho ai?', 'reactivation voucher: whom to send it to?')),
    h('p', { class: 'sub' }, T('20.000 người dùng không hoạt động (mô phỏng), có dữ liệu thử nghiệm ngẫu nhiên. Voucher 20.000đ + SMS 200đ, doanh thu 150.000đ/người kích hoạt lại.', '20,000 inactive users (simulated) with randomised trial data. Voucher 20,000 VND + 200 VND SMS, revenue 150,000 VND per reactivation.')),
    svg, s1.el, s2.el, h('div', { class: 'row' }, btn(L.newData, () => { gen(); draw(); }, 'p')), note));
  draw();
}
