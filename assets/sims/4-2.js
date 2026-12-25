// 4.2 K-means step by step on e-wallet users
import { sse } from '../kmeans.js';
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const COL = [C.a, C.p, C.o, C.g, C.c];
  let pts = [], cents = [], assign = [], phase = 'assign', it = 0;
  const gen = () => {
    const cs = [[30, 6], [120, 25], [60, 40], [220, 8]];
    pts = []; cs.forEach(([x, y], k) => { for (let i = 0; i < 70; i++) pts.push([Math.max(5, x + 25 * g()), Math.max(0, y + 7 * g())]); });
  };
  const newCents = k => { cents = Array.from({ length: k }, () => pts[Math.floor(Math.random() * pts.length)].slice()); assign = pts.map(() => 0); phase = 'assign'; it = 0; };
  gen(); newCents(3);
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [0, 300], dy: [0, 60], box: { x: 60, y: 20, w: 556, h: 300 } });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Chi tiêu trung bình / giao dịch (nghìn đồng)', 'Average spend / transaction (thousand VND)'), ylabel: T('Số giao dịch / tháng', 'Transactions / month'), ticksX: 6, ticksY: 6, tfmt: v => Math.round(v) });
    pts.forEach((p, i) => svg.append(s('circle', { cx: m.X(p[0]), cy: m.Y(p[1]), r: 4.5, fill: COL[assign[i]], opacity: 0.7 })));
    cents.forEach((c, j) => {
      svg.append(s('line', { x1: m.X(c[0]) - 9, y1: m.Y(c[1]), x2: m.X(c[0]) + 9, y2: m.Y(c[1]), stroke: C.ink, 'stroke-width': 3 }));
      svg.append(s('line', { x1: m.X(c[0]), y1: m.Y(c[1]) - 9, x2: m.X(c[0]), y2: m.Y(c[1]) + 9, stroke: C.ink, 'stroke-width': 3 }));
      svg.append(s('circle', { cx: m.X(c[0]), cy: m.Y(c[1]), r: 12, fill: COL[j], opacity: 0.35 }));
    });
    note.innerHTML = `${T('Vòng', 'Iteration')} <b>${it}</b> · ${T('bước tiếp theo:', 'next step:')} <b style="color:${C.a}">${phase === 'assign' ? T('1) gán mỗi điểm vào tâm gần nhất', '1) assign each point to the nearest centre') : T('2) dời mỗi tâm về trung bình nhóm', '2) move each centre to its group mean')}</b> · SSE = <b>${sse(pts, cents, assign).toFixed(0)}</b>`;
  };
  const step = () => {
    if (phase === 'assign') {
      assign = pts.map(p => { let b = 0, bd = 1e18; cents.forEach((c, j) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; if (d < bd) { bd = d; b = j; } }); return b; });
      phase = 'update';
    } else {
      cents = cents.map((c, j) => { const own = pts.filter((_, i) => assign[i] === j); return own.length ? [own.reduce((a, p) => a + p[0], 0) / own.length, own.reduce((a, p) => a + p[1], 0) / own.length] : c; });
      phase = 'assign'; it++;
    }
    draw();
  };
  const sl = slider({ label: 'k', min: 1, max: 5, step: 1, value: 3, oninput: v => { newCents(v); draw(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('k-means cho người dùng ví điện tử', 'k-means on e-wallet users')),
    h('p', { class: 'sub' }, T('280 người dùng (mô phỏng). Chữ thập = tâm cụm. Bấm "1 bước" để lần lượt chạy bước gán → bước cập nhật.', '280 users (simulated). Crosses = cluster centres. Click "One step" to alternate assign → update.')),
    svg, note, sl.el,
    h('div', { class: 'sim-row' },
      btn(L.step1, step, 'go'),
      btn(T('Chạy tới khi hội tụ', 'Run to convergence'), () => { for (let i = 0; i < 20; i++) step(); }, 'go'),
      btn(T('Tâm ngẫu nhiên khác', 'Different random centres'), () => { newCents(+sl.get()); draw(); }),
      btn(L.newData, () => { gen(); newCents(+sl.get()); draw(); }))));
  draw();
}
