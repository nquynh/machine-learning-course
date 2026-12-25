// 4.4 Banking segmentation: cluster scatter + persona cards
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const g = () => { let u = Math.random(); if (!u) u = 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  const COL = [C.p, C.a, C.o, C.y];
  const P = [
    { name: T('Gen Z – sinh viên & người mới đi làm', 'Gen Z – students & new graduates'), x: 14, y: 85, sd: 1.1,
      profile: T('Thu nhập < 8 triệu/tháng; app 40+ lần/tháng; dùng ví trả sau rất nhiều; ít tiết kiệm.', 'Income < 8m VND/month; 40+ app sessions/month; heavy BNPL; little savings.'),
      need: T('Trả góp nhỏ, hoàn tiền khi chuyển khoản, ăn uống/giải trí', 'Small instalments, transfer cashback, food & entertainment'),
      chan: T('App, TikTok, KOL, gamification, kiến thức tài chính ngắn', 'App, TikTok, KOLs, gamification, short financial education') },
    { name: T('Nhân viên văn phòng', 'Office workers'), x: 30, y: 45, sd: 1.2,
      profile: T('Thu nhập 12–25 triệu/tháng; lương chuyển khoản cố định; 2–3 sản phẩm (thẻ, tiết kiệm).', 'Income 12–25m VND/month; fixed payroll; 2–3 products (card, savings).'),
      need: T('Thẻ tín dụng hoàn tiền, vay tiêu dùng, bảo hiểm nhân thọ, vay mua nhà', 'Cashback credit card, consumer loans, life insurance, home loans'),
      chan: T('Email, app cá nhân hóa, ưu đãi siêu thị, công ty đối tác', 'Email, personalised app, supermarket offers, corporate partners') },
    { name: T('Chủ doanh nghiệp nhỏ / hộ kinh doanh', 'Small-business owners'), x: 140, y: 60, sd: 1.2,
      profile: T('Thu nhập cao nhưng biến động theo mùa; nhiều giao dịch nhận tiền; ít dùng thẻ tín dụng.', 'High but seasonal income; many incoming transfers; rarely uses credit cards.'),
      need: T('Vay vốn lưu động theo dòng tiền, mã QR thu tiền, tài khoản doanh nghiệp', 'Cash-flow-based working capital, QR collection, business accounts'),
      chan: T('Chuyên viên quan hệ khách hàng, phòng giao dịch, hiệp hội doanh nghiệp', 'Relationship managers, branches, business associations') },
    { name: T('Khách cao cấp (HNWI)', 'Premium (HNWI) clients'), x: 420, y: 15, sd: 1.1,
      profile: T('Thu nhập rất cao; ít giao dịch app; tiền gửi tiết kiệm và đầu tư lớn.', 'Very high income; few app sessions; large deposits and investments.'),
      need: T('Tư vấn đầu tư riêng, sản phẩm trái phiếu/chứng chỉ quỹ, bất động sản, thừa kế', 'Private advisory, bond/fund products, real estate, wealth transfer'),
      chan: T('Chuyên viên tư vấn riêng, sự kiện kín, chi nhánh riêng, con cái của khách', 'Private advisors, exclusive events, private branches, next generation') }
  ];
  let pts = [];
  const gen = () => { pts = []; P.forEach((p, j) => { for (let i = 0; i < 90; i++) { const lx = Math.log(p.x) + 0.12 * p.sd * g(); const ly = p.y + 7 * p.sd * g(); pts.push({ x: Math.exp(lx), y: Math.max(1, ly), g: j }); } }); };
  gen();
  let sel = 0;
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const m = mapper({ dx: [4, 900], dy: [0, 110], box: { x: 70, y: 20, w: 546, h: 250 } });
  const cards = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px' });
  const detail = h('div', { style: 'margin-top:10px;padding:14px;border-radius:12px;background:#f8faff;border:1px solid #dbe3f0;font-size:14.5px' });
  const draw = () => {
    svg.innerHTML = '';
    frame(svg, m, { xlabel: T('Thu nhập ước tính (triệu đồng/tháng, thang log)', 'Estimated income (m VND/month, log scale)'), ylabel: T('Tần suất dùng app (điểm)', 'App usage score'), ticksX: 6, ticksY: 6, tfmt: v => v >= 100 ? Math.round(v) : v.toFixed(0) });
    pts.forEach(p => svg.append(s('circle', { cx: m.X(p.x), cy: m.Y(p.y), r: 4, fill: COL[p.g], opacity: p.g === sel ? 0.95 : 0.35 })));
    P.forEach((p, j) => svg.append(s('text', { x: m.X(p.x), y: m.Y(p.y) - 22, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: COL[j] }, 'C' + (j + 1))));
    cards.innerHTML = '';
    P.forEach((p, j) => {
      const n = pts.filter(q => q.g === j).length;
      const b = h('button', { class: 'b', style: `border:2px solid ${j === sel ? COL[j] : '#e3e7ef'};text-align:left;padding:10px;background:${j === sel ? '#fff' : '#fff'}` },
        h('div', { style: `font-size:12px;font-weight:800;color:${COL[j]}` }, `C${j + 1} · ${Math.round(n / pts.length * 100)}%`), h('div', { style: 'font-size:13px;font-weight:600;margin-top:2px' }, p.name));
      b.onclick = () => { sel = j; draw(); };
      cards.append(b);
    });
    const p = P[sel];
    detail.innerHTML = `<div style="font-weight:800;color:${COL[sel]};font-size:17px">${p.name}</div>
      <p style="margin:6px 0"><b>${T('Chân dung', 'Profile')}:</b> ${p.profile}</p>
      <p style="margin:6px 0"><b>${T('Nhu cầu', 'Needs')}:</b> ${p.need}</p>
      <p style="margin:6px 0"><b>${T('Kênh tiếp cận', 'Channels')}:</b> ${p.chan}</p>`;
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('từ cụm số đến chân dung khách hàng', 'from numeric clusters to customer personas')),
    h('p', { class: 'sub' }, T('360 khách hàng ngân hàng số (mô phỏng, rút gọn thành 2 trục). Bấm chọn cụm để xem chân dung và chiến lược.', '360 digital-bank customers (simulated, reduced to 2 axes). Click a cluster to see its persona and strategy.')),
    svg, cards, detail,
    h('div', { class: 'sim-row' }, btn(L.newData, () => { gen(); draw(); }))));
  draw();
}
