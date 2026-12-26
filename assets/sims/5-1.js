// 5.1 SJC gold price as random walk with drift + AR(1) memory
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 400;
  let rho = 0.5, P = [], r = [];
  const gen = () => {
    P = [78]; r = [0];
    for (let t = 1; t < N; t++) {
      const m = 0.3 * (1 - rho) + rho * r[t - 1] + 0.35 * g(); // million VND per day
      r.push(m); P.push(P[t - 1] + m);
    }
  };
  gen();
  const acf = (x, lag) => { const mu = x.reduce((a, b) => a + b, 0) / x.length; let num = 0, den = 0; for (let i = 0; i < x.length; i++) { den += (x[i] - mu) ** 2; if (i >= lag) num += (x[i] - mu) * (x[i - lag] - mu); } return num / den; };
  const svg = s('svg', { viewBox: '0 0 640 330' }), svg2 = s('svg', { viewBox: '0 0 640 170' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, N], dy: [30, 160], box: { x: 56, y: 20, w: 560, h: 260 } });
  const m2 = mapper({ dx: [0, 10.5], dy: [-0.2, 1.05], box: { x: 56, y: 15, w: 560, h: 110 } });
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    frame(svg, m, { xlabel: T('Ngày giao dịch (mô phỏng)', 'Trading day (simulated)'), ylabel: T('Giá vàng (triệu đ/lượng)', 'Gold price (m VND/tael)'), ticksX: 8, ticksY: 4, tfmt: v => Math.round(v), tfmtY: v => Math.round(v) });
    svg.append(s('path', { d: P.map((v, i) => `${i ? 'L' : 'M'}${m.X(i).toFixed(1)},${m.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: '#d4a017', 'stroke-width': 2.2 }));
    svg.append(s('path', { d: P.map((v, i) => `M0,${m.Y(v)} L${N},${m.Y(v)}`).slice(0, 0).join(''), fill: 'none' }));
    const momo = [];
    for (let k = 0; k < N - 30; k += 1) { const w = P.slice(k, k + 30); momo.push(w.reduce((a, b) => a + b, 0) / 30); }
    svg.append(s('path', { d: momo.map((v, i) => `${i ? 'L' : 'M'}${m.X(i + 15).toFixed(1)},${m.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: C.a, 'stroke-width': 1.4, opacity: 0.7, 'stroke-dasharray': '5 4' }));
    frame(svg2, m2, { xlabel: T('Độ trễ (ngày)', 'Lag (days)'), ticksX: 10, ticksY: 2, tfmt: v => Math.round(v), tfmtY: v => v.toFixed(1) });
    svg2.append(s('line', { x1: 56, y1: m2.Y(0), x2: 616, y2: m2.Y(0), stroke: C.mut }));
    for (let k = 1; k <= 10; k++) {
      const a = acf(r, k);
      svg2.append(s('rect', { x: m2.X(k) - 16, y: Math.min(m2.Y(0), m2.Y(a)), width: 32, height: Math.abs(m2.Y(a) - m2.Y(0)), fill: k <= 3 ? C.r : C.a, opacity: 0.8, rx: 3 }));
      svg2.append(s('text', { x: m2.X(k), y: m2.Y(a) - 5, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: C.ink }, a.toFixed(2)));
    }
    svg2.append(s('text', { x: 56, y: 14, 'font-size': 12, 'font-weight': 700, fill: C.ink }, T('Tự tương quan của lợi suất theo độ trễ', 'Return autocorrelation by lag')));
    const a1 = acf(P, 1);
    note.innerHTML = `${T('Độ nhớ rho', 'Memory rho')} = <b>${rho.toFixed(2)}</b> · ${T('Tự tương quan của giá', 'Price autocorrelation')} lag-1 = <b>${a1.toFixed(3)}</b> · ${T('Tự tương quan của lợi suất', 'Return autocorrelation')} lag-1 = <b>${acf(r, 1).toFixed(2)}</b><br>${rho < 0.15 ? T('rho thấp: giá đi như tung đồng xu — không thể dự báo.', 'Low rho: the price is a coin flip — unpredictable.') : T('rho cao: có xu hướng "đi tiếp", đường đứt nét (trung bình 30 ngày) theo sau giá.', 'High rho: momentum — the dashed line (30-day mean) follows the price.')}`;
  };
  const sl = slider({ label: T('Độ nhớ rho', 'Memory rho'), min: 0, max: 0.95, step: 0.05, value: rho, dp: 2, oninput: v => { rho = v; gen(); draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('giá vàng SJC có "nhớ" không?', 'does the SJC gold price have "memory"?')),
    h('p', { class: 'sub' }, T('Chuỗi giá mô phỏng 400 ngày (triệu đ/lượng). Kéo rho: 0 = bước đi ngẫu nhiên hoàn toàn, cao = có xu hướng. Xanh đứt: trung bình 30 ngày.', 'Simulated 400-day price (m VND/tael). Drag rho: 0 = pure random walk, high = trending. Blue dashed: 30-day average.')),
    svg, h('div', { class: 'sim-note' }, T('Biểu đồ dưới: độ nhớ còn lại sau mỗi ngày', 'Lower chart: remaining memory at each lag')),
    svg2, sl.el, h('div', { class: 'row' }, btn(L.newData, () => { gen(); draw(); }, 'p')), note));
  draw();
}
