// 2.4 Gradient descent on a loss curve
export default function mount(root, K) {
  const { h, s, slider, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
	const f = x => 0.08 * (x - 3) ** 4 - 0.4 * (x - 3) ** 2 + 0.15 * (x - 3) + 2.2;
  const df = x => 4 * 0.08 * (x - 3) ** 3 - 0.8 * (x - 3) + 0.15;
  const X = [-2.5, 8.5], Y = [0, 7];
  let x = 6, lr = 0.08, path = [x], timer = null, gone = false;
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: X, dy: Y, box: { x: 56, y: 20, w: 560, h: 300 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Độ dốc của đường hồi quy b', 'Regression line slope b'), ylabel: L.loss, ticksX: 6, ticksY: 4, tfmt: v => (+v).toFixed(1) });
    let d = '';
    for (let i = 0; i <= 200; i++) { const xx = X[0] + (X[1] - X[0]) * i / 200; d += (i ? 'L' : 'M') + m.X(xx).toFixed(1) + ' ' + m.Y(f(xx)).toFixed(1); }
    svg.append(s('path', { d, stroke: C.ink, fill: 'none', 'stroke-width': 2.5 }));
    for (let i = 1; i < path.length; i++) svg.append(s('line', { x1: m.X(path[i - 1]), y1: m.Y(f(path[i - 1])), x2: m.X(path[i]), y2: m.Y(f(path[i])), stroke: C.o, 'stroke-width': 2, opacity: 0.7 }));
    path.slice(0, -1).forEach((p, i) => svg.append(s('circle', { cx: m.X(p), cy: m.Y(f(p)), r: 3.5, fill: C.mut })));
    if (!gone) svg.append(s('circle', { cx: m.X(x), cy: m.Y(f(x)), r: 9, fill: C.r }));
    const g = df(x);
    svg.append(s('text', { x: m.X(x) + 14, y: m.Y(f(x)) - 10, 'font-size': 12, fill: C.r, 'font-weight': 700 }, `b = ${x.toFixed(2)} · gradient = ${g.toFixed(2)}`));
    note.innerHTML = `${L.loss} = <b style="color:${C.r}">${gone ? '∞' : f(x).toFixed(3)}</b> · ${L.lr} = ${lr.toFixed(3)} · ${T('Số bước', 'Steps')}: <b>${path.length - 1}</b>` + (gone ? ` · <b style="color:${C.r}">${T('Loss tăng vọt: văng khỏi thung lũng!', 'Loss exploded: flew off the valley!')}</b>` : '');
  };
  const step = () => {
    if (gone) return;
    const g = df(x);
    const nx = x - lr * g;
    if (!isFinite(f(nx)) || f(nx) > 50 || nx < X[0] - 2 || nx > X[1] + 2) { gone = true; draw(); stop(); return; }
    x = nx; path.push(x); draw();
  };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; rb.textContent = L.run; } };
  const sl = slider({ label: L.lr, min: 0.01, max: 0.4, step: 0.01, value: lr, dp: 2, fmt: v => v.toFixed(2), oninput: v => { lr = v; draw(); } });
  const rb = btn(L.run, () => { if (timer) stop(); else { timer = setInterval(step, 450); rb.textContent = L.stop; } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('đi xuống dốc', 'walk downhill')),
    h('p', { class: 'sub' }, T('Điểm đỏ đang đứng trên "thung lũng loss". Mỗi bước nhảy về hướng ngược dốc lên, độ dài = tốc độ × gradient.', 'The red ball stands on the "loss valley". Each step jumps downhill; length = learning rate × gradient.')),
    svg, note, sl.el,
    h('div', { class: 'sim-row' }, btn(L.step1, step, 'go'), rb,
      btn(L.reset, () => { stop(); x = 6; path = [x]; gone = false; draw(); }))));
  draw();
}
