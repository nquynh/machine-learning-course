// 2.2 Fit a line by hand (ads vs revenue)
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame, rnd, polyfit, polyval } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const pts = Array.from({ length: 12 }, (_, i) => { const x = 2 + i * 1.6; return [x, 150 + 3.6 * x + rnd(-20, 20)]; });
  const co = polyfit(pts.map(p => p[0]), pts.map(p => p[1]), 1);
  let a = 170, b = 2, showBest = false;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [0, 22], dy: [100, 280], box: { x: 56, y: 20, w: 560, h: 310 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Chi quảng cáo (triệu đồng)', 'Ad spend (million VND)'), ylabel: T('Doanh thu (triệu đồng)', 'Revenue (million VND)'), ticksX: 11, ticksY: 6, tfmt: v => Math.round(v) });
    pts.forEach(([x, y]) => svg.append(s('circle', { cx: m.X(x), cy: m.Y(y), r: 5.5, fill: C.a, opacity: 0.75 })));
    if (showBest) svg.append(s('line', { x1: m.X(0), y1: m.Y(co[0]), x2: m.X(22), y2: m.Y(co[0] + co[1] * 22), stroke: C.g, 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }));
    svg.append(s('line', { x1: m.X(0), y1: m.Y(a), x2: m.X(22), y2: m.Y(a + b * 22), stroke: C.o, 'stroke-width': 3 }));
    const sse = pts.reduce((t, [x, y]) => t + (y - (a + b * x)) ** 2, 0);
    const best = pts.reduce((t, [x, y]) => t + (y - (co[0] + co[1] * x)) ** 2, 0);
    note.innerHTML = `${T('Đường của bạn', 'Your line')}: y = <b>${a.toFixed(0)} + ${b.toFixed(1)}·x</b> · SSE = <b>${Math.round(sse)}</b>` +
      (showBest ? ` · ${T('Đường tốt nhất', 'Best line')}: <b style="color:${C.g}">${co[0].toFixed(0)} + ${co[1].toFixed(1)}·x</b>, SSE = <b style="color:${C.g}">${Math.round(best)}</b>` : '') +
      ` · ${T('Với 10 triệu quảng cáo:', 'With 10 million in ads:')} ≈ <b>${(a + b * 10).toFixed(0)}</b>${T(' triệu', ' million')}`;
  };
  const sa = slider({ label: L.inter + ' a', min: 100, max: 240, step: 2, value: a, oninput: v => { a = v; draw(); } });
  const sb = slider({ label: L.slope + ' b', min: -2, max: 9, step: 0.1, value: b, dp: 1, fmt: v => v.toFixed(1), oninput: v => { b = v; draw(); } });
  const bb = btn(L.showLine, () => { showBest = !showBest; bb.textContent = showBest ? T('Ẩn đường hồi quy', 'Hide regression line') : L.showLine; draw(); });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('tự khớp đường thẳng', 'fit the line yourself')),
    h('p', { class: 'sub' }, T('12 cửa hàng cà phê ở Đà Nẵng (minh họa). Kéo a và b cho tới khi đường "nằm giữa" đám điểm.', '12 coffee stores in Da Nang (illustrative). Drag a and b until the line sits "in the middle" of the dots.')),
    svg, note, sa.el, sb.el,
    h('div', { class: 'sim-row' }, bb)));
  draw();
}
