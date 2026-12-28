// 7.5 Sentiment index (share of positive posts) vs next-day VN-Index return; forward vs reverse causality
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const D = 120; let pos = 0.55, beta = 0.8, rev = false, seed = 5;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const gauss = () => { let u = rand() || 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand()); };
  const pearson = (x, y) => { const n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n; let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sxy / Math.sqrt(sx * sy + 1e-12); };
  const sim = () => {
    seed = 5; const R = [0], S = [], E = [];
    for (let t = 0; t <= D; t++) E.push(gauss());
    for (let t = 0; t < D; t++) {
      // leading: sentiment drives tomorrow; following: today's sentiment reacts to today's move
      const ss = rev ? 0.55 * (R[t] / 0.006) + 0.4 * E[t] : (pos - 0.5) * 2 * 0.6 + 0.5 * E[t];
      S[t] = Math.max(-1, Math.min(1, ss));
      R.push(Math.max(-0.03, Math.min(0.03, (rev ? 0 : beta * S[t] * 0.01) + 0.006 * E[t + 1])));
    }
    return { S, R: R.slice(0, D) };
  };
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const svg2 = s('svg', { viewBox: '0 0 640 260' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    const { S, R } = sim();
    const m = mapper({ dx: [0, D], dy: [-0.03, 0.03], box: { x: 60, y: 20, w: 556, h: 220 } });
    frame(svg, m, { xlabel: T('Ngày', 'Day'), ylabel: T('Lợi suất VN-Index', 'VN-Index return'), ticksX: 6, ticksY: 4, tfmt: v => Math.round(v), tfmtY: v => (v * 100).toFixed(0) + '%' });
    S.forEach((v, t) => {
      const x = m.X(t + 0.5), w = 556 / D * 0.7, c = v >= 0 ? C.g : C.r;
      svg.append(s('rect', { x: x - w / 2, y: Math.min(m.Y(0), m.Y(Math.max(-0.03, Math.min(0.03, R[t])))), width: w, height: Math.abs(m.Y(R[t]) - m.Y(0)), fill: c, opacity: 0.25 + 0.6 * Math.abs(v) }));
    });
    svg.append(s('text', { x: 330, y: 14, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.ink }, T('Cột: lợi suất ngày · màu/độ đậm: cảm xúc ngày hôm trước', 'Bars: daily return · colour/intensity: previous-day sentiment')));
    // scatter SSI_t vs R_{t+1}
    const xs = S.slice(0, D - 1), ys = R.slice(1);
    const m2 = mapper({ dx: [-1, 1], dy: [-0.025, 0.025], box: { x: 60, y: 20, w: 556, h: 190 } });
    frame(svg2, m2, { xlabel: T('SSI ngày t (tích cực − tiêu cực)/tổng', 'SSI on day t (positive − negative)/total'), ylabel: T('Lợi suất t+1', 'Return t+1'), ticksX: 4, ticksY: 4, tfmt: v => v.toFixed(1), tfmtY: v => (v * 100).toFixed(1) + '%' });
    xs.forEach((x, i) => svg2.append(s('circle', { cx: m2.X(x), cy: m2.Y(ys[i]), r: 3.5, fill: C.p, opacity: 0.55 })));
    const r1 = pearson(xs, ys), r2 = pearson(S, R);
    note.innerHTML = `${T('Tỷ lệ tin tích cực', 'Share of positive posts')} = <b>${(pos * 100).toFixed(0)}%</b> · ${T('tác động', 'effect')} β = <b>${beta.toFixed(1)}</b> · corr(SSIₜ, rₜ₊₁) = <b style="color:${Math.abs(r1) > 0.3 ? C.g : C.o}">${r1.toFixed(2)}</b> · corr(SSIₜ, rₜ) = <b>${r2.toFixed(2)}</b><br>${rev ? T('Cảm xúc "đi sau" giá: nhà đầu tư post khi giá đã biến động → tương quan cao với lợi suất CÙNG ngày, không dự báo được ngày mai.', 'Sentiment "follows" price: investors post after moves → high correlation with the SAME day, useless for tomorrow.') : T('Cảm xúc báo trước lợi suất: cơ chế lý thuyết của tín hiệu NLP — phải kiểm tra lại bằng walk-forward và chi phí giao dịch.', 'Sentiment leads returns: the theoretical mechanism of NLP signals — verify again with walk-forward and trading costs.')}`;
  };
  const slP = slider({ label: T('Tỷ lệ tin tích cực', 'Share of positive posts'), min: 0.2, max: 0.9, step: 0.05, value: pos, dp: 2, oninput: v => { pos = v; draw(); } });
  const slB = slider({ label: T('Tác động của cảm xúc lên lợi suất β', 'Sentiment effect on returns β'), min: -1.5, max: 1.5, step: 0.1, value: beta, dp: 1, oninput: v => { beta = v; draw(); } });
  const bR = btn(T('Cảm xúc đi trước giá', 'Sentiment leads price'), () => { rev = false; bR.className = 'b p'; bV.className = 'b'; draw(); });
  const bV = btn(T('Cảm xúc đi sau giá', 'Sentiment follows price'), () => { rev = true; bV.className = 'b p'; bR.className = 'b'; draw(); });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('cảm xúc mạng xã hội có dự báo được VN-Index?', 'can social sentiment forecast the VN-Index?')),
    h('p', { class: 'sub' }, T('120 ngày mô phỏng. SSI = (bài tích cực − tiêu cực)/tổng. Đổi cơ chế để thấy sự khác biệt giữa "báo trước" và "đi theo" giá.', '120 simulated days. SSI = (positive − negative posts)/total. Switch the mechanism to see "leading" vs "following" price.')),
    svg, svg2, slP.el, slB.el, h('div', { class: 'row' }, bR, bV), note));
  bR.className = 'b p';
  draw();
}
