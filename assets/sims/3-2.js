// 3.2 Linear vs sigmoid probability
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  let sig = false, x = 400;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [300, 760], dy: [-0.5, 1.5], box: { x: 56, y: 20, w: 560, h: 300 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const lin = x => 0.65 - (x - 300) * 0.0026;
  const sigm = x => 1 / (1 + Math.exp(-(lin(x) - 0.5) * 7));
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Điểm tín dụng', 'Credit score'), ylabel: T('Xác suất vỡ nợ', 'Probability of default'), ticksX: 6, ticksY: 4, tfmt: v => Math.round(v) });
    svg.append(s('rect', { x: 56, y: m.Y(1), width: 560, height: m.Y(0) - m.Y(1), fill: '#16a34a', opacity: 0.05 }));
    svg.append(s('rect', { x: 56, y: 20, width: 560, height: m.Y(1) - 20, fill: '#dc2626', opacity: 0.06 }));
    svg.append(s('line', { x1: 56, y1: m.Y(1), x2: 616, y2: m.Y(1), stroke: C.r, 'stroke-dasharray': '4 4' }));
    svg.append(s('line', { x1: 56, y1: m.Y(0), x2: 616, y2: m.Y(0), stroke: C.g, 'stroke-dasharray': '4 4' }));
    let d = '';
    for (let i = 0; i <= 120; i++) { const xx = 300 + 460 * i / 120; d += (i ? 'L' : 'M') + m.X(xx).toFixed(1) + ' ' + m.Y(sig ? sigm(xx) : lin(xx)).toFixed(1); }
    svg.append(s('path', { d, stroke: sig ? C.p : C.o, fill: 'none', 'stroke-width': 3.5 }));
    const p = sig ? sigm(x) : lin(x);
    svg.append(s('line', { x1: m.X(x), y1: 20, x2: m.X(x), y2: 320, stroke: C.ink, 'stroke-dasharray': '4 4' }));
    svg.append(s('circle', { cx: m.X(x), cy: m.Y(p), r: 9, fill: p > 1 || p < 0 ? C.r : (sig ? C.p : C.o) }));
    svg.append(s('text', { x: m.X(x) + 14, y: m.Y(p) - 12, 'font-size': 13, 'font-weight': 700 }, 'p = ' + p.toFixed(2)));
    note.innerHTML = `${T('Điểm', 'Score')} = ${Math.round(x)} → p = <b style="color:${p > 1 || p < 0 ? C.r : C.ink}">${p.toFixed(2)}</b>` +
      (p > 1 || p < 0 ? ` · <b style="color:${C.r}">${T('Vô lý: xác suất ngoài [0, 1]!', 'Impossible: probability outside [0, 1]!')}</b>` : '') +
      (sig ? ` · <b style="color:${C.p}">${T('sigmoid luôn nằm trong 0–1', 'sigmoid always stays within 0–1')}</b>` : '');
  };
  const sl = slider({ label: T('Điểm tín dụng', 'Credit score'), min: 300, max: 760, step: 5, value: x, oninput: v => { x = v; draw(); } });
  const tb = btn(L.sigmoid, () => { sig = !sig; tb.textContent = sig ? L.linear : L.sigmoid; draw(); }, 'go');
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('đường thẳng hay chữ S?', 'a line or an S?')),
    h('p', { class: 'sub' }, T('Xác suất phải nằm giữa 0 và 1. Kéo điểm tín dụng xuống rất thấp và xem chuyện gì xảy ra.', 'A probability must lie between 0 and 1. Drag the score very low and see what happens.')),
    svg, sl.el, note, h('div', { class: 'sim-row' }, tb)));
  draw();
}
