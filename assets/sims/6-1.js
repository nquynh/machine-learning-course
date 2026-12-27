// 6.1 Confounding: self-selection into card, raw gap vs within-income comparison
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 2000, TE = 2.0; // true effect of the card: +2.0 million VND/month
  let sel = 1, mode = 'raw', X = [], W = [], Y = [];
  const gen = () => {
    X = []; W = []; Y = [];
    for (let i = 0; i < N; i++) {
      const inc = 12 + 6 * g(); // million VND/month
      const logit = -0.6 + sel * (inc - 12) * 0.55;
      const w = Math.random() < 1 / (1 + Math.exp(-logit)) ? 1 : 0;
      const spend = 1.0 * inc + 2 * w + 1.5 * g();
      X.push(inc); W.push(w); Y.push(spend);
    }
  };
  gen();
  const bands = [[-99, 8], [8, 12], [12, 16], [16, 99]];
  const bandName = b => b[0] < 0 ? `< 8` : b[1] > 50 ? `≥ 16` : `${b[0]}–${b[1]}`;
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, 5.2], dy: [0, 10], box: { x: 60, y: 20, w: 556, h: 260 } });
  const draw = () => {
    svg.innerHTML = '';
    const mean = (I, key) => { const v = I.map(i => key === 'x' ? X[i] : Y[i]); return v.reduce((a, b) => a + b, 0) / (v.length || 1); };
    const T1 = W.map((_, i) => i).filter(i => W[i] === 1), T0 = W.map((_, i) => i).filter(i => W[i] === 0);
    const cats = [];
    if (mode === 'raw') {
      cats.push({ l: T('Có thẻ', 'Card'), v: mean(T1, 'y'), c: C.o }, { l: T('Không thẻ', 'No card'), v: mean(T0, 'y'), c: C.a });
    } else {
      bands.forEach(b => {
        const I1 = T1.filter(i => X[i] >= b[0] && X[i] < b[1]), I0 = T0.filter(i => X[i] >= b[0] && X[i] < b[1]);
        if (I1.length > 5 && I0.length > 5) cats.push({ l: bandName(b), v1: mean(I1, 'y'), v0: mean(I0, 'y'), c: C.o });
      });
    }
    frame(svg, m, { xlabel: mode === 'raw' ? T('Nhóm', 'Group') : T('Nhóm theo thu nhập (triệu đ/tháng)', 'Income band (m VND/month)'), ylabel: T('Chi tiêu (triệu đ/tháng)', 'Spending (m VND/month)'), ticksX: 0, ticksY: 5, tfmt: () => '', tfmtY: v => v.toFixed(1) });
    let raw = mean(T1, 'y') - mean(T0, 'y'), wd = [];
    if (mode === 'raw') {
      const bw = 90;
      cats.forEach((c, k) => {
        const x = m.X(k + 1);
        svg.append(s('rect', { x: x - bw / 2, y: m.Y(c.v), width: bw, height: m.Y(0) - m.Y(c.v), fill: c.c, opacity: 0.8, rx: 6 }));
        svg.append(s('text', { x, y: m.Y(c.v) - 8, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: C.ink }, c.v.toFixed(1)));
        svg.append(s('text', { x, y: 300, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600 }, c.l));
      });
    } else {
      cats.forEach((c, k) => {
        wd.push(c.v1 - c.v0);
        const bw = 45;
        const x = m.X(k + 1);
        [[c.v0, C.a, -0.28], [c.v1, C.o, 0.28]].forEach(([v, col, dx]) => svg.append(s('rect', { x: x + dx * 556 / 5.2 - bw / 2, y: m.Y(v), width: bw, height: m.Y(0) - m.Y(v), fill: col, opacity: 0.85, rx: 5 })));
        svg.append(s('text', { x, y: Math.min(m.Y(c.v0), m.Y(c.v1)) - 8, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: C.g }, '+' + wd[wd.length - 1].toFixed(1)));
        svg.append(s('text', { x, y: 300, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600 }, c.l + ' ' + T('tr', 'm')));
      });
      raw = wd.reduce((a, b) => a + b, 0) / (wd.length || 1);
    }
    note.innerHTML = `${T('Tự chọn', 'Self-selection')} = <b>${sel.toFixed(1)}</b> · ${mode === 'raw' ? T('Chênh lệch thô', 'Raw gap') : T('Chênh lệch trung bình trong nhóm', 'Average within-band gap')} = <b style="color:${Math.abs(raw - TE) > 0.8 ? C.r : C.g}">+${raw.toFixed(1)} ${T('triệu/tháng', 'm/month')}</b> · ${T('Hiệu ứng thật', 'True effect')} = <b>+${TE.toFixed(1)}</b><br>${mode === 'raw' ? T('Nhìn "phát thẻ giúp chi tiêu tăng gấp đôi" — đó là tương quan, chủ yếu do thu nhập.', '"Cards double spending" — that is correlation, mostly driven by income.') : T('Trong cùng mức thu nhập, người có và không thẻ chi tiêu gần nhau: hiệu ứng ≈ 2 triệu.', 'At the same income, cardholders and non-cardholders spend similarly: effect ≈ 2m.')}<br><b style="color:${C.a}">■</b> ${T('Không thẻ', 'No card')} <b style="color:${C.o}">■</b> ${T('Có thẻ', 'Card')}`;
  };
  const sl = slider({ label: T('Mức tự chọn (0 = ngẫu nhiên, 1 = chỉ người giàu)', 'Self-selection (0 = random, 1 = rich only)'), min: 0, max: 1, step: 0.1, value: sel, dp: 1, oninput: v => { sel = v; gen(); draw(); } });
  const bR = btn(T('So sánh thô', 'Raw comparison'), () => { mode = 'raw'; bR.className = 'b p'; bC.className = 'b'; draw(); });
  const bC = btn(T('So sánh trong nhóm thu nhập', 'Compare within income bands'), () => { mode = 'within'; bC.className = 'b p'; bR.className = 'b'; draw(); });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('thẻ tín dụng có làm khách chi nhiều hơn?', 'does a credit card make customers spend more?')),
    h('p', { class: 'sub' }, T('2.000 khách mô phỏng. Ngân hàng giao thẻ ngẫu nhiên hay chỉ cho người thu nhập cao? Kéo tự chọn và đổi cách so sánh.', '2,000 simulated customers. Does the bank issue cards at random or only to high earners? Drag self-selection and switch the comparison.')),
    svg, sl.el, h('div', { class: 'row' }, bR, bC), note));
  mode = 'raw'; bR.className = 'b p';
  draw();
}
