// 2.3 Least squares: residual squares + loss curve over slope
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame, rnd, polyfit } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const pts = Array.from({ length: 10 }, (_, i) => { const x = 2 + i * 1.8; return [x, 150 + 3.6 * x + rnd(-22, 22)]; });
  const co = polyfit(pts.map(p => p[0]), pts.map(p => p[1]), 1);
  let b = 0.5;
  const sse = bb => pts.reduce((t, [x, y]) => t + (y - (co[0] + bb * x)) ** 2, 0);
  const bmin = Math.max(0, co[1] - 5), bmax = co[1] + 6;
  const svg = s('svg', { viewBox: '0 0 640 245' }), svg2 = s('svg', { viewBox: '0 0 640 245' });
  const m = mapper({ dx: [0, 22], dy: [100, 280], box: { x: 56, y: 20, w: 560, h: 160 } });
  const m2 = mapper({ dx: [bmin, bmax], dy: [0, sse(bmin) * 1.05], box: { x: 56, y: 20, w: 560, h: 160 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    frame(svg, m, { xlabel: T('Quảng cáo (triệu đồng)', 'Ad spend (million VND)'), ylabel: '', ticksX: 11, ticksY: 3, tfmt: v => Math.round(v) });
    pts.forEach(([x, y]) => {
      const yh = co[0] + b * x, side = Math.abs(y - yh);
      svg.append(s('rect', { x: m.X(x), y: Math.min(m.Y(y), m.Y(yh)), width: Math.max(2, (m.X(x + side) - m.X(x))), height: Math.abs(m.Y(y) - m.Y(yh)), fill: y > yh ? C.g : C.o, opacity: 0.18, stroke: y > yh ? C.g : C.o, 'stroke-dasharray': '3 3' }));
      svg.append(s('line', { x1: m.X(x), y1: m.Y(y), x2: m.X(x), y2: m.Y(yh), stroke: y > yh ? C.g : C.o, 'stroke-width': 2 }));
      svg.append(s('circle', { cx: m.X(x), cy: m.Y(y), r: 4.5, fill: C.a }));
    });
    svg.append(s('line', { x1: m.X(0), y1: m.Y(co[0]), x2: m.X(22), y2: m.Y(co[0] + b * 22), stroke: C.p, 'stroke-width': 3 }));
    frame(svg2, m2, { xlabel: T('Độ dốc b', 'Slope b'), ylabel: L.loss, ticksX: 6, ticksY: 4, tfmt: v => Math.round(v) });
    let d = '';
    for (let i = 0; i <= 100; i++) { const bb = bmin + (bmax - bmin) * i / 100; d += (i ? 'L' : 'M') + m2.X(bb).toFixed(1) + ' ' + m2.Y(sse(bb)).toFixed(1); }
    svg2.append(s('path', { d, stroke: C.ink, fill: 'none', 'stroke-width': 2 }));
    svg2.append(s('line', { x1: m2.X(b), y1: 20, x2: m2.X(b), y2: 180, stroke: C.p, 'stroke-dasharray': '4 4' }));
    svg2.append(s('circle', { cx: m2.X(b), cy: m2.Y(sse(b)), r: 7, fill: C.p }));
    svg2.append(s('circle', { cx: m2.X(co[1]), cy: m2.Y(sse(co[1])), r: 5, fill: C.g }));
    svg2.append(s('text', { x: 612, y: 34, 'text-anchor': 'end', 'font-size': 12, fill: C.g, 'font-weight': 700 }, T('đáy: b tốt nhất = ', 'bottom: best b = ') + co[1].toFixed(2)));
    note.innerHTML = `${T('Loss (SSE)', 'Loss (SSE)')} = <b style="color:${C.p}">${Math.round(sse(b))}</b> · ${T('nhỏ nhất tại b =', 'minimum at b =')} <b style="color:${C.g}">${co[1].toFixed(2)}</b> (loss = ${Math.round(sse(co[1]))})`;
  };
  const sl = slider({ label: L.slope + ' b', min: bmin, max: bmax, step: 0.1, value: b, dp: 1, fmt: v => v.toFixed(1), oninput: v => { b = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('phần dư bình phương và "thung lũng loss"', 'squared residuals and the "loss valley"')),
    h('p', { class: 'sub' }, T('Mỗi hình chữ nhật = bình phương khoảng cách từ điểm tới đường. Đồ thị dưới: loss theo độ dốc b.', 'Each rectangle = squared distance from a dot to the line. Lower chart: loss versus slope b.')),
    svg, svg2, note, sl.el,
    h('div', { class: 'sim-row' },
      btn(T('Về đáy thung lũng', 'Go to the valley bottom'), () => { sl.set(co[1]); b = co[1]; draw(); }, 'go'),
      btn(L.findOpt, () => { let best = 0; for (let v = bmin; v <= bmax; v += 0.01) if (sse(v) < sse(best)) best = v; sl.set(best); b = best; draw(); }, 'go'))));
  draw();
}
