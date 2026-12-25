// 3.5 Overfitting with k-nearest neighbours (decision boundary gets too wiggly at k = 1)
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, Math.random()))) * Math.cos(2 * Math.PI * Math.random());
  const sq = x => (Math.max(0, x) > 0 ? 1 : 0);
  let data, k = 1;
  const gen = () => {
    data = Array.from({ length: 300 }, (_, i) => {
      const x = 300 + 460 * Math.random();
      // true rule: risk rises with score; nonlinear "bump" zone in the middle makes it interesting
      const logit = -2.6 + (x - 300) / 85 + 1.6 * Math.exp(-((x - 560) ** 2) / 1800);
      const p = 1 / (1 + Math.exp(-logit));
      return { x, y: Math.random() < p ? 1 : 0, test: i % 4 === 0 };
    });
  };
  gen();
  const train = () => data.filter(d => !d.test);
  const knn = (x, tr) => {
    const near = [...tr].sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).slice(0, k);
    return near.reduce((t, d) => t + d.y, 0) > near.length / 2 ? 1 : 0;
  };
  const acc = (set, tr) => set.filter(d => knn(d.x, tr) === d.y).length / set.length;
  const svg = s('svg', { viewBox: '0 0 640 360' });
  const m = mapper({ dx: [300, 760], dy: [0, 1], box: { x: 56, y: 20, w: 560, h: 280 } });
  const tbl = h('div', { style: 'margin-top:10px;font-size:13px;max-height:230px;overflow:auto' });
  const sum = h('div', { class: 'sim-note', style: 'font-size:15px;margin-top:8px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Điểm tín dụng', 'Credit score'), ylabel: T('1 = vỡ nợ', '1 = default'), ticksX: 6, ticksY: 1, tfmt: v => Math.round(v) });
    const tr = train(), te = data.filter(d => d.test);
    let d = '', prev = null, segStart = 300;
    const flush = (x0, x1, p) => {
      if (prev === null) return;
      const yy = prev === 1 ? m.Y(0.93) : m.Y(0.07);
      d += (d ? 'L' : 'M') + m.X(x0).toFixed(1) + ' ' + yy.toFixed(1) + ' L' + m.X(x1).toFixed(1) + ' ' + yy.toFixed(1);
    };
    for (let x = 300; x <= 760; x += 2) {
      const p = knn(x, tr);
      if (prev !== null && p !== prev) { flush(segStart, x, prev); segStart = x; }
      prev = p;
    }
    flush(segStart, 760, prev);
    svg.append(s('path', { d, stroke: C.p, fill: 'none', 'stroke-width': k === 1 ? 2 : 3.5 }));
    data.forEach((c, i) => svg.append(s('circle', { cx: m.X(c.x), cy: m.Y(c.y) + ((i % 6) - 2.5) * 6, r: c.test ? 4.5 : 3.8, fill: c.y ? C.r : C.a, opacity: c.test ? 0.9 : 0.55, stroke: c.test ? '#fff' : 'none', 'stroke-width': 1 })));
    svg.append(s('text', { x: 610, y: 36, 'text-anchor': 'end', 'font-size': 12, fill: C.p, 'font-weight': 700 }, T('đường ranh giới dự đoán', 'predicted boundary')));
    let rows = '<table class="t" style="width:100%"><tr><th>k</th><th>' + L.trainErr + '</th><th>' + L.testErr + '</th></tr>';
    let bestK = 1, bestA = 0;
    const res = [];
    for (const kk of [1, 3, 5, 9, 15, 21, 31, 41, 61, 81]) {
      const saved = k; k = kk;
      const a = acc(tr, tr), b = acc(te, tr);
      k = saved;
      res.push([kk, a, b]);
      if (b > bestA) { bestA = b; bestK = kk; }
    }
    res.forEach(([kk, a, b]) => rows += `<tr style="${kk === k ? 'background:#eef2ff;font-weight:700' : ''}${kk === bestK ? ';background:#f0fdf4' : ''}"><td>${kk}</td><td>${(a * 100).toFixed(1)}%</td><td style="color:${b < bestA - 0.005 ? '#dc2626' : '#16a34a'}">${(b * 100).toFixed(1)}%</td></tr>`);
    tbl.innerHTML = rows + '</table>';
    sum.innerHTML = `${T('k', 'k')} = <b>${k}</b> · ${L.trainErr} = <b>${(acc(tr, tr) * 100).toFixed(1)}%</b> · ${L.testErr} = <b style="color:${C.o}">${(acc(te, tr) * 100).toFixed(1)}%</b> · ${T('k tốt nhất cho test:', 'best k for test:')} <b style="color:${C.g}">${bestK}</b>` +
      (k === 1 ? ` · <b style="color:${C.r}">${T('k=1: "thuộc" từng khách, đường ranh giới ngoằn ngoèo', 'k=1: memorises every client, boundary is jagged')}</b>` : k >= 41 ? ` · <b style="color:${C.o}">${T('k lớn: quá đơn giản (underfit)', 'large k: too simple (underfit)')}</b>` : '');
  };
  const sl = slider({ label: T('Số láng giềng k', 'Neighbours k'), min: 1, max: 81, step: 1, value: k, oninput: v => { k = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('k nhỏ hay k lớn?', 'small k or large k?')),
    h('p', { class: 'sub' }, T('Mô hình "k láng giềng gần nhất": hỏi k khách giống nhất, nghe đa số. Chấm đậm có viền trắng = dữ liệu test.', '"k-nearest neighbours": ask the k most similar clients and take the majority. Bold dots with white edge = test data.')),
    svg, sl.el, sum, tbl,
    h('div', { class: 'sim-row' }, btn(L.newData, () => { gen(); draw(); }))));
  draw();
}
