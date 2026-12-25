// 4.1 Unlabeled customers, reveal true groups
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mapper, frame, rnd } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  let pts = [], reveal = false;
  const gen = () => { const cs = [[-2, -1.6], [1.6, 0.4], [2.6, -2.4]]; pts = []; cs.forEach(([cx, cy], gid) => { for (let i = 0; i < 60; i++) pts.push({ x: cx + 0.55 * g(), y: cy + 0.55 * g(), g: gid }); }); };
  gen();
  const svg = s('svg', { viewBox: '0 0 640 380' });
  const m = mapper({ dx: [-4.5, 4.5], dy: [-4.5, 3.5], box: { x: 56, y: 20, w: 560, h: 300 } });
  const col = [C.a, C.o, C.p];
  const note = h('div', { class: 'sim-note', style: 'font-size:15px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Số ly cà phê / tháng (chuẩn hóa)', 'Cups of coffee / month (standardized)'), ylabel: T('Chi tiêu / tháng', 'Monthly spend'), ticksX: 9, ticksY: 8, tfmt: v => (+v).toFixed(0) });
    pts.forEach(p => svg.append(s('circle', { cx: m.X(p.x), cy: m.Y(p.y), r: 5, fill: reveal ? col[p.g] : '#64748b', opacity: 0.75 })));
    note.innerHTML = reveal
      ? `<b style="color:${col[0]}">${T('Nhóm 1: khách đi làm buổi sáng', 'Group 1: morning commuters')}</b> · <b style="color:${col[1]}">${T('Nhóm 2: người làm việc ở nhà, đặt giao hàng', 'Group 2: remote workers, delivery orders')}</b> · <b style="color:${col[2]}">${T('Nhóm 3: khách cuối tuần đi chơi', 'Group 3: weekend socialisers')}</b>`
      : T('Mỗi chấm là một khách hàng. Không ai nói cho máy biết ai thuộc nhóm nào...', 'Each dot is a customer. Nobody tells the machine who belongs where...');
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('tìm nhóm trong dữ liệu', 'finding groups in the data')),
    h('p', { class: 'sub' }, T('180 khách của một chuỗi cà phê ở TP.HCM (mô phỏng).', '180 customers of a coffee chain in Ho Chi Minh City (simulated).')),
    svg, note,
    h('div', { class: 'sim-row' },
      btn(T('Tiết lộ nhóm thật', 'Reveal true groups'), () => { reveal = !reveal; draw(); }, 'go'),
      btn(L.newData, () => { gen(); draw(); }))));
  draw();
}
