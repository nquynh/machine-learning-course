// 5.3 SMA / EMA / AR(1) on USD/VND with Oct-2022 band shock
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const N = 900, SHOCK = 640; // ~ 20 Oct 2022
  let P = [], mode = 'sma', n = 20;
  const gen = () => {
    P = [23100];
    for (let t = 1; t < N; t++) {
      let d = 0.9;
      if (t >= SHOCK - 40 && t < SHOCK) d = 6; // pressure to the ceiling
      if (t === SHOCK) d = 380; // band widened, jump
      if (t > SHOCK + 20) d = -0.4;
      P.push(P[t - 1] + d + 22 * g());
    }
  };
  gen();
  const sma = k => P.map((_, i) => i < k - 1 ? null : P.slice(i - k + 1, i + 1).reduce((a, b) => a + b, 0) / k);
  const ema = k => { const a = 2 / (k + 1); const out = [P[0]]; for (let i = 1; i < N; i++) out.push(a * P[i] + (1 - a) * out[i - 1]); return out; };
  const ar = () => {
    const tr = P.slice(0, 630); const mu = tr.reduce((a, b) => a + b, 0) / tr.length;
    let sxy = 0, sxx = 0; for (let i = 1; i < tr.length; i++) { sxy += (tr[i] - mu) * (tr[i - 1] - mu); sxx += (tr[i - 1] - mu) ** 2; }
    const phi = sxy / sxx, c = mu * (1 - phi);
    const F = [null]; for (let i = 1; i < N; i++) F.push(c + phi * P[i - 1]);
    let e = 0, en = 0, cnt = 0; for (let i = 630; i < N; i++) { e += Math.abs(P[i] - F[i]); en += Math.abs(P[i] - P[i - 1]); cnt++; }
    return { F, phi, c, mae: e / cnt, maeN: en / cnt };
  };
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, N], dy: [22950, 25000], box: { x: 60, y: 20, w: 556, h: 260 } });
  const line = (A, col, w, dash) => svg.append(s('path', { d: A.map((v, i) => v == null ? '' : `${i && A[i - 1] != null ? 'L' : 'M'}${m.X(i).toFixed(1)},${m.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: col, 'stroke-width': w, 'stroke-dasharray': dash }));
  const draw = () => {
    svg.innerHTML = '';
    const lo = Math.min(...P), hi = Math.max(...P), pad = (hi - lo) * 0.08;
    const m = mapper({ dx: [0, N], dy: [Math.round((lo - pad) / 50) * 50, Math.round((hi + pad) / 50) * 50], box: { x: 60, y: 20, w: 556, h: 260 } });
    frame(svg, m, { xlabel: T('Ngày giao dịch (tháng 3/2020 → 10/2023, minh họa)', 'Trading day (Mar 2020 → Oct 2023, illustrative)'), ylabel: 'USD/VND', ticksX: 10, ticksY: 4, tfmt: () => '', tfmtY: v => v.toFixed(0) });
    svg.append(s('line', { x1: m.X(SHOCK), y1: 20, x2: m.X(SHOCK), y2: 280, stroke: C.p, 'stroke-dasharray': '5 4' }));
    svg.append(s('text', { x: m.X(SHOCK) + 6, y: 34, 'font-size': 11, fill: C.p, 'font-weight': 700 }, T('10/2022: nới biên độ ±5%', 'Oct 2022: band ±5%')));
    line(P, '#9ca3af', 1.2);
    let info = '';
    if (mode === 'sma' || mode === 'ema') {
      const A = mode === 'sma' ? sma(n) : ema(n), B = sma(Math.min(120, n * 3));
      line(B, C.a, 2); line(A, C.o, 2.4);
      A.forEach((v, i) => { if (i > 0 && v != null && B[i] != null && B[i - 1] != null && A[i - 1] < B[i - 1] && v > B[i]) svg.append(s('circle', { cx: m.X(i), cy: m.Y(v), r: 5, fill: C.g })); });
      const e = A.filter(v => v != null).map((v, i) => Math.abs(P[i + n - 1] - v)).reduce((a, b) => a + b, 0) / (N - n + 1);
      info = `${mode === 'sma' ? 'SMA' : 'EMA'}(${n}) · ${T('lệch trung bình so với giá', 'mean gap to price')} = <b>${e.toFixed(0)} đ</b> · <b style="color:${C.g}">●</b> ${T('điểm cắt lên (golden cross)', 'cross-up (golden cross)')}`;
    } else {
      const r = ar();
      line(r.F, C.g, 2.4, '7 4');
      info = `AR(1): φ = <b>${r.phi.toFixed(3)}</b> · MAE ${T('AR', 'AR')} = <b>${r.mae.toFixed(0)}</b> đ vs naive = <b>${r.maeN.toFixed(0)}</b> đ (${T('test 270 ngày cuối', 'last 270 days test')})`;
    }
    note.innerHTML = info + `<br><span style="font-size:13px;color:#6b7280">${T('Dữ liệu mô phỏng minh họa, không phải tỷ giá thật.', 'Simulated data, not real rates.')}</span>`;
  };
  const sl = slider({ label: T('Cửa sổ (ngày)', 'Window (days)'), min: 3, max: 120, step: 1, value: n, oninput: v => { n = v; draw(); } });
  const bA = btn('SMA', () => set('sma')), bB = btn('EMA', () => set('ema')), bC = btn('AR(1)', () => set('ar'));
  const set = v => { mode = v; sl.el.style.display = v === 'ar' ? 'none' : ''; bA.className = 'b ' + (v === 'sma' ? 'p' : ''); bB.className = 'b ' + (v === 'ema' ? 'p' : ''); bC.className = 'b ' + (v === 'ar' ? 'p' : ''); draw(); };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('làm mượt tỷ giá USD/VND', 'smoothing the USD/VND rate')),
    h('p', { class: 'sub' }, T('Chuỗi tỷ giá mô phỏng 900 ngày có cú sốc tháng 10/2022. Chọn SMA/EMA và kéo cửa sổ; hoặc xem AR(1) dự báo một bước.', 'Simulated 900-day rate with an Oct-2022 shock. Pick SMA/EMA and drag the window; or see AR(1) one-step forecasts.')),
    svg, h('div', { class: 'row' }, bA, bB, bC), sl.el, note));
  set('sma');
}
