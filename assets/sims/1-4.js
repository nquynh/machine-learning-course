// 1.4 Variance and standard deviation of yearly fund returns
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, rnd, mean, std } = K;
  const gs = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, Math.random()))) * Math.cos(2 * Math.PI * Math.random());
  const T = (vi, en) => lang === 'vi' ? vi : en;
  let r = [9, 11, 8, 12, 10, 9, 11, 10, 10, 10];
  let showGap = false;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const stats = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    const m = mapper({ dx: [-0.5, r.length - 0.5], dy: [-25, 45], box: { x: 56, y: 20, w: 560, h: 310 } });
    const mu = mean(r), sd = std(r), va = r.reduce((a, b) => a + (b - mu) ** 2, 0) / r.length;
    for (let g = -20; g <= 40; g += 10) {
      svg.append(s('line', { x1: 56, y1: m.Y(g), x2: 616, y2: m.Y(g), stroke: g === 0 ? '#cbd5e1' : C.grid }));
      svg.append(s('text', { x: 48, y: m.Y(g) + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.mut }, g + '%'));
    }
    svg.append(s('rect', { x: 56, y: m.Y(mu + sd), width: 560, height: m.Y(mu - sd) - m.Y(mu + sd), fill: '#2563eb', opacity: 0.06 }));
    svg.append(s('line', { x1: 56, y1: m.Y(mu + sd), x2: 616, y2: m.Y(mu + sd), stroke: C.a, 'stroke-dasharray': '4 4' }));
    svg.append(s('line', { x1: 56, y1: m.Y(mu - sd), x2: 616, y2: m.Y(mu - sd), stroke: C.a, 'stroke-dasharray': '4 4' }));
    svg.append(s('text', { x: 612, y: m.Y(mu + sd) - 4, 'text-anchor': 'end', 'font-size': 11, fill: C.a }, '+1 SD'));
    svg.append(s('text', { x: 612, y: m.Y(mu - sd) + 14, 'text-anchor': 'end', 'font-size': 11, fill: C.a }, '−1 SD'));
    svg.append(s('line', { x1: 56, y1: m.Y(mu), x2: 616, y2: m.Y(mu), stroke: C.r, 'stroke-width': 2 }));
    svg.append(s('text', { x: 60, y: m.Y(mu) - 5, 'font-size': 12, fill: C.r, 'font-weight': 700 }, L.mean + ' ' + mu.toFixed(1) + '%'));
    r.forEach((y, i) => {
      const x = m.X(i);
      if (showGap) {
        svg.append(s('line', { x1: x, y1: m.Y(mu), x2: x, y2: m.Y(y), stroke: y >= mu ? C.g : C.o, 'stroke-width': 3 }));
        const d = y - mu;
        svg.append(s('text', { x: x + 9, y: (m.Y(mu) + m.Y(y)) / 2 + 4, 'font-size': 11, fill: y >= mu ? C.g : C.o }, (d > 0 ? '+' : '') + d.toFixed(0)));
      }
      svg.append(s('rect', { x: x - 18, y: Math.min(m.Y(y), m.Y(0)), width: 36, height: Math.abs(m.Y(y) - m.Y(0)), fill: y >= 0 ? C.a : C.r, opacity: 0.75, rx: 3 }));
      svg.append(s('text', { x, y: m.Y(0) + 18, 'text-anchor': 'middle', 'font-size': 11, fill: C.mut }, 'Y' + (i + 1)));
    });
    stats.innerHTML = `${T('Trung bình', 'Mean')} = <b>${mu.toFixed(1)}%</b> · ${T('Phương sai', 'Variance')} = <b>${va.toFixed(1)} %²</b> · ${T('Độ lệch chuẩn', 'SD')} = √${va.toFixed(1)} = <b style="color:${C.a}">${sd.toFixed(1)}%</b>`;
  };
  const noise = slider({
    label: T('Mức nhiễu', 'Noise level'), min: 0, max: 12, step: 0.5, value: 2, dp: 1, fmt: v => v.toFixed(1),
    oninput: v => { r = Array.from({ length: 10 }, () => Math.max(-24, Math.min(44, Math.round((10 + gs() * v) * 10) / 10))); draw(); }
  });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('quỹ A hay quỹ B?', 'fund A or fund B?')),
    h('p', { class: 'sub' }, T('Lợi nhuận 10 năm của một quỹ. Cùng trung bình 10%, khác độ dao động.', 'Ten years of returns for a fund. Same 10% average, different swings.')),
    svg, stats,
    noise.el,
    h('div', { class: 'sim-row' },
      btn(L.showGaps, () => { showGap = !showGap; draw(); }),
      btn(L.newData, () => { r = Array.from({ length: 10 }, () => Math.round((10 + (rnd(-1, 1) + rnd(-1, 1)) * noise.get()) * 10) / 10); draw(); }))));
  draw();
}
