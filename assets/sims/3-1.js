// 3.1 Classification by threshold on credit score
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame, rnd } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  let data;
  const gen = () => { data = Array.from({ length: 120 }, () => { const good = Math.random() < 0.8; const x = good ? 560 + rnd(-1, 1) * 120 : 480 + rnd(-1, 1) * 120; return { x, y: good ? 0 : 1 }; }); };
  gen();
  let th = 520;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [300, 760], dy: [0, 1], box: { x: 56, y: 20, w: 560, h: 300 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Điểm tín dụng', 'Credit score'), ylabel: T('1 = vỡ nợ', '1 = default'), ticksX: 6, ticksY: 2, tfmt: v => Math.round(v) });
    data.forEach((d, i) => svg.append(s('circle', { cx: m.X(d.x), cy: m.Y(d.y) + ((i % 7) - 3) * 7, r: 5, fill: d.y ? C.r : C.a, opacity: 0.7 })));
    svg.append(s('line', { x1: m.X(th), y1: 20, x2: m.X(th), y2: 320, stroke: C.ink, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }));
    svg.append(s('text', { x: m.X(th) + 8, y: 36, 'font-size': 12, 'font-weight': 700 }, L.threshold + ' ' + Math.round(th)));
    svg.append(s('text', { x: m.X(th) - 10, y: 316, 'text-anchor': 'end', 'font-size': 12, fill: C.g, 'font-weight': 700 }, '← ' + T('duyệt', 'approve')));
    svg.append(s('text', { x: m.X(th) + 10, y: 316, 'font-size': 12, fill: C.r, 'font-weight': 700 }, T('từ chối', 'reject') + ' →'));
    const acc = data.filter(d => ((d.x >= th ? 0 : 1) === d.y)).length / data.length;
    const base = Math.max(data.filter(d => d.y === 0).length, data.filter(d => d.y === 1).length) / data.length;
    note.innerHTML = `${L.accuracy} = <b>${(acc * 100).toFixed(0)}%</b> · ${T('Mốc "luôn đoán đa số":', 'Baseline "always majority":')} ${(base * 100).toFixed(0)}% · ${T('Tỷ lệ vỡ nợ trong dữ liệu:', 'Default rate in data:')} ${(100 - base * 100).toFixed(0)}%`;
  };
  const sl = slider({ label: L.threshold, min: 380, max: 680, step: 5, value: th, oninput: v => { th = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('phân loại bằng một ngưỡng', 'classify with one threshold')),
    h('p', { class: 'sub' }, T('120 hồ sơ vay (minh họa). Xanh = trả nợ, đỏ = vỡ nợ. Kéo ngưỡng để tách hai nhóm.', '120 loan applications (illustrative). Blue = repaid, red = default. Drag the threshold to separate them.')),
    svg, sl.el, note,
    h('div', { class: 'sim-row' }, btn(L.newData, () => { gen(); draw(); }))));
  draw();
}
