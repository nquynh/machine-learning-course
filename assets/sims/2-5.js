// 2.5 Polynomial degree: train vs test error
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame, rnd, polyfit, polyval } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const truth = x => Math.sin(x * 1.2) * 2.5 + x * 0.4;
  let train, test;
  const gen = () => {
    const all = Array.from({ length: 14 }, (_, i) => { const x = -5 + i * 10 / 13; return [x, truth(x) + rnd(-0.8, 0.8)]; });
    train = all.filter((_, i) => i % 3 !== 1); test = all.filter((_, i) => i % 3 === 1);
  };
  gen();
  let deg = 3;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [-5.5, 5.5], dy: [-6, 7], box: { x: 56, y: 20, w: 560, h: 300 } });
  const tbl = h('div', { style: 'margin-top:12px;font-size:14px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: 'x', ylabel: 'y', ticksX: 11, ticksY: 4, tfmt: v => (+v).toFixed(1) });
    const co = polyfit(train.map(p => p[0]), train.map(p => p[1]), deg);
    let d = '';
    for (let i = 0; i <= 200; i++) { const x = -5.5 + 11 * i / 200; d += (i ? 'L' : 'M') + m.X(x).toFixed(1) + ' ' + m.Y(polyval(co, x)).toFixed(1); }
    svg.append(s('path', { d, stroke: C.p, fill: 'none', 'stroke-width': 3 }));
    train.forEach(([x, y]) => svg.append(s('circle', { cx: m.X(x), cy: m.Y(y), r: 5, fill: C.a })));
    test.forEach(([x, y]) => svg.append(s('circle', { cx: m.X(x), cy: m.Y(y), r: 5.5, fill: C.o, stroke: '#fff', 'stroke-width': 1.5 })));
    const err = set => Math.sqrt(set.reduce((t, [x, y]) => t + (y - polyval(co, x)) ** 2, 0) / set.length);
    const tr = err(train), te = err(test);
    // table of degrees
    let rows = '<table class="t" style="width:100%"><tr><th>' + T('Bậc', 'Degree') + '</th><th>' + L.trainErr + '</th><th>' + L.testErr + '</th></tr>';
    let best = 0, bestE = 1e9;
    for (let k = 0; k <= 9; k++) {
      const c = polyfit(train.map(p => p[0]), train.map(p => p[1]), k);
      const e = Math.sqrt(test.reduce((t, [x, y]) => t + (y - polyval(c, x)) ** 2, 0) / test.length);
      const e2 = Math.sqrt(train.reduce((t, [x, y]) => t + (y - polyval(c, x)) ** 2, 0) / train.length);
      if (e < bestE) { bestE = e; best = k; }
      rows += `<tr style="${k === deg ? 'background:#eef2ff;font-weight:700' : ''}"><td>${k}</td><td>${e2.toFixed(2)}</td><td style="color:${e < bestE + 1e-9 ? '#16a34a' : e > bestE * 1.8 ? '#dc2626' : '#14213d'}">${e.toFixed(2)}</td></tr>`;
    }
    tbl.innerHTML = rows + '</table>';
    tbl.prepend(h('div', { class: 'sim-note', html: `${L.trainErr} = <b>${tr.toFixed(2)}</b> · ${L.testErr} = <b style="color:${C.o}">${te.toFixed(2)}</b> · ${T('bậc tốt nhất cho test:', 'best degree for test:')} <b style="color:${C.g}">${best}</b>` }));
  };
  const sl = slider({ label: L.degree, min: 1, max: 9, step: 1, value: deg, oninput: v => { deg = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('"thuộc bài" hay "hiểu bài"?', '"memorise" or "understand"?')),
    h('p', { class: 'sub' }, T('Chấm xanh = dữ liệu train (mô hình thấy). Chấm cam = dữ liệu test (mô hình chưa thấy).', 'Blue dots = train data (the model sees them). Orange dots = test data (the model never sees them).')),
    svg, sl.el, tbl,
    h('div', { class: 'sim-row' }, btn(L.newData, () => { gen(); draw(); }))));
  draw();
}
