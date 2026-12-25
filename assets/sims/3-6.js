// 3.6 Capstone: threshold vs expected profit
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, Math.random()))) * Math.cos(2 * Math.PI * Math.random());
  const good = () => 630 + 55 * g(), bad = () => 715 + 50 * g();
  const data = [...Array.from({ length: 950 }, () => ({ p: good(), y: 0 })), ...Array.from({ length: 50 }, () => ({ p: bad(), y: 1 }))];
  let th = 690, loss = 1;
  const profit = (t, Ls) => data.reduce((s2, d) => d.p < t ? s2 + (d.y ? -Ls : 1) : s2, 0);
  const svg = s('svg', { viewBox: '0 0 640 345' });
  const m = mapper({ dx: [480, 920], dy: [-60, 950], box: { x: 64, y: 20, w: 550, h: 270 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;margin-top:10px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: L.threshold, ylabel: L.profit, ticksX: 5, ticksY: 5, tfmt: v => Math.round(v) });
    svg.append(s('line', { x1: 64, y1: m.Y(0), x2: 614, y2: m.Y(0), stroke: '#94a3b8' }));
    let d = '', bestT = 500, bestP = -1e9;
    for (let i = 0; i <= 100; i++) { const t = 500 + 400 * i / 100; const p = profit(t, loss); if (p > bestP) { bestP = p; bestT = t; } d += (i ? 'L' : 'M') + m.X(t).toFixed(1) + ' ' + m.Y(p).toFixed(1); }
    svg.append(s('path', { d, stroke: C.p, fill: 'none', 'stroke-width': 3 }));
    svg.append(s('line', { x1: m.X(th), y1: 20, x2: m.X(th), y2: 290, stroke: C.ink, 'stroke-dasharray': '4 4' }));
    svg.append(s('circle', { cx: m.X(th), cy: m.Y(profit(th, loss)), r: 8, fill: C.r }));
    svg.append(s('circle', { cx: m.X(bestT), cy: m.Y(bestP), r: 6, fill: C.g }));
    svg.append(s('text', { x: m.X(bestT), y: m.Y(bestP) - 10, 'text-anchor': 'middle', 'font-size': 12, fill: C.g, 'font-weight': 700 }, T('tối ưu ', 'optimal ') + Math.round(bestT)));
    const TP = data.filter(d => d.y === 1 && d.p < th).length, FP = data.filter(d => d.y === 0 && d.p < th).length;
    note.innerHTML = `${T('Duyệt', 'Approved')} = <b>${TP + FP}</b> (${T('gồm', 'incl.')} ${TP} ${T('vỡ nợ lọt', 'defaulters')} + ${FP} ${T('khách tốt', 'good clients')}) · ${L.profit} = ${TP + FP} − ${TP}×${loss} = <b style="color:${C.r}">${profit(th, loss)}</b><br>` +
      `${T('Mất 1 khoản vỡ nợ =', 'Each default costs')} <b>${loss}</b> ${T('khoản lãi', 'interest units')} · ${T('Ngưỡng tối ưu:', 'Optimal threshold:')} <b style="color:${C.g}">${Math.round(bestT)}</b>`;
  };
  const sl = slider({ label: L.threshold, min: 500, max: 900, step: 5, value: th, oninput: v => { th = v; draw(); } });
  const tb = btn(L.interest2, () => { loss = loss === 1 ? 3 : 1; tb.textContent = loss === 1 ? L.interest2 : T('Trở lại lãi bình thường', 'Back to normal interest'); draw(); });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('ngưỡng duyệt và lợi nhuận', 'approval threshold and profit')),
    h('p', { class: 'sub' }, T('1.000 hồ sơ (mô phỏng). Cho vay 1 khoản tốt lãi +1. Ngưỡng cao = ít cho vay, ít lỗ. Ngưỡng thấp = lời nhiều nhưng lỗ nặng.', '1,000 applications (simulated). A good loan earns +1. High threshold = lend less, lose less. Low threshold = more profit but bigger losses.')),
    svg, sl.el, note,
    h('div', { class: 'sim-row' }, tb, btn(T('Về ngưỡng tối ưu', 'Go to the optimal threshold'), () => { let bt = 500, bp = -1e9; for (let t = 500; t <= 900; t += 5) { const p = profit(t, loss); if (p > bp) { bp = p; bt = t; } } sl.set(bt); th = bt; draw(); }, 'go'))));
  draw();
}
