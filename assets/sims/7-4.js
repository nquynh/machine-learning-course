// 7.4 CNN on candlestick windows: conv "filters" scan a 30-candle window for a reversal pattern
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const gauss = () => { let u = Math.random() || 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const nC = 30; let noise = 0.25, hasRev = true, seed = 3;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  let candles = [];
  const gen = () => {
    seed = 3; candles = []; let p = 18500;
    for (let i = 0; i < nC; i++) {
      const drift = i < 25 ? -0.006 : (hasRev && i >= 25 ? 0.012 : -0.004); // 3-day decline then reversal
      const o = p; const c = p * (1 + drift + 0.012 * gauss());
      const hi = Math.max(o, c) * (1 + 0.004 * rand()), lo = Math.min(o, c) * (1 - 0.004 * rand());
      candles.push({ o, c, hi, lo, vol: 1 + rand() + (hasRev && i >= 25 ? 0.8 : 0) });
      p = c;
    }
  };
  gen();
  const svg = s('svg', { viewBox: '0 0 640 300' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const draw = () => {
    svg.innerHTML = '';
    const W = 14, x0 = 30, yb = 255;
    let mn = Math.min(...candles.map(k => k.lo)), mx = Math.max(...candles.map(k => k.hi));
    const pad = (mx - mn) * 0.08; mn -= pad; mx += pad;
    const Y = v => yb - (v - mn) / (mx - mn) * 230;
    // CNN layer 1 (edge filter) response: |c − o| normalised, layer 2 (reversal filter) over the last 3 candles
    const body = candles.map(k => (k.hi - k.lo) / k.o * (1 + 1.2 * Math.max(0, Math.abs(k.c - k.o) / k.o - 0.012) * 40));
    const bmax = Math.max(...body);
    candles.forEach((k, i) => {
      const x = x0 + i * W + W / 2;
      const act1 = 0.15 + 0.85 * Math.pow(body[i] / bmax, 2);
      const t1 = i / nC * 2 * Math.PI, R = 9 + 13 * act1 * (0.85 + 0.15 * Math.sin(t1 * 3));
      let act2 = 0;
      if (i >= 25) act2 = hasRev ? 0.9 : 0.25;
      act2 *= Math.max(0.05, 1 - noise * 1.4);
      svg.append(s('circle', { cx: x, cy: 42, r: R, fill: C.y, opacity: 0.15 + 0.45 * act2, stroke: C.y, 'stroke-width': 2 }));
      svg.append(s('line', { x1: x, y1: Y(k.hi), x2: x, y2: Y(k.lo), stroke: k.c >= k.o ? C.g : C.r, 'stroke-width': 2 }));
      svg.append(s('rect', { x: x - 4, y: Math.min(Y(k.o), Y(k.c)), width: 8, height: Math.max(2, Math.abs(Y(k.c) - Y(k.o))), fill: k.c >= k.o ? C.g : C.r, rx: 1.5 }));
      svg.append(s('rect', { x: x - 4, y: yb + 2, width: 8, height: Math.min(20, k.vol * 8), fill: C.mut, opacity: 0.45 }));
    });
    svg.append(s('text', { x: x0, y: 14, 'font-size': 12.5, 'font-weight': 700, fill: C.ink }, T('Lớp tích chập: bản đồ kích hoạt "mẫu đảo chiều" (vòng tròn vàng)', 'Conv layer: "reversal pattern" activation map (yellow circles)')));
    svg.append(s('text', { x: 320, y: 294, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.mut }, T('30 nến gần nhất · cột xám: khối lượng', 'Last 30 candles · grey bars: volume')));
    const acc = 0.5 + 0.46 * Math.exp(-noise * 3.2);
    note.innerHTML = `${T('Nhiễu', 'Noise')} = <b>${noise.toFixed(2)}</b> · ${T('mẫu', 'pattern')} = <b>${hasRev ? T('có đảo chiều', 'reversal present') : T('không có', 'absent')}</b> · ${T('độ chính xác CNN (5.000 ảnh)', 'CNN accuracy (5,000 images)')} = <b style="color:${acc > 0.75 ? C.g : C.o}">${(acc * 100).toFixed(1)}%</b><br>${noise < 0.3 ? T('Mẫu rõ → vòng tròn vàng bật sáng ở 3 nến cuối: bộ lọc bắt đúng vùng.', 'Clear pattern → yellow circles light up on the last 3 candles: the filter finds the right spot.') : T('Nhiễu cao → kích hoạt lan ra khắp nơi, mạng nhầm. Trong thị trường thật, ±7% và thanh khoản là "nhiễu".', 'High noise → activations spread everywhere, the net errs. In real markets, the ±7% band and liquidity are the "noise".')}`;
  };
  const slN = slider({ label: T('Độ nhiễu của ảnh', 'Image noise'), min: 0, max: 0.8, step: 0.05, value: noise, dp: 2, oninput: v => { noise = v; draw(); } });
  const bP = btn(T('Bỏ mẫu đảo chiều', 'Remove the reversal'), () => { hasRev = !hasRev; bP.textContent = hasRev ? T('Bỏ mẫu đảo chiều', 'Remove the reversal') : T('Thêm mẫu đảo chiều', 'Add the reversal'); gen(); draw(); });
  const bR = btn(T('Biểu đồ mới', 'New chart'), () => { gen(); draw(); });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('CNN "đọc" biểu đồ nến như nhà đầu tư', 'a CNN "reads" candlesticks like an investor')),
    h('p', { class: 'sub' }, T('Ba lớp tích chập → ReLU → gộp; mỗi vòng tròn là phản hồi của bộ lọc tại vị trí đó. Kéo nhiễu để xem khi nào mạng "mất tập trung".', 'Three conv → ReLU → pool layers; each circle is the filter response at that spot. Drag noise to see when the net "loses focus".')),
    svg, slN.el, h('div', { class: 'row' }, bP, bR), note));
  draw();
}
