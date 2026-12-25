// 1.3 Mean as a fair share: draggable bars
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mean, mapper } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  let v = [10, 12, 15, 18, 25, 30, 30], outlier = false;
  const days = () => v.map((_, i) => T('T', 'D') + (i + 1));
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const stats = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const m = mapper({ dx: [-0.5, 9.5], dy: [0, 70], box: { x: 50, y: 20, w: 570, h: 300 } });
  let drag = -1;
  const draw = () => {
    svg.innerHTML = '';
    const mu = mean(v);
    const dmu = mu - 2; // median approx when sorted? compute real median
    const srt = [...v].sort((a, b) => a - b); const med = srt.length % 2 ? srt[(srt.length - 1) / 2] : (srt[srt.length / 2 - 1] + srt[srt.length / 2]) / 2;
    const bw = Math.min(60, 540 / v.length);
    for (let g = 0; g <= 60; g += 10) {
      svg.append(s('line', { x1: 50, y1: m.Y(g), x2: 620, y2: m.Y(g), stroke: C.grid }));
      svg.append(s('text', { x: 42, y: m.Y(g) + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.mut }, g));
    }
    v.forEach((val, i) => {
      const x = m.X(i);
      const g = s('g', { style: 'cursor:ns-resize' });
      g.append(s('rect', { x: x - bw / 2, y: m.Y(val), width: bw, height: m.Y(0) - m.Y(val), rx: 4, fill: drag === i ? C.o : C.a, opacity: 0.85 }));
      g.append(s('text', { x, y: m.Y(val) - 6, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: C.ink }, val));
      g.append(s('text', { x, y: m.Y(0) + 18, 'text-anchor': 'middle', 'font-size': 12, fill: C.mut }, days()[i]));
      g.addEventListener('pointerdown', e => { drag = i; svg.setPointerCapture(e.pointerId); draw(); });
      svg.append(g);
    });
    svg.append(s('line', { x1: 50, y1: m.Y(mu), x2: 620, y2: m.Y(mu), stroke: C.r, 'stroke-dasharray': '6 4', 'stroke-width': 2 }));
    svg.append(s('text', { x: 625, y: m.Y(mu) + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.r, 'font-weight': 700 }, L.mean + ' ' + mu.toFixed(1)));
    svg.append(s('line', { x1: 50, y1: m.Y(med), x2: 620, y2: m.Y(med), stroke: C.p, 'stroke-dasharray': '2 4' }));
    svg.append(s('text', { x: 625, y: m.Y(med) + 18, 'text-anchor': 'end', 'font-size': 12, fill: C.p, 'font-weight': 700 }, T('Trung vị', 'Median') + ' ' + med));
    const sum = v.reduce((a, b) => a + b, 0);
    const levelled = v.every(x => x === v[0]);
    stats.innerHTML = `${T('Tổng', 'Total')} = <b>${sum}</b> · n = ${v.length} · ${L.mean} = ${sum} ÷ ${v.length} = <b style="color:${C.r}">${mu.toFixed(1)}</b> · ${T('Trung vị', 'Median')} = <b style="color:${C.p}">${med}</b>` +
      (levelled ? ` &nbsp; <b style="color:${C.g}">${T('Đã san bằng: mỗi cột = trung bình!', 'Levelled: every bar = the mean!')}</b>` : '');
  };
  svg.addEventListener('pointermove', e => {
    if (drag < 0) return;
    const r = svg.getBoundingClientRect();
    const y = (e.clientY - r.top) / r.height * 380;
    v[drag] = Math.max(0, Math.round(m.Yi(y)));
    draw();
  });
  const end = () => { drag = -1; draw(); };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  const ob = btn(L.outlierOff, () => {
    outlier = !outlier;
    if (outlier) v.push(48); else v.pop();
    ob.textContent = outlier ? L.outlierOn : L.outlierOff; draw();
  });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('phần chia công bằng', 'the fair share')),
    h('p', { class: 'sub' }, T('Mỗi cột là lợi nhuận một ngày (triệu đồng). Kéo cột lên/xuống, rồi bấm "San bằng" để xem trung bình.', 'Each bar is one day\'s profit (million VND). Drag bars up/down, then click "Level" to see the mean.')),
    svg, stats,
    h('div', { class: 'sim-row' },
      btn(L.level, () => { const mu = mean(v); v = v.map(() => Math.round(mu)); draw(); }, 'go'),
      btn(L.reset, () => { v = [10, 12, 15, 18, 25, 30, 30]; outlier = false; ob.textContent = L.outlierOff; draw(); }),
      ob)));
  draw();
}
