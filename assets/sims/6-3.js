// 6.3 Propensity score matching: credit protection vs overdue
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 3000, TE = -2.0; // true effect of protection on overdue (pp)
  let cal = 0.05, X = [], W = [], Y = [], es = [], matched = null;
  const sig = z => 1 / (1 + Math.exp(-z));
  // simpler: store features
  const gen2 = () => {
    X = []; W = []; Y = []; matched = null;
    for (let i = 0; i < N; i++) {
      const inc = 8 + 3 * g(), cic = 650 + 60 * g();
      X.push([inc, cic]);
      const e = sig(-0.5 + 0.55 * (inc - 8) + 0.012 * (cic - 650));
      const w = Math.random() < e ? 1 : 0;
      W.push(w);
      const pr = 0.095 - 0.012 * (inc - 8) - 0.0006 * (cic - 650) + TE / 100 * w;
      Y.push(Math.random() < Math.max(0.005, pr) ? 1 : 0);
    }
    const Z = X.map(([a, b]) => [(a - 12) / 3, (b - 650) / 60]);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let it = 0; it < 400; it++) {
      let g0 = 0, g1 = 0, g2 = 0;
      for (let i = 0; i < N; i++) { const e = sig(b0 + b1 * Z[i][0] + b2 * Z[i][1]) - W[i]; g0 += e; g1 += e * Z[i][0]; g2 += e * Z[i][1]; }
      b0 -= 0.5 * g0 / N; b1 -= 0.5 * g1 / N; b2 -= 0.5 * g2 / N;
    }
    es = Z.map(z => sig(b0 + b1 * z[0] + b2 * z[1]));
  };
  const match = () => {
    const ctl = W.map((w, i) => w ? -1 : i).filter(i => i >= 0);
    const cs = ctl.map(i => ({ i, e: es[i], used: false })).sort((a, b) => a.e - b.e);
    const pairs = [];
    W.forEach((w, i) => {
      if (!w) return;
      let lo = 0, hi = cs.length - 1, best = -1, bd = 1e9;
      while (lo <= hi) { const md = (lo + hi) >> 1; const d = Math.abs(cs[md].e - es[i]); if (d < bd) { bd = d; best = md; } if (cs[md].e < es[i]) lo = md + 1; else hi = md - 1; }
      if (best >= 0 && bd <= cal && !cs[best].used) { cs[best].used = true; pairs.push([i, cs[best].i]); }
    });
    matched = pairs;
  };
  const smd = (f, I1, I0) => { const m1 = I1.reduce((a, i) => a + f(i), 0) / I1.length, m0 = I0.reduce((a, i) => a + f(i), 0) / I0.length; const s = Math.sqrt((I1.reduce((a, i) => a + (f(i) - m1) ** 2, 0) + I0.reduce((a, i) => a + (f(i) - m0) ** 2, 0)) / (I1.length + I0.length)) || 1e-9; return Math.abs(m1 - m0) / s; };
  const svg = s('svg', { viewBox: '0 0 640 330' }), svg2 = s('svg', { viewBox: '0 0 640 170' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, 5.2], dy: [0, 10], box: { x: 60, y: 20, w: 556, h: 260 } });
  const m2 = mapper({ dx: [0, 1], dy: [0, 160], box: { x: 60, y: 15, w: 556, h: 110 } });
  const bins = e => { const out = Array(20).fill(0); es.forEach(v => out[Math.min(19, Math.floor(v * 20))]++); return out; };
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    const T1 = W.map((w, i) => w ? i : -1).filter(i => i >= 0), T0 = W.map((w, i) => w ? -1 : i).filter(i => i >= 0);
    const MI1 = matched ? matched.map(p => p[0]) : [], MI0 = matched ? matched.map(p => p[1]) : [];
    const rate = I => I.length ? I.reduce((a, i) => a + Y[i], 0) / I.length * 100 : 0;
    const r1 = matched ? rate(MI1) : rate(T1), r0 = matched ? rate(MI0) : rate(T0);
    frame(svg, m, { ylabel: T('Tỷ lệ nợ quá hạn (%)', 'Overdue rate (%)'), ticksX: 0, ticksY: 5, tfmt: () => '', tfmtY: v => v + '%' });
    [[T('Mua bảo hiểm', 'Insured'), r1, C.o, 1], [T('Không bảo hiểm', 'Not insured'), r0, C.a, 3]].forEach(([lab, v, col, k]) => {
      const x = m.X(k), bw = 130;
      svg.append(s('rect', { x: x - bw / 2, y: m.Y(v / 100 * 100), width: bw, height: m.Y(0) - m.Y(v / 100 * 100), fill: col, opacity: 0.85, rx: 6 }));
      svg.append(s('text', { x, y: m.Y(v / 100 * 100) - 8, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: C.ink }, v.toFixed(1) + '%'));
      svg.append(s('text', { x, y: 300, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600 }, lab + (matched ? ` (n = ${matched.length.toLocaleString('en')})` : '')));
    });
    const eff = r1 - r0;
    frame(svg2, m2, { xlabel: T('Điểm xu hướng ê(X)', 'Propensity score ê(X)'), ticksX: 10, ticksY: 2, tfmt: v => v.toFixed(1), tfmtY: v => Math.round(v) });
    const h1 = bins(), h0 = Array(20).fill(0);
    T0.forEach(i => h0[Math.min(19, Math.floor(es[i] * 20))]++);
    const hmax = Math.max(...h1, ...h0) || 1;
    for (let k = 0; k < 20; k++) {
      const w = 556 / 20;
      svg2.append(s('rect', { x: m2.X(k / 20) + 1, y: m2.Y(h0[k] / hmax * 150), width: w - 2, height: m2.Y(0) - m2.Y(h0[k] / hmax * 150), fill: C.a, opacity: 0.35 }));
      svg2.append(s('rect', { x: m2.X(k / 20) + 1, y: m2.Y(h1[k] / hmax * 150), width: w - 2, height: m2.Y(0) - m2.Y(h1[k] / hmax * 150), fill: C.o, opacity: 0.8 }));
    }
    const sI = smd(i => X[i][0], T1, T0), sI2 = smd(i => X[i][1], T1, T0);
    const sM = matched ? Math.max(smd(i => X[i][0], MI1, MI0), smd(i => X[i][1], MI1, MI0)) : null;
    note.innerHTML = `${matched ? T('Khớp', 'Matched') : T('So sánh thô', 'Raw')}: ${T('hiệu ứng', 'effect')} = <b style="color:${C.r}">${eff.toFixed(1)}</b> ${T('điểm % (thật: −2,0)', 'pp (true: −2.0)')} · ${T('cặp khớp', 'pairs')} = <b>${matched ? matched.length : 0}</b> · SMD ${T('thu nhập', 'income')} = <b>${(matched ? sM : sI).toFixed(2)}</b> ${matched ? '' : `· SMD CIC = <b>${sI2.toFixed(2)}</b>`}<br><b style="color:${C.o}">■</b> ${T('Mua bảo hiểm', 'Insured')} <b style="color:${C.a}">■</b> ${T('Không', 'Not insured')} · ${T('chồng lấn tốt khi hai biểu đồ phủ nhau', 'good overlap when the histograms cover each other')}`;
  };
  gen2();
  const sl = slider({ label: T('Caliper (độ chặt khớp)', 'Caliper (match tightness)'), min: 0.005, max: 0.1, step: 0.005, value: cal, dp: 3, oninput: v => { cal = v; matched = null; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('bán bảo hiểm tín dụng có giảm nợ xấu?', 'does credit protection cut bad debt?')),
    h('p', { class: 'sub' }, T('3.000 hồ sơ vay mô phỏng. Khách thu nhập cao, CIC tốt vừa dễ mua bảo hiểm vừa ít quá hạn. Khớp theo điểm xu hướng để so "táo với táo".', '3,000 simulated loan files. Higher-income, good-CIC borrowers both buy protection and default less. Match on propensity to compare like with like.')),
    svg, h('div', { class: 'sim-note' }, T('Điểm xu hướng theo nhóm', 'Propensity score by group')), svg2, sl.el,
    h('div', { class: 'row' }, btn(T('Khớp điểm xu hướng', 'Propensity matching'), () => { match(); draw(); }, 'p'), btn(T('So sánh thô', 'Raw comparison'), () => { matched = null; draw(); }), btn(L.newData, () => { gen2(); draw(); })),
    note));
  draw();
}
