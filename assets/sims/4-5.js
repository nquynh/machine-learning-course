// 4.5 Random Forest vs a single tree
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const F = 5, NAMES = [T('thu nhập', 'income'), T('nợ cũ', 'past debt'), T('tuổi thẻ', 'card age'), T('giao dịch 30 ngày', 'tx 30d'), T('điểm CIC*', 'credit score*')];
  let data;
  const gen = () => { data = Array.from({ length: 400 }, (_, i) => { const x = Array.from({ length: F }, () => g()); const logit = 1.3 * x[0] - 1.6 * x[1] + 0.7 * x[2] - 0.9 * x[3] + 1.0 * x[4]; return { x, y: Math.random() < 1 / (1 + Math.exp(-logit)) ? 1 : 0, test: i % 4 === 0 }; }); };
  gen();
  const imp = c => { const q = c.filter(d => d.y === 1).length / c.length; return 1 - q * q - (1 - q) * (1 - q); };
  const tree = (set, depth, feats) => {
    if (depth === 0 || set.length < 4) return { p: set.filter(d => d.y === 1).length / set.length };
    let bestG = -1e-9, bestF = -1, bestA = [], bestB = [], bth = 0;
    for (const f of feats) {
      const vals = [...new Set(set.map(d => d.x[f]))].sort((a, b) => a - b);
      for (let i = 0; i < vals.length - 1; i += Math.max(1, Math.floor(vals.length / 8))) {
        const th = (vals[i] + vals[i + 1]) / 2;
        const a = set.filter(d => d.x[f] < th), b = set.filter(d => d.x[f] >= th);
        if (!a.length || !b.length) continue;
        const gg = imp(set) - (a.length * imp(a) + b.length * imp(b)) / set.length;
        if (gg > bestG) { bestG = gg; bestF = f; bestA = a; bestB = b; bth = th; }
      }
    }
    if (bestF < 0) return { p: set.filter(d => d.y === 1).length / set.length };
    return { f: bestF, th: bth, a: tree(bestA, depth - 1, feats), b: tree(bestB, depth - 1, feats) };
  };
  const predP = (t, x) => t.p != null ? t.p : predP(x[t.f] < t.th ? t.a : t.b, x);
  let forest = [], n = 1, depth = 6, curveCache = null;
  const train = () => data.filter(d => !d.test), test = () => data.filter(d => d.test);
  const fit = () => {
    const tr = train();
    forest = Array.from({ length: n }, () => {
      const boot = Array.from({ length: tr.length }, () => tr[Math.floor(Math.random() * tr.length)]);
      const feats = [...Array(F).keys()].sort(() => Math.random() - 0.5).slice(0, Math.max(2, Math.floor(Math.sqrt(F)) + 1));
      return tree(boot, depth, feats);
    });
  };
  const vote = x => forest.reduce((t, tr) => t + predP(tr, x), 0) / forest.length;
  const acc = set => set.filter(d => (vote(d.x) > 0.5 ? 1 : 0) === d.y).length / set.length;
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const m = mapper({ dx: [1, 50], dy: [0.6, 1], box: { x: 60, y: 20, w: 556, h: 250 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const tbl = h('div', { style: 'margin-top:8px;font-size:13px' });
  const computeCurve = () => {
    const saved = n; curveCache = [1, 5, 10, 20, 30, 50].map(k => { n = k; fit(); const a = acc(test()); const b = acc(train()); return [k, a, b]; }); n = saved;
  };
  const draw = () => {
    if (!curveCache) computeCurve();
    fit();
    const a1 = acc(test()), b1 = acc(train());
    const one = curveCache;
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Số cây trong rừng', 'Number of trees'), ylabel: T('Độ chính xác', 'Accuracy'), ticksX: 5, ticksY: 4, tfmtY: v => Math.round(v * 100) + '%', tfmt: v => Math.round(v) });
    [[0, C.a], [1, C.o]].forEach(([k, col]) => {
      const pts = one.map(([kk, a, b]) => [kk, k ? b : a]);
      svg.append(s('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + m.X(p[0]) + ' ' + m.Y(p[1])).join(''), stroke: col, fill: 'none', 'stroke-width': 3 }));
      pts.forEach(p => svg.append(s('circle', { cx: m.X(p[0]), cy: m.Y(p[1]), r: 4.5, fill: col })));
    });
    svg.append(s('text', { x: 600, y: m.Y(b1) - 10, 'text-anchor': 'end', 'font-size': 12, 'font-weight': 700, fill: C.a }, T('Train accuracy', 'Train accuracy')));
    svg.append(s('text', { x: 600, y: m.Y(a1) + 20, 'text-anchor': 'end', 'font-size': 12, 'font-weight': 700, fill: C.o }, T('Test accuracy', 'Test accuracy')));
    tbl.innerHTML = `<table class="t" style="width:100%"><tr><th>${T('Số cây', 'Trees')}</th><th>${L.trainErr}</th><th>${L.testErr}</th></tr>` +
      one.map(([k, a, b]) => `<tr style="${k === n ? 'background:#eef2ff;font-weight:700' : ''}"><td>${k}</td><td>${(b * 100).toFixed(1)}%</td><td style="color:${a > 0.75 ? '#16a34a' : '#dc2626'}">${(a * 100).toFixed(1)}%</td></tr>`).join('') + '</table>';
    note.innerHTML = `${T('Số cây', 'Trees')} = <b>${n}</b> · ${T('độ sâu mỗi cây', 'depth per tree')} = ${depth} · ${L.trainErr} = <b>${(b1 * 100).toFixed(1)}%</b> · ${L.testErr} = <b style="color:${C.o}">${(a1 * 100).toFixed(1)}%</b>` +
      (n >= 30 ? ` · <b style="color:${C.g}">${T('rừng đã "ổn định" phiếu bầu', 'the vote has stabilised')}</b>` : n === 1 ? ` · <b style="color:${C.r}">${T('một cây: nhạy với dữ liệu, test thấp', 'one tree: sensitive, low test score')}</b>` : '');
  };
  const sl = slider({ label: T('Số cây', 'Trees'), min: 1, max: 50, step: 1, value: n, oninput: v => { n = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('một cây hay cả khu rừng?', 'one tree or a whole forest?')),
    h('p', { class: 'sub' }, T('400 khách vay (mô phỏng): 1 = vỡ nợ. Mỗi cây học từ một mẫu bootstrap và chỉ thấy 3/5 biến ở mỗi câu hỏi. *điểm CIC ở đây là mô phỏng, không phải dữ liệu thật.', '400 borrowers (simulated): 1 = default. Each tree learns from a bootstrap sample and sees only 3 of 5 features per split. *the CIC score here is simulated, not real data.')),
    svg, sl.el, note, tbl,
    h('div', { class: 'sim-row' }, btn(L.newData, () => { gen(); curveCache = null; draw(); }))));
  draw();
}
