// 6.2 A/B test on digital bank app: sampling, p-value, power
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const PB = 0.12, PA = 0.132;
  let nA = 0, cA = 0, nB = 0, cB = 0, perDay = 5000, hist = [];
  const pval = () => {
    if (!nA || !nB) return 1;
    const pa = cA / nA, pb = cB / nB, p = (cA + cB) / (nA + nB);
    const z = (pa - pb) / Math.sqrt(p * (1 - p) * (1 / nA + 1 / nB) || 1e-12);
    const Phi = x => 0.5 * (1 + Math.tanh(1.128379 * x * 0.7978846 * 0.626657)) ; // approx normal CDF
    // better erf approx
    const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
    const cdf = 0.5 * (1 + erf(z / Math.SQRT2));
    return 2 * (1 - cdf);
  };
  const runDay = () => {
    let da = 0, db = 0;
    for (let i = 0; i < perDay / 2; i++) { if (Math.random() < PA) da++; if (Math.random() < PB) db++; }
    cA += da; nA += perDay / 2; cB += db; nB += perDay / 2;
    hist.push({ n: nA, p: pval() });
  };
  const reset = () => { nA = cA = nB = cB = 0; hist = []; };
  const svg = s('svg', { viewBox: '0 0 640 300' }), svg2 = s('svg', { viewBox: '0 0 640 160' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, 5.2], dy: [0, 0.2], box: { x: 60, y: 20, w: 556, h: 230 } });
  const m2 = mapper({ dx: [0, 40], dy: [0, 1], box: { x: 60, y: 15, w: 556, h: 110 } });
  const draw = () => {
    svg.innerHTML = ''; svg2.innerHTML = '';
    frame(svg, m, { ylabel: T('Tỷ lệ mở tài khoản', 'Account-opening rate'), ticksX: 0, ticksY: 5, tfmt: () => '', tfmtY: v => (v * 100).toFixed(0) + '%' });
    const NMAX = Math.max(nA, perDay / 2 * 2);
    [['A', cA, nA, C.o, T('A: nút cam "Chỉ 5 phút"', 'A: orange "Just 5 minutes"')], ['B', cB, nB, C.a, T('B: nút xanh thường', 'B: usual blue')]].forEach(([k, c, n, col, lab], j) => {
      const p = n ? c / n : 0, x = m.X(j + 1.5), bw = 120;
      svg.append(s('rect', { x: x - bw / 2, y: m.Y(p), width: bw, height: m.Y(0) - m.Y(p), fill: col, opacity: 0.85, rx: 6 }));
      svg.append(s('text', { x, y: m.Y(p) - 8, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: C.ink }, n ? (p * 100).toFixed(1) + '%' : '–'));
      svg.append(s('text', { x, y: 275, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600 }, lab));
      svg.append(s('text', { x, y: 294, 'text-anchor': 'middle', 'font-size': 12, fill: C.mut }, n.toLocaleString('en') + ' ' + T('người', 'visitors')));
    });
    frame(svg2, m2, { xlabel: T('Ngày thử nghiệm', 'Trial day'), ticksX: 8, ticksY: 2, tfmt: v => Math.round(v), tfmtY: v => v.toFixed(1) });
    svg2.append(s('line', { x1: 60, y1: m2.Y(0.05), x2: 616, y2: m2.Y(0.05), stroke: C.r, 'stroke-dasharray': '5 4' }));
    svg2.append(s('text', { x: 612, y: m2.Y(0.05) - 4, 'text-anchor': 'end', 'font-size': 11, fill: C.r }, 'p = 0.05'));
    svg2.append(s('text', { x: 66, y: 26, 'font-size': 12, 'font-weight': 700, fill: C.ink }, 'p-value'));
    if (hist.length > 1) svg2.append(s('path', { d: hist.map((d, i) => `${i ? 'L' : 'M'}${m2.X(i + 1).toFixed(1)},${m2.Y(d.p).toFixed(1)}`).join(''), fill: 'none', stroke: C.p, 'stroke-width': 2.2 }));
    const p = pval();
    const need = Math.ceil(16 * 0.12 * 0.88 / 0.01 ** 2 / 2 / (perDay / 2));
    note.innerHTML = `${T('Ngày', 'Day')} <b>${hist.length}</b> · ${T('mỗi nhóm', 'per arm')} <b>${nA.toLocaleString('en')}</b> · p-value = <b style="color:${p < 0.05 ? C.g : C.r}">${p < 0.001 ? '< 0.001' : p.toFixed(3)}</b><br>${!hist.length ? T('Bấm "Thêm ngày thử nghiệm" để bắt đầu.', 'Click "Add trial day" to start.') : p < 0.05 ? T('Đủ bằng chứng: nút cam làm tăng tỷ lệ mở tài khoản.', 'Enough evidence: the orange button lifts account-opening.') : T(`Chưa đủ dữ liệu (cần ≈ ${Math.max(0, need - hist.length)} ngày nữa để phát hiện +1 điểm % với lực 80%).`, `Not enough data (≈ ${Math.max(0, need - hist.length)} more days for 80% power to detect +1 pp).`)}`;
  };
  const sl = slider({ label: T('Người dùng mới mỗi ngày', 'New visitors per day'), min: 1000, max: 20000, step: 1000, value: perDay, oninput: v => { perDay = v; } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('A/B test trên app ngân hàng số', 'an A/B test on the banking app')),
    h('p', { class: 'sub' }, T('Khách mới được chia ngẫu nhiên A/B. Nhóm A thật sự tốt hơn (13,2% so với 12,0%). Kéo cỡ mẫu mỗi ngày và bấm thêm ngày: p-value co dần.', 'New visitors are split randomly. Group A truly is better (13.2% vs 12.0%). Set daily volume and add days: the p-value shrinks.')),
    svg, h('div', { class: 'sim-note' }, T('Lịch sử p-value theo ngày', 'p-value over days')), svg2, sl.el,
    h('div', { class: 'row' }, btn(T('Thêm ngày thử nghiệm', 'Add trial day'), () => { runDay(); draw(); }, 'p'), btn(T('Thêm 5 ngày', 'Add 5 days'), () => { for (let k = 0; k < 5; k++) runDay(); draw(); }), btn(L.reset, () => { reset(); draw(); })),
    note));
  draw();
}
