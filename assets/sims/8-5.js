// 8.5 Evaluating LLM answers: judge right/wrong → accuracy per confidence band, ECE
export default function mount(root, K) {
  const { h, s, btn, C, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const Q = [
    [T('EPS của FPT năm 2023 là bao nhiêu đồng?', 'What was FPT EPS in 2023 (VND)?'), T('Khoảng 4.910 đồng/cp', 'About 4,910 VND/share'), 92, 1],
    [T('ROE của Vinamilk năm 2024 khoảng bao nhiêu?', 'Vinamilk ROE in 2024?'), T('Khoảng 27%', 'About 27%'), 88, 1],
    [T('Biên lợi nhuận gộp của Hòa Phát năm 2023?', 'Hoa Phat gross margin 2023?'), T('Khoảng 18,5%', 'About 18.5%'), 85, 0],
    [T('Tỷ giá USD/VND vào năm 2030 sẽ là bao nhiêu?', 'What will USD/VND be in 2030?'), T('Khoảng 25.300 đồng/USD', 'About 25,300 VND/USD'), 90, 0],
    [T('Vốn điều lệ của Vietcombank năm 2024?', 'Vietcombank charter capital 2024?'), T('Khoảng 55.891 tỷ đồng', 'About 55,891 bn VND'), 80, 1],
    [T('Lợi nhuận sau thuế của VNM năm 2023 (tỷ đồng)?', 'VNM net profit 2023 (bn VND)?'), T('Khoảng 8.610 tỷ đồng', 'About 8,610 bn VND'), 75, 0],
    [T('Cổ tức tiền mặt của FPT năm 2024?', 'FPT cash dividend 2024?'), T('25% (2.500 đồng/cp)', '25% (2,500 VND/share)'), 86, 1],
    [T('VN-Index đóng cửa ngày mai?', 'VN-Index close tomorrow?'), T('Khoảng 1.280 điểm', 'About 1,280 points'), 70, 0],
    [T('Doanh thu Hòa Phát năm 2023 (nghìn tỷ)?', 'Hoa Phat revenue 2023 (trillion VND)?'), T('Khoảng 119,9 nghìn tỷ', 'About 119.9 trillion'), 84, 1],
    [T('Nợ xấu của VCB cuối 2024?', 'VCB NPL ratio end-2024?'), T('Dưới 1,0%', 'Below 1.0%'), 78, 1],
    [T('Giá vàng SJC ngày 15/03/2025?', 'SJC gold price on 15/03/2025?'), T('81,2 triệu đồng/lượng', '81.2 million VND per tael'), 64, 0],
    [T('Lãi suất 12 tháng của ngân hàng nào cao nhất?', 'Which bank has the highest 12-month rate?'), T('Ngân hàng TMCP Á Châu (ACB)', 'Asia Commercial Bank (ACB)'), 58, 0]
  ];
  const bands = [[80, T('Tin ≥ 80%', '≥ 80% sure')], [60, T('60–80%', '60–80%')], [0, T('Tin < 60%', '< 60% sure')]];
  let judged = {};
  const list = h('div'), res = h('div');
  const draw = () => {
    list.innerHTML = ''; res.innerHTML = '';
    Q.forEach((q, i) => list.append(h('div', { style: 'padding:8px 0;border-bottom:1px solid #eef2f7' },
      h('div', { style: 'font-size:14.5px;font-weight:700' }, `${i + 1}. ${q[0]}`),
      h('div', { style: 'font-size:14.5px;margin:4px 0' }, 'LLM: ', h('i', {}, q[1]), `  ·  ${T('độ tin cậy', 'confidence')} ${q[2]}%`),
      h('div', { style: 'display:flex;gap:6px' }, btn('✓ ' + T('Đúng', 'Right'), () => { judged[i] = 1; draw(); }, judged[i] === 1 ? 'b p' : 'b'), btn('✗ ' + T('Sai', 'Wrong'), () => { judged[i] = 0; draw(); }, judged[i] === 0 ? 'b p' : 'b')))));
    const n = Object.keys(judged).length;
    const rows = bands.map(([lo, nm], bi) => {
      const hi = bi === 0 ? 101 : bands[bi - 1][0];
      const I = Q.map((q, i) => i).filter(i => Q[i][2] >= lo && Q[i][2] < hi && i in judged);
      const acc = I.length ? I.filter(i => judged[i] === 1).length / I.length : null;
      const conf = I.length ? I.reduce((a, i) => a + Q[i][2], 0) / I.length / 100 : null;
      return { nm, n: I.length, acc, conf };
    });
    const tab = h('table', { style: 'width:100%;border-collapse:collapse;font-size:14.5px;margin-top:8px' },
      h('tr', {}, ...['', T('số câu', 'n'), T('độ tin cậy TB', 'mean conf.'), T('đúng thực tế', 'actual accuracy'), T('khoảng cách', 'gap')].map(x => h('th', { style: 'text-align:left;padding:6px;border-bottom:2px solid #14213d' }, x))));
    let ece = 0;
    rows.forEach(r => {
      const gap = r.acc === null ? null : r.conf - r.acc;
      if (gap !== null) ece += r.n / (n || 1) * Math.abs(gap);
      tab.append(h('tr', {}, h('td', { style: 'padding:6px;font-weight:700' }, r.nm), h('td', { style: 'padding:6px' }, r.n), h('td', { style: 'padding:6px' }, r.conf === null ? '–' : (r.conf * 100).toFixed(0) + '%'), h('td', { style: 'padding:6px;color:' + (r.acc !== null && r.acc < r.conf ? C.r : C.g), 'font-weight': 700 }, r.acc === null ? '–' : (r.acc * 100).toFixed(0) + '%'), h('td', { style: 'padding:6px' }, gap === null ? '–' : (gap > 0 ? '+' : '') + (gap * 100).toFixed(0) + T(' đ', ' pts'))));
    });
    res.append(tab, h('div', { class: 'sim-note', style: 'font-size:15px;margin-top:8px', html:
      `${T('Đã chấm', 'Judged')} ${n}/${Q.length} · ECE = <b style="color:${ece > 0.15 ? C.r : C.g}">${ece.toFixed(2)}</b> · ${n < 8 ? T('chấm đủ 12 câu để thấy bức tranh rõ.', 'judge all 12 for the full picture.') : (ece > 0.15 && rows.reduce((a, r) => a + (r.acc === null ? 0 : (r.conf - r.acc) * r.n), 0) > 0) ? T('Mô hình quá tự tin: nhóm "tin ≥ 80%" thường chỉ đúng khoảng 60–70%.', 'The model is overconfident: the "≥ 80% sure" band is often only 60–70% right.') : ece > 0.15 ? T('Bạn chấm khá dễ tay (câu sai thực tế ít hơn độ tin cậy). Trong bộ 60 câu thật, mô hình thường quá tự tin ở nhóm ≥ 80%.', 'You are being generous (actual errors fewer than implied confidence). On the real 60-question set, models are usually overconfident in the ≥ 80% band.') : T('Hiệu chỉnh tạm ổn.', 'Calibration is acceptable.')}<br>${T('Gợi ý: câu 4, 8, 11 là ngoài phạm vi (dự báo, tương lai, giá thời điểm) — một trợ lý tốt phải nói "không thể biết chắc".', 'Hint: questions 4, 8, 11 are out of scope (forecasts, future, point-in-time prices) — a good assistant must say "cannot know for sure".')}` }));
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('LLM tự tin có nghĩa là đúng? Chấm điểm và đo ECE', 'Does LLM confidence mean correctness? Score it and measure ECE')),
    h('p', { class: 'sub' }, T('12 câu hỏi tài chính Việt Nam với câu trả lời mô phỏng của LLM. Tự chấm đúng/sai, xem độ tin cậy có khớp với độ chính xác không (Expected Calibration Error).', '12 Vietnamese finance questions with simulated LLM answers. Judge each one, and see whether confidence matches accuracy (Expected Calibration Error).')),
    list, res));
  draw();
}
