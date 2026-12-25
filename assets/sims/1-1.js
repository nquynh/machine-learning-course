// 1.1 Rule vs learning: flag scam bank messages
export default function mount(root, K) {
  const { h, btn, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const train = [
    ['Tài khoản bị khóa, bấm vào link này ngay để mở', 1], ['Chúc mừng bạn trúng thưởng, bấm link nhận quà', 1],
    ['Bạn có 1 khoản hoàn thuế, nhập OTP để nhận', 1], ['Đơn hàng giao thất bại, bấm link thanh toán lại', 1],
    ['Mã OTP của bạn là 482913, không chia sẻ', 0], ['Số dư tài khoản hiện tại là 12.450.000đ', 0],
    ['Giao dịch -250.000đ tại GRAB lúc 18:02', 0], ['Cảm ơn bạn đã mở thẻ tín dụng tại ngân hàng', 0],
    ['Hệ thống bảo trì lúc 2h sáng, xin thông cảm', 0], ['Xác nhận chuyển tiền 1.000.000đ cho MINH ANH', 0],
    ['Tài khoản sẽ bị tạm khóa, truy cập link để xác minh', 1], ['Ưu đãi lãi suất tiết kiệm 6,5% từ 1/12', 0],
    ['Chuyển khoản thành công, mã GD 8812', 0], ['Thẻ hết hạn, cập nhật link ngân hàng ngay', 1],
  ];
  const test = [
    ['Khóa tài khoản khẩn, xác minh ngay tại link', 1], ['Truy cập đường dẫn để nhận quà tân gia', 1],
    ['Mã OTP 551204 dùng thanh toán Shopee', 0], ['Số dư thay đổi: +5.000.000đ từ CÔNG TY ABC', 0],
    ['Hoàn tiền đơn hàng, nhập mã truy cập liền', 1], ['Nhắc lịch đóng tiền điện ngày 20/12', 0],
    ['Tài khoản có dấu hiệu lạ, ấn link để bảo vệ', 1], ['Đăng nhập thành công từ thiết bị mới', 0],
    ['Lãi suất vay ưu đãi 7,2% chỉ trong tháng này', 0], ['Cập nhật link tài khoản để không bị khóa', 1],
  ];
  const toks = s => s.toLowerCase().replace(/[.,!%+\-:/]/g, ' ').split(/\s+/).filter(Boolean);
  // learn word weights (naive Bayes style)
  const cnt = { 1: {}, 0: {} }, tot = { 1: 0, 0: 0 };
  train.forEach(([t, y]) => toks(t).forEach(w => { cnt[y][w] = (cnt[y][w] || 0) + 1; tot[y]++; }));
  const vocab = new Set(Object.keys(cnt[1]).concat(Object.keys(cnt[0])));
  const w = {};
  vocab.forEach(v => { const a = (cnt[1][v] || 0) + 0.5, b = (cnt[0][v] || 0) + 0.5; w[v] = Math.log((a / (tot[1] + vocab.size)) / (b / (tot[0] + vocab.size))); });
  const rule = t => /link|bấm|khóa/i.test(t) ? 1 : 0;
  const ml = t => { let sc = 0; toks(t).forEach(v => { if (w[v] && Math.abs(w[v]) > 0.8) sc += w[v]; }); return sc > 0 ? 1 : 0; };
  const acc = f => test.filter(([t, y]) => f(t) === y).length / test.length;
  const wA = h('b'), wB = h('b'), wC = h('b'), wD = h('b');
  const list = h('div');
  const label = h('div', { class: 'sim-row' }, h('span', { class: 'sim-note' }, T('10 tin nhắn mới chưa biết đáp án:', '10 new messages with unknown answers:')));
  const render = (mode) => {
    list.innerHTML = '';
    const f = mode === 'rule' ? rule : ml;
    list.append(...test.map(([t, y]) => {
      const p = f(t), ok = p === y;
      return h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', padding: '6px 8px', borderBottom: '1px solid #e3e7ef', fontSize: '14px' } },
        h('span', { style: { flex: '1' } }, t),
        h('span', { style: { fontWeight: 700, color: p ? '#dc2626' : '#16a34a', minWidth: '110px' } }, p ? T('→ Lừa đảo', '→ Scam') : T('→ Bình thường', '→ Normal')),
        mode && h('span', { style: { minWidth: '50px', fontWeight: 700, color: ok ? '#16a34a' : '#dc2626' } }, ok ? '✓' : '✗'),
        mode && h('span', { class: 'sim-note', style: { minWidth: '110px' } }, T('thật: ', 'real: ') + (y ? T('lừa đảo', 'scam') : T('thường', 'normal'))));
    }));
    if (mode) {
      const a = Math.round(acc(f) * 100);
      (mode === 'rule' ? wB : wD).textContent = a + '%';
    }
  };
  render(null);
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('chặn tin nhắn lừa đảo', 'flagging scam messages')),
    h('p', { class: 'sub' }, T('Quy tắc viết tay: "có chữ link / bấm / khóa thì coi là lừa đảo". Máy học: đếm từ trong 14 tin mẫu đã dán nhãn.', 'Hand rule: "contains link / click / locked → scam". Machine learning: counts words in 14 labelled examples.')),
    h('div', { class: 'sim-row' },
      btn(L.ruleBtn, () => render('rule')), btn(L.mlBtn, () => render('ml'), 'go'),
      h('span', { class: 'sim-note' }, L.ruleAcc + ': ', wB), h('span', { class: 'sim-note' }, L.mlAcc + ': ', wD)),
    list));
}
