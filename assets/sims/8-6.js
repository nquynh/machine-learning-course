// 8.6 Governance checklist for generative AI in a financial institution → readiness score + risk tier
export default function mount(root, K) {
  const { h, s, btn, C, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const items = [
    [3, T('Có người chịu trách nhiệm phê duyệt từng quyết định do AI đề xuất', 'A human approves every AI-proposed decision')],
    [3, T('Không gửi dữ liệu khách hàng (CCCD, số điện thoại) lên API công khai khi chưa có đồng ý theo Luật 91/2025/QH15', 'No customer data (ID, phone) sent to public APIs without consent under Law 91/2025/QH15')],
    [3, T('Có quy trình ẩn danh dữ liệu hoặc mô hình nội bộ cho dữ liệu nhạy cảm', 'Anonymisation or an internal model for sensitive data')],
    [2, T('Khách hàng được thông báo rõ khi tương tác với AI', 'Customers are clearly told when interacting with AI')],
    [3, T('Câu trả lời được giới hạn phạm vi (chỉ sản phẩm, chỉ tài liệu nội bộ — RAG)', 'Answers are scoped (only products, only internal documents — RAG)')],
    [2, T('Đầu ra có trích dẫn nguồn và được kiểm tra số liệu bằng mã', 'Outputs cite sources and numbers are verified in code')],
    [3, T('Công cụ ghi (chuyển tiền, gửi tin) cần OTP/2 lớp xác nhận và giới hạn số tiền', 'Write tools (transfer, messaging) need OTP/2-layer approval and amount limits')],
    [2, T('Ghi nhật ký mọi prompt, đầu ra và lần gọi công cụ', 'Log every prompt, output and tool call')],
    [3, T('Có bộ test tiếng Việt định kỳ (dữ kiện, suy luận, ngoài phạm vi)', 'A periodic Vietnamese test set (facts, reasoning, out-of-scope)')],
    [2, T('Kiểm thử đỏ (red team) trước khi ra mắt', 'Red-teaming before launch')],
    [3, T('Tư vấn đầu tư không dùng AI để khuyến nghị mua/bán khi chưa tuân thủ quy định', 'No AI buy/sell advice until securities rules are met')],
    [2, T('Có kế hoạch xử lý sự cố và kênh khiếu nại cho khách', 'An incident plan and a customer complaint channel')]
  ];
  const on = items.map(() => false);
  const list = h('div');
  const res = h('div');
  const draw = () => {
    list.innerHTML = ''; res.innerHTML = '';
    items.forEach((it, i) => {
      const cb = h('input', { type: 'checkbox', style: 'width:18px;height:18px;margin-right:8px' });
      cb.checked = on[i];
      cb.addEventListener('change', () => { on[i] = cb.checked; draw(); });
      list.append(h('label', { style: 'display:flex;align-items:flex-start;gap:6px;padding:6px 0;font-size:14.5px;cursor:pointer' }, cb, h('span', {}, it[1], h('span', { style: 'color:#7c3aed;font-weight:700' }, `  (${T('trọng số', 'weight')} ${it[0]})`))));
    });
    const tot = items.reduce((a, b) => a + b[0], 0), got = items.reduce((a, b, i) => a + (on[i] ? b[0] : 0), 0);
    const sc = Math.round(got / tot * 100);
    const tier = sc >= 80 ? T('Thấp — có thể thử nghiệm có giám sát', 'Low — can pilot under supervision') : sc >= 50 ? T('Vừa — chỉ thử nội bộ, chưa ra mắt khách', 'Medium — internal pilot only, not yet customer-facing') : T('Cao — CHƯA sẵn sàng triển khai', 'High — NOT ready to deploy');
    const col = sc >= 80 ? C.g : sc >= 50 ? C.o : C.r;
    const miss = items.filter((it, i) => !on[i] && it[0] === 3);
    res.innerHTML = '';
    res.append(
      h('div', { style: `height:22px;background:#eef2f7;border-radius:11px;overflow:hidden;margin:10px 0` }, h('div', { style: `height:100%;width:${sc}%;background:${col}` })),
      h('div', { style: 'font-size:16px', html: `${T('Điểm sẵn sàng', 'Readiness score')}: <b style="color:${col};font-size:22px">${sc}/100</b> · ${T('Xếp hạng rủi ro', 'Risk tier')}: <b style="color:${col}">${tier}</b>` }),
      h('div', { class: 'sim-note', style: 'font-size:15px;margin-top:6px', html: miss.length ? `${T('Ưu tiên bổ sung (trọng số 3):', 'Fix first (weight 3):')}<ul style="margin:4px 0 0 18px">${miss.map(m => `<li>${m[1]}</li>`).join('')}</ul>` : T('Đủ mục trọng yếu. Nhớ: thiếu 1 trong 5 câu hỏi ra quyết định vẫn là chưa sẵn sàng.', 'All critical items covered. Remember: missing any of the 5 decision questions still means not ready.') }));
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('tổ chức của bạn đã sẵn sàng triển khai AI tạo sinh?', 'is your organisation ready to deploy generative AI?')),
    h('p', { class: 'sub' }, T('Tích các hạng mục quản trị đã có (12 mục, trọng số 2–3). Điểm sẵn sàng được tính ngay; các mục trọng số 3 bị thiếu là ưu tiên sửa trước.', 'Tick the governance items you already have (12 items, weights 2–3). The readiness score updates instantly; missing weight-3 items are your first fixes.')),
    list, res));
  draw();
}
