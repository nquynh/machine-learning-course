// 1.5 Histogram of ATM withdrawals + outlier
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mapper, rnd, mean } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const bins = []; // bin index = amount/500k from 0..40
  const reset = () => { bins.fill(0); for (let i = 0; i < 200; i++) { const base = [4, 6, 10, 20, 5, 6][Math.floor(Math.random() * 6)]; bins[Math.max(1, Math.min(39, base + Math.round(rnd(-1, 1))))]++; } };
  bins.length = 40; reset();
  let extra = 0;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const stats = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    const data = [...bins]; if (extra) data[extra] = (data[extra] || 0) + 1;
    const maxX = extra ? 41 : 22, maxY = Math.max(...data) * 1.15;
    const m = mapper({ dx: [0, maxX], dy: [0, maxY], box: { x: 50, y: 20, w: 570, h: 310 } });
    for (let g = 0; g <= maxY; g += 10) { svg.append(s('line', { x1: 50, y1: m.Y(g), x2: 620, y2: m.Y(g), stroke: C.grid })); svg.append(s('text', { x: 42, y: m.Y(g) + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.mut }, g)); }
    const bw = (570 / maxX) * 0.9;
    data.forEach((c, i) => {
      if (!c) return;
      const x = m.X(i + 0.5);
      svg.append(s('rect', { x: x - bw / 2, y: m.Y(c), width: bw, height: m.Y(0) - m.Y(c), fill: i === extra ? C.r : C.c, rx: 2 }));
    });
    for (let i = 0; i <= maxX; i += 2) svg.append(s('text', { x: m.X(i), y: m.Y(0) + 18, 'text-anchor': 'middle', 'font-size': 11, fill: C.mut }, (i / 2) + 'tr'));
    svg.append(s('text', { x: 335, y: 372, 'text-anchor': 'middle', 'font-size': 12, fill: C.ink, 'font-weight': 600 }, T('Số tiền rút (triệu đồng)', 'Withdrawal amount (million VND)')));
    // stats
    const vals = []; data.forEach((c, i) => { for (let k = 0; k < c; k++) vals.push(i * 0.5); });
    const mu = mean(vals), srt = vals.sort((a, b) => a - b), med = srt[Math.floor(srt.length / 2)];
    stats.innerHTML = `n = ${vals.length} · ${T('Trung bình', 'Mean')} = <b>${mu.toFixed(2)} tr</b> · ${T('Trung vị', 'Median')} = <b>${med.toFixed(2)} tr</b> · ` +
      (mu > med + 0.05 ? `<b style="color:${C.r}">${T('lệch phải: trung bình > trung vị', 'right-skewed: mean > median')}</b>` : `<b style="color:${C.g}">${T('gần đối xứng', 'roughly symmetric')}</b>`);
  };
  const ob = btn(L.atmLarge, () => { if (!extra) { extra = 40; ob.textContent = L.outlierOn; } else { extra = 0; ob.textContent = L.atmLarge; } draw(); });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('hình dạng dữ liệu rút tiền ATM', 'the shape of ATM withdrawals')),
    h('p', { class: 'sub' }, T('200 lượt rút trong một ngày (minh họa). Các đỉnh là mệnh giá "đẹp" 2, 3, 5 triệu.', '200 withdrawals in one day (illustrative). Peaks are the "round" amounts 2, 3, 5 million.')),
    svg, stats,
    h('div', { class: 'sim-row' }, ob, btn(L.reset, () => { reset(); extra = 0; ob.textContent = L.atmLarge; draw(); }))));
  draw();
}
