// 2.1 Scatter plot VN-Index 11:30 vs close
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mapper, frame, rnd, pearson } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  let pts = [], out = false;
  const gen = () => { const base = rnd(1230, 1290), tilt = rnd(-0.2, 0.4); pts = Array.from({ length: 40 }, (_, i) => { const x = base + i * 0.8 + rnd(-6, 6); return [x, x + tilt * (x - base) * 0.3 + rnd(-8, 8)]; }); out = false; };
  gen();
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [1200, 1320], dy: [1200, 1320], box: { x: 56, y: 20, w: 560, h: 310 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('VN-Index lúc 11:30', 'VN-Index at 11:30'), ylabel: T('VN-Index đóng cửa', 'VN-Index at close'), ticksX: 6, ticksY: 6, tfmt: v => Math.round(v) });
    pts.forEach(([x, y], i) => svg.append(s('circle', { cx: m.X(x), cy: m.Y(y), r: 5, fill: out && i === 0 ? C.r : C.a, opacity: 0.7 })));
    const r = pearson(pts.map(p => p[0]), pts.map(p => p[1]));
    note.innerHTML = `${T('40 ngày · r =', '40 days · r =')} <b>${r.toFixed(2)}</b>` + (out ? ` · <b style="color:${C.r}">${T('có 1 điểm ngoại lai (đỏ): tin NHNN họp khẩn', 'one outlier (red): emergency central-bank meeting')}</b>` : '');
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('biểu đồ phân tán', 'scatter plot')),
    h('p', { class: 'sub' }, T('Mỗi chấm = một ngày. Nhìn hình dạng trước khi làm mô hình.', 'Each dot = one day. Look at the shape before modelling.')),
    svg, note,
    h('div', { class: 'sim-row' }, btn(L.newData, () => { gen(); draw(); }),
      btn(L.outlierOff, () => { if (!out) { pts[0][1] -= 70; out = true; } else gen(); draw(); }))));
  draw();
}
