// 1.6 Correlation slider
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame, rnd, pearson } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  let pts = [];
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const gen = r => { pts = Array.from({ length: 60 }, () => { const x = gauss(); const y = r * x + Math.sqrt(1 - r * r) * gauss(); return [x * 1.5, y * 3]; }); };
  gen(0.7);
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const out = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const m = mapper({ dx: [-5, 5], dy: [-10, 10], box: { x: 56, y: 20, w: 560, h: 310 } });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Lợi suất VN-Index (%, ngày)', 'VN-Index return (%, daily)'), ylabel: T('Lợi suất quỹ trái phiếu (%)', 'Bond fund return (%)'), ticksX: 10, ticksY: 4 });
    pts.forEach(([x, y]) => svg.append(s('circle', { cx: m.X(x), cy: m.Y(y), r: 5, fill: y >= 0 ? C.a : C.o, opacity: 0.7 })));
    const r = pearson(pts.map(p => p[0]), pts.map(p => p[1]));
    out.innerHTML = `r = <b style="color:${Math.abs(r) > 0.5 ? C.r : C.ink}">${r.toFixed(2)}</b> · ` + (Math.abs(r) < 0.15 ? T('không có quan hệ tuyến tính', 'no linear relation') : r > 0 ? T('cùng chiều', 'move together') : T('ngược chiều', 'move oppositely'));
  };
  const sl = slider({ label: 'r', min: -1, max: 1, step: 0.1, value: 0.7, dp: 1, fmt: v => v.toFixed(1), oninput: v => { gen(v); draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('chỉnh mối quan hệ giữa hai biến', 'tune the link between two variables')),
    h('p', { class: 'sub' }, T('60 ngày giao dịch (mô phỏng). Đặt r = +1, 0, −0,8 để cảm nhận.', '60 trading days (simulated). Set r = +1, 0, −0.8 to feel the difference.')),
    svg, sl.el, out,
    h('div', { class: 'sim-row' }, btn(L.newData, () => { gen(sl.get()); draw(); }))));
  draw();
}
