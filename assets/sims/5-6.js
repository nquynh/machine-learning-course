// 5.6 Multiple testing: 200 random strategies, pick best on train, test on holdout
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 1260, TR = 880, NS = 200;
  let r = [], P = [], S = [], best = -1, tested = false, round = 0;
  const gen = () => {
    r = [0]; P = [1000];
    for (let t = 1; t < N; t++) { r.push(0.0003 + 0.012 * g()); P.push(P[t - 1] * (1 + r[t])); }
    // 200 random strategies: position = sign of a random smoothed signal
    S = [];
    for (let k = 0; k < NS; k++) {
      const w = [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5], th = (Math.random() - 0.5) * 0.04;
      const pos = [0], E = [1000]; const dr = [];
      for (let t = 1; t < N; t++) {
        const a = t > 1 ? r[t - 1] : 0, b = t > 3 ? r[t - 2] : 0, c = t > 5 ? r[t - 3] : 0;
        const sg = w[0] * a + w[1] * b + w[2] * c;
        pos.push(sg > th ? 1 : sg < -th ? -1 : 0);
        const x = pos[t] * r[t]; dr.push(x); E.push(E[t - 1] * (1 + x));
      }
      const sh = (A, B) => { const d = dr.slice(A - 1, B); const mu = d.reduce((s2, v) => s2 + v, 0) / d.length, sd = Math.sqrt(d.reduce((s2, v) => s2 + (v - mu) ** 2, 0) / d.length) || 1e-9; return (mu - 0.0002) / sd * Math.sqrt(252); };
      S.push({ E, tr: sh(2, TR), te: sh(TR + 1, N) });
    }
    best = -1; tested = false;
  };
  gen();
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, N], dy: [500, 2000], box: { x: 60, y: 20, w: 556, h: 260 } });
  const draw = () => {
    svg.innerHTML = '';
    const lo = Math.min(600, ...S.flatMap(o => [o.E[TR], o.E[N - 1]])), hi = Math.max(...S.flatMap(o => [o.E[TR], o.E[N - 1]]), 1500);
    const mm = mapper({ dx: [0, N], dy: [Math.floor(lo / 100) * 100, Math.ceil(hi / 100) * 100], box: m.box });
    frame(svg, mm, { xlabel: T('Ngày giao dịch (4 năm, minh họa)', 'Trading day (4 years, illustrative)'), ylabel: T('Vốn', 'Equity'), ticksX: 10, ticksY: 4, tfmt: () => '', tfmtY: v => Math.round(v) });
    svg.append(s('rect', { x: mm.X(TR), y: 20, width: 616 - mm.X(TR), height: 260, fill: '#fff7ed', opacity: 0.7 }));
    svg.append(s('text', { x: mm.X(TR) + 6, y: 36, 'font-size': 11, fill: C.o, 'font-weight': 700 }, 'HOLDOUT'));
    S.forEach((o, k) => svg.append(s('path', { d: o.E.map((v, i) => `${i ? 'L' : 'M'}${mm.X(i).toFixed(1)},${mm.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: k === best ? C.r : '#9ca3af', 'stroke-width': k === best ? 2.4 : 0.5, opacity: k === best ? 1 : 0.25 })));
    svg.append(s('path', { d: P.map((v, i) => `${i ? 'L' : 'M'}${mm.X(i).toFixed(1)},${mm.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: C.a, 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
    const med = S.map(o => o.te).sort((a, b) => a - b)[NS / 2];
    let t = T('200 chiến lược ngẫu nhiên (không có tín hiệu thật).', '200 random strategies (no real signal).');
    if (best >= 0) {
      const b = S[best];
      const bhTr = (Math.pow(P[TR] / P[0], 252 / TR) - 1) * 100, bhTe = (Math.pow(P[N - 1] / P[TR], 252 / (N - TR)) - 1) * 100;
      t += `<br><b style="color:${C.r}">—</b> ${T('Chiến lược "vô địch"', '"Champion" strategy')}: Sharpe train = <b>${b.tr.toFixed(2)}</b> → ${tested ? `Sharpe test = <b style="color:${C.r}">${b.te.toFixed(2)}</b> · ${T('trung vị', 'median')} test = ${med.toFixed(2)} · ${T('mua-giữ', 'buy-hold')} test = ${bhTe.toFixed(1)}%/năm` : T('chưa kiểm tra trên test', 'not yet tested')}<br>${tested ? T(`Trên train trông lời ${((Math.pow(b.E[TR] / 1000, 252 / TR) - 1) * 100).toFixed(0)}%/năm (mua-giữ: ${bhTr.toFixed(0)}%); trên test: ${b.te < med ? 'thua cả chiến lược trung vị — chỉ là may mắn!' : 'lần này giữ được — nhưng đó là ngoại lệ.'}`, `On train it looked like ${bhTr.toFixed(0)}%/yr; on test: ${b.te < med ? 'worse than the median strategy — just luck!' : 'held up this time — but that is the exception.'}`) : ''}`;
    } else if (tested) t += `<br>${T('Lặp lại thử nghiệm: khoảng 5% chiến lược "vượt" ngẫu nhiên. Đó là p-hacking.', 'Repeat the experiment: about 5% of strategies "beat" chance. That is p-hacking.')}`;
    note.innerHTML = t + `<br><b style="color:${C.a}">- -</b> ${T('Mua và giữ (mốc cơ bản)', 'Buy & hold (baseline)')}`;
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('tìm "chiến lược vàng" trên quá khứ', 'finding a "golden strategy" in the past')),
    h('p', { class: 'sub' }, T('Không có tín hiệu thật nào. Bấm "Chọn tốt nhất trên train", rồi "Kiểm tra trên test". Làm nhiều lần để thấy sự ngẫu nhiên.', 'There is no real signal. Click "Pick best on train", then "Test on holdout". Repeat to see the randomness.')),
    svg,
    h('div', { class: 'row' },
      btn(T('Chọn tốt nhất trên train', 'Pick best on train'), () => { best = S.reduce((b, o, k) => o.tr > S[b].tr ? k : b, 0); tested = false; round++; draw(); }, 'p'),
      btn(T('Kiểm tra trên test', 'Test on holdout'), () => { if (best >= 0) { tested = true; draw(); } }),
      btn(L.newData, () => { gen(); draw(); })),
    note));
  draw();
}
