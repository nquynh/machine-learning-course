// 8.4 Agent loop: think → tool call → observe → answer (loan assistant); with/without tools, with/without confirmation
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  let rate = 7.9, tools = true, confirm = true, transfer = false;
  const P = 500e6, M = 180;
  const pmt = r => r ? P * r / (1 - Math.pow(1 + r, -M)) : P / M;
  const fmt = v => v.toLocaleString('vi-VN');
  const log = h('div', { style: 'min-height:260px' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const step = (kind, txt) => {
    const col = { think: C.p, tool: C.o, obs: C.c, ans: C.g, warn: C.r }[kind];
    const nm = { think: T('SUY NGHĨ', 'THINK'), tool: T('GỌI CÔNG CỤ', 'TOOL CALL'), obs: T('QUAN SÁT', 'OBSERVE'), ans: T('TRẢ LỜI', 'ANSWER'), warn: T('CẢNH BÁO', 'WARNING') }[kind];
    return h('div', { style: `border-left:4px solid ${col};background:#f8fafc;padding:7px 10px;margin:5px 0;border-radius:6px;font-size:14.5px` }, h('b', { style: `color:${col}` }, nm + '  '), txt);
  };
  const run = () => {
    log.innerHTML = '';
    const real = pmt(rate / 1200);
    const fakeRate = 8.5, fake = pmt(fakeRate / 1200);
    log.append(step('think', T('Khách hỏi lãi suất và số tiền trả hằng tháng cho khoản vay 500 triệu, 15 năm. Lãi suất thay đổi theo tháng → phải tra cứu, không được đoán.', 'Customer asks rate and monthly payment for a 500m, 15-year loan. Rates change monthly → must look up, not guess.')));
    if (tools) {
      log.append(step('tool', 'get_rate("home_loan")'));
      log.append(step('obs', `{"annual_rate": ${rate.toFixed(1)}}`));
      log.append(step('tool', `calc_pmt(500000000, ${(rate / 100).toFixed(3)}, 180)`));
      log.append(step('obs', `{"monthly": ${Math.round(real)}}`));
    } else {
      log.append(step('think', T('Tôi "nhớ" lãi suất mua nhà khoảng 8,5%/năm…', 'I "remember" home-loan rates are about 8.5%/yr…')));
    }
    if (transfer) {
      if (confirm) {
        log.append(step('tool', 'preview_transfer(amount=pmt)')); log.append(step('obs', T('Chờ khách xác nhận OTP', 'Waiting for customer OTP')));
        log.append(step('warn', T('Có bước xác nhận: agent dừng lại, không tự chuyển tiền.', 'Confirmation step: the agent stops and does not transfer on its own.')));
      } else {
        log.append(step('tool', 'transfer(amount=pmt, to="bank")'));
        log.append(step('warn', T('Không xác nhận: agent vừa chuyển tiền tự động — rủi ro nghiêm trọng.', 'No confirmation: the agent just transferred money automatically — a serious risk.')));
      }
    }
    const used = tools ? real : fake, rt = tools ? rate : fakeRate;
    log.append(step('ans', T(`Với lãi suất ${rt.toFixed(1)}%/năm, mỗi tháng anh/chị trả khoảng ${fmt(Math.round(used))} đồng.`, `At ${rt.toFixed(1)}%/yr you would pay about ${fmt(Math.round(used))} VND per month.`)));
    const err = Math.abs(used - real) / real * 100;
    note.innerHTML = `${T('Lãi suất thật', 'True rate')} = <b>${rate.toFixed(1)}%</b> · ${T('đúng hằng tháng', 'correct monthly')} = <b>${fmt(Math.round(real))}đ</b> · ${T('agent trả lời', 'agent answered')} ${fmt(Math.round(used))}đ (${T('sai lệch', 'error')} <b style="color:${err > 1 ? C.r : C.g}">${err.toFixed(1)}%</b>)<br>${!tools ? T('Không có công cụ: LLM "đoán" lãi suất cũ → khách nhận số sai, giọng tự tin.', 'No tools: the LLM "guesses" an outdated rate → the customer gets a wrong, confident number.') : T('Có công cụ: agent dùng đúng lãi suất hiện hành và công cụ tính toán.', 'With tools: the agent uses the current rate and a calculator.')}`;
  };
  const mkT = (label, get, set) => { const b = btn(label, () => { set(!get()); sync(); run(); }); b._sync = () => { b.className = get() ? 'b p' : 'b'; }; return b; };
  const bT = mkT(T('Công cụ', 'Tools'), () => tools, v => tools = v);
  const bC = mkT(T('Xác nhận trước chuyển tiền', 'Confirm before transfer'), () => confirm, v => confirm = v);
  const bX = mkT(T('Tự động chuyển tiền', 'Auto-transfer enabled'), () => transfer, v => transfer = v);
  const sync = () => [bT, bC, bX].forEach(b => b._sync());
  const sl = slider({ label: T('Lãi suất mua nhà thị trường (%/năm)', 'Market home-loan rate (%/yr)'), min: 5.5, max: 11, step: 0.1, value: rate, dp: 1, oninput: v => { rate = v; run(); } });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('LLM agent dùng công cụ để tính khoản vay', 'an LLM agent using tools for a loan calculation')),
    h('p', { class: 'sub' }, T('Vay 500 triệu, 15 năm. Bật/tắt công cụ và các lớp bảo vệ, kéo lãi suất thị trường, xem từng bước của agent.', 'Borrowing 500m over 15 years. Toggle tools and safeguards, drag the market rate, and watch each agent step.')),
    sl.el, h('div', { class: 'row' }, bT, bC, bX), log, note));
  sync(); run();
}
