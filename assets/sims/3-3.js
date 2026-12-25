// 3.3 Confusion matrix and threshold trade-off
export default function mount(root, K) {
  const { h, s, slider, C, L, lang, mapper, frame, rnd } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const score = (mu, sd) => () => mu + sd * Math.sqrt(-2 * Math.log(Math.max(1e-9, Math.random()))) * Math.cos(2 * Math.PI * Math.random());
  const good = score(630, 55), bad = score(710, 50);
  const data = [...Array.from({ length: 950 }, () => ({ p: good(), y: 0 })), ...Array.from({ length: 50 }, () => ({ p: bad(), y: 1 }))];
  let th = 680;
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const m = mapper({ dx: [480, 920], dy: [0, 1], box: { x: 56, y: 20, w: 560, h: 250 } });
  const cm = h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;margin-top:10px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Điểm rủi ro (càng cao càng dễ vỡ nợ)', 'Risk score (higher = riskier)'), ticksX: 5, ticksY: 1, tfmt: v => Math.round(v) });
    data.filter(d => d.y === 0).forEach(d => svg.append(s('circle', { cx: m.X(d.p), cy: m.Y(0.78) + rnd(-12, 12), r: 3.5, fill: C.a, opacity: 0.45 })));
    data.filter(d => d.y === 1).forEach(d => svg.append(s('circle', { cx: m.X(d.p), cy: m.Y(0.2) + rnd(-10, 10), r: 4.5, fill: C.r, opacity: 0.7 })));
    svg.append(s('text', { x: 60, y: m.Y(0.78) - 18, 'font-size': 12, fill: C.a }, T('950 khách tốt', '950 good') + ' (' + T('nhãn 0', 'label 0') + ')'));
    svg.append(s('text', { x: 60, y: m.Y(0.2) - 14, 'font-size': 12, fill: C.r }, T('50 khách vỡ nợ', '50 defaulters') + ' (' + T('nhãn 1', 'label 1') + ')'));
    svg.append(s('line', { x1: m.X(th), y1: 20, x2: m.X(th), y2: 270, stroke: C.ink, 'stroke-width': 2.5 }));
    svg.append(s('text', { x: m.X(th) + 6, y: 34, 'font-size': 12, 'font-weight': 700 }, L.threshold + ' ' + th));
    const TP = data.filter(d => d.y === 1 && d.p >= th).length, FN = 50 - TP;
    const FP = data.filter(d => d.y === 0 && d.p >= th).length, TN = 950 - FP;
    const P = TP / Math.max(1, TP + FP), R = TP / 50, F1 = 2 * P * R / Math.max(1e-9, P + R);
    cm.innerHTML = '';
    [[L.TP, TP, '#f0fdf4'], [L.FN, FN, '#fef2f2'], [L.FP, FP, '#fff7ed'], [L.TN, TN, '#eff6ff']].forEach(([t, v, bg]) =>
      cm.append(h('div', { style: { background: bg, border: '1px solid #e3e7ef', borderRadius: '10px', padding: '8px 10px' } }, h('div', { class: 'sim-note', style: 'font-size:12px' }, t), h('div', { style: 'font-size:22px;font-weight:800' }, v))));
    note.innerHTML = `Precision = ${TP}/(${TP}+${FP}) = <b>${P.toFixed(2)}</b> · Recall = ${TP}/(${TP}+${FN}) = <b>${R.toFixed(2)}</b> · F1 = <b>${F1.toFixed(2)}</b> · ${L.accuracy} = <b>${((TP + TN) / 1000).toFixed(3)}</b>`;
  };
  const sl = slider({ label: L.threshold, min: 500, max: 850, step: 5, value: th, oninput: v => { th = v; draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('ai bị từ chối oan, ai lọt?', 'who is wrongly rejected, who slips through?')),
    h('p', { class: 'sub' }, T('1.000 khoản vay, chỉ 50 vỡ nợ. Đường dọc = ngưỡng từ chối. Kéo để thấy sự đánh đổi precision–recall.', '1,000 loans, only 50 defaults. The vertical line = rejection threshold. Drag to see the precision–recall trade-off.')),
    svg, sl.el, cm, note));
  draw();
}
