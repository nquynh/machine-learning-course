// 7.2 Learning-rate / dropout / early-stopping trainer (churn MLP, stylised loss curves)
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const Emax = 80;
  let lr = 0.001, drop = 0.3, es = true, seed = 7;
  const r = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; };
  // stylised losses: convergence rate ~ lr, instability when lr too big, overfit gap shrinks with dropout
  const curves = () => {
    const Tr = [], Va = [];
    const ratio = lr / 0.001;
    const rate = Math.min(0.25, 0.02 * Math.sqrt(ratio));          // per-epoch convergence
    const unstable = lr > 0.04 ? (lr - 0.04) * 6 : 0;
    seed = 7;
    for (let e = 1; e <= Emax; e++) {
      const base = 0.10 + 0.58 * Math.exp(-rate * e);
      const osc = unstable ? unstable * Math.abs(Math.sin(e * 1.7)) * Math.min(1, e / 6) : 0;
      const tr = Math.min(1.2, base + osc + r() * 0.012);
      const gap = 0.46 * Math.max(0, 1 - 2.2 * drop) * Math.pow(e / Emax, 1.6);
      Va.push(Math.min(1.2, tr + gap + r() * 0.025));
      Tr.push(tr);
    }
    return { Tr, Va };
  };
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const m = mapper({ dx: [0, Emax], dy: [0, 0.8], box: { x: 60, y: 20, w: 556, h: 270 } });
  const draw = () => {
    svg.innerHTML = '';
    const { Tr, Va } = curves();
    frame(svg, m, { xlabel: T('Epoch', 'Epoch'), ylabel: T('Loss', 'Loss'), ticksX: 8, ticksY: 4, tfmt: v => Math.round(v), tfmtY: v => v.toFixed(2) });
    let bi = 0; Va.forEach((v, i) => { if (v < Va[bi]) bi = i; });
    const path = (a, col) => svg.append(s('polyline', { points: a.map((v, i) => `${m.X(i + 1)},${m.Y(Math.min(0.8, v))}`).join(' '), fill: 'none', stroke: col, 'stroke-width': 2.4 }));
    path(Tr, C.a); path(Va, C.o);
    if (es) {
      svg.append(s('line', { x1: m.X(bi + 1), y1: 20, x2: m.X(bi + 1), y2: 290, stroke: C.g, 'stroke-dasharray': '6 4', 'stroke-width': 2 }));
      svg.append(s('text', { x: Math.min(m.X(bi + 1) + 6, 560), y: 36, 'font-size': 13, 'font-weight': 700, fill: C.g }, `${T('Dừng — lưu epoch', 'Stop — save epoch')} ${bi + 1}`));
    }
    const finalGap = Va[Emax - 1] - Tr[Emax - 1];
    let msg;
    if (lr >= 0.3) msg = T('Loss phân kỳ/NaN: tốc độ học quá lớn — mỗi bước "vọt" qua điểm tối ưu.', 'Loss diverges/NaN: the learning rate is too large — each step jumps past the optimum.');
    else if (lr <= 0.0003) msg = T('Loss giảm quá chậm: 80 epoch vẫn chưa hội tụ.', 'Loss falls too slowly: still far from convergence after 80 epochs.');
    else if (finalGap > 0.12) msg = T(`Overfit: loss validation cao hơn train ${finalGap.toFixed(3)} — tăng dropout hoặc bật early stopping.`, `Overfit: validation loss ${finalGap.toFixed(3)} above train — raise dropout or use early stopping.`);
    else msg = T('Cân bằng tốt: hai đường loss bám sát nhau.', 'Good balance: the two loss curves stay close.');
    note.innerHTML = `lr = <b>${lr.toFixed(4)}</b> · dropout = <b>${drop.toFixed(2)}</b> · ${T('Loss cuối', 'Final loss')}: train <b style="color:${C.a}">${Tr[Emax - 1].toFixed(3)}</b> · val <b style="color:${C.o}">${Va[Emax - 1].toFixed(3)}</b>${es ? ` · ${T('epoch tốt nhất', 'best epoch')} = <b style="color:${C.g}">${bi + 1}</b>` : ''}<br>${msg}`;
  };
  const slLr = slider({ label: T('Tốc độ học (thang log)', 'Learning rate (log scale)'), min: -4, max: 0.7, step: 0.1, value: 0, dp: 2, oninput: v => { lr = Math.pow(10, v); draw(); } });
  const slD = slider({ label: 'Dropout', min: 0, max: 0.8, step: 0.05, value: drop, dp: 2, oninput: v => { drop = v; draw(); } });
  const bE = btn(T('Bật early stopping', 'Enable early stopping'), () => { es = !es; bE.textContent = es ? T('Tắt early stopping', 'Disable early stopping') : T('Bật early stopping', 'Enable early stopping'); draw(); });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('tìm learning rate và dropout cho mô hình rời bỏ', 'find the learning rate and dropout for a churn model')),
    h('p', { class: 'sub' }, T('Mô phỏng MLP dự báo rời bỏ (ngân hàng số, 120.000 khách). Kéo lr và dropout để xem loss train (xanh) và validation (cam).', 'Simulated MLP for churn (digital bank, 120,000 customers). Drag lr and dropout to watch train (blue) and validation (orange) loss.')),
    slLr.el, slD.el, svg, h('div', { class: 'row' }, bE), note));
  bE.textContent = es ? T('Tắt early stopping', 'Disable early stopping') : T('Bật early stopping', 'Enable early stopping');
  draw();
}
