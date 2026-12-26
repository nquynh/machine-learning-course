// 5.5 Backtest: signal strategy vs buy-and-hold, costs, Sharpe
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 756; // ~3 years
  let r = [], P = [], cost = 0.0, showSharpe = false;
  const gen = () => {
    r = [0]; const m = [];
    for (let t = 1; t < N; t++) { m.push(t < 100 ? 0 : m.slice(-20).reduce((a, b) => a + b, 0) / 20); r.push(0.0003 + 0.5 * m[m.length - 1] + 0.008 * g()); }
    P = [1000]; for (let t = 1; t < N; t++) P.push(P[t - 1] * (1 + r[t]));
  };
  gen();
  const sig = t => { const m20 = P.slice(t - 10, t).reduce((a, b) => a + b, 0) / 10, m60 = P.slice(t - 30, t).reduce((a, b) => a + b, 0) / 30; return (m20 / m60 - 1) > 0.005 ? 1 : 0; };
  const sim = c => {
    let pos = 0, E = [1000]; const dr = [0];
    for (let t = 1; t < N; t++) {
      const s = sig(t - 1); let x = 0;
      if (s !== pos) { x -= c * Math.abs(s - pos); pos = s; }
      x += pos * r[t]; dr.push(x); E.push(E[t - 1] * (1 + x));
    }
    const mu = dr.reduce((a, b) => a + b, 0) / dr.length, sd = Math.sqrt(dr.reduce((a, b) => a + (b - mu) ** 2, 0) / dr.length);
    const sharpe = (mu - 0.0002) / (sd || 1e-9) * Math.sqrt(252);
    let pk = 0, mdd = 0; E.forEach(v => { pk = Math.max(pk, v); mdd = Math.max(mdd, 1 - v / pk); });
    return { E, sharpe, ann: (Math.pow(E[N - 1] / 1000, 252 / N) - 1) * 100, mdd: mdd * 100 };
  };
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, N], dy: [600, 2200], box: { x: 60, y: 20, w: 556, h: 260 } });
  const draw = () => {
    svg.innerHTML = '';
    const st = sim(cost), bh = sim(0); bh.E = P.map(v => 1000 * v / P[0]); bh.ann = (Math.pow(P[N - 1] / P[0], 252 / N) - 1) * 100;
    const d0 = r.slice(1); const mu = d0.reduce((a, b) => a + b, 0) / d0.length, sd = Math.sqrt(d0.reduce((a, b) => a + (b - mu) ** 2, 0) / d0.length);
    bh.sharpe = (mu - 0.0002) / sd * Math.sqrt(252); let pk = 0; bh.mdd = 0; bh.E.forEach(v => { pk = Math.max(pk, v); bh.mdd = Math.max(bh.mdd, (1 - v / pk) * 100); });
    const lo = Math.min(...st.E, ...bh.E), hi = Math.max(...st.E, ...bh.E);
    const mm = mapper({ dx: [0, N], dy: [Math.floor(lo * 0.95 / 100) * 100, Math.ceil(hi * 1.02 / 100) * 100], box: m.box });
    frame(svg, mm, { xlabel: T('Ngày giao dịch (~3 năm, minh họa)', 'Trading day (~3 years, illustrative)'), ylabel: T('Vốn (1.000 đ → đ)', 'Equity (1,000 VND → VND)'), ticksX: 10, ticksY: 4, tfmt: () => '', tfmtY: v => Math.round(v).toLocaleString('en') });
    svg.append(s('path', { d: bh.E.map((v, i) => `${i ? 'L' : 'M'}${mm.X(i).toFixed(1)},${mm.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: C.a, 'stroke-width': 2 }));
    svg.append(s('path', { d: st.E.map((v, i) => `${i ? 'L' : 'M'}${mm.X(i).toFixed(1)},${mm.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: C.r, 'stroke-width': 2.2 }));
    const trades = r.reduce((a, _, t) => t > 0 && sig(t - 1) !== sig(t - 2) ? a + 1 : a, 0);
    note.innerHTML = `<b style="color:${C.r}">—</b> ${T('Chiến lược theo mô hình', 'Model strategy')}: ${T('lời', 'return')} <b>${st.ann.toFixed(1)}%/năm</b> · ${T('sụt tối đa', 'max drawdown')} ${st.mdd.toFixed(0)}% · ${trades} ${T('lệnh đổi vị thế', 'position changes')}<br><b style="color:${C.a}">—</b> ${T('Mua và giữ', 'Buy & hold')}: ${T('lời', 'return')} <b>${bh.ann.toFixed(1)}%/năm</b> · ${T('sụt tối đa', 'max drawdown')} ${bh.mdd.toFixed(0)}%<br>${T('Chi phí mỗi lần giao dịch', 'Cost per trade')}: <b>${(cost * 100).toFixed(2)}%</b>${showSharpe ? ` · Sharpe ${T('chiến lược', 'strategy')} = <b>${st.sharpe.toFixed(2)}</b> · Sharpe ${T('mua-giữ', 'buy-hold')} = <b>${bh.sharpe.toFixed(2)}</b>` : ''}`;
  };
  const sl = slider({ label: T('Chi phí mỗi lần giao dịch (%)', 'Cost per trade (%)'), min: 0, max: 0.6, step: 0.05, value: 0, dp: 2, oninput: v => { cost = v / 100; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('"Tín hiệu" có kiếm được tiền không?', 'do "signals" make money?')),
    h('p', { class: 'sub' }, T('Mô hình theo đà (trung bình 10 ngày vs 30 ngày) trên chỉ số mô phỏng. Kéo chi phí từ 0% lên 0,6% — ở VN, mỗi vòng mua-bán tốn khoảng 0,3–0,5%.', 'Momentum model (10-day vs 30-day average) on a simulated index. Raise the cost from 0% to 0.6% — in Vietnam a round trip costs about 0.3–0.5%.')),
    svg, sl.el, h('div', { class: 'row' }, btn(T('Xem Sharpe', 'Show Sharpe'), () => { showSharpe = !showSharpe; draw(); }), btn(L.newData, () => { gen(); draw(); }, 'p')), note));
  draw();
}
