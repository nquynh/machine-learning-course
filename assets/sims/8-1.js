// 8.1 Next-token prediction: tiny bigram LM over Vietnamese finance sentences + temperature
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const corpus = [
    'ngân hàng nhà nước quyết định giữ nguyên lãi suất điều hành trong bối cảnh lạm phát ổn định',
    'vn-index tăng điểm trong phiên chiều nhờ nhóm ngân hàng và chứng khoán dẫn dắt thị trường',
    'tỷ giá usd vnd ổn định quanh mức trung tâm do ngân hàng nhà nước điều hành linh hoạt',
    'cổ phiếu fpt tăng trần sau khi công bố kết quả kinh doanh quý đạt kỷ lục doanh thu',
    'nhà đầu tư nước ngoài mua ròng hơn nghìn tỷ đồng trên sàn hose trong tuần qua',
    'giá vàng sjc biến động mạnh theo giá vàng thế giới và tỷ giá usd vnd',
    'doanh nghiệp niêm yết công bố báo cáo thường niên với lợi nhuận sau thuế tăng so với cùng kỳ',
    'ngân hàng tăng lãi suất tiền gửi kỳ hạn mười hai tháng để thu hút khách hàng',
    'lạm phát được kiểm soát trong mục tiêu quốc hội giao nhờ giá xăng dầu ổn định',
    'thanh khoản thị trường cải thiện giúp vn-index vượt mốc kháng cự quan trọng',
    'chứng khoán tăng điểm khi nhà đầu tư nước ngoài quay trở lại mua ròng',
    'cổ phiếu ngân hàng dẫn dắt thị trường nhờ lợi nhuận tăng và nợ xấu được kiểm soát',
    'báo cáo tài chính quý cho thấy biên lợi nhuận của doanh nghiệp thép cải thiện',
    'thị trường chứng khoán giảm điểm trong phiên sáng do áp lực bán chốt lời',
    'ngân hàng nhà nước tăng dự trữ ngoại hối giúp tỷ giá usd vnd ổn định',
    'doanh nghiệp bất động sản gặp khó khăn về dòng tiền khi lãi suất vay vẫn cao',
    'nhà đầu tư cá nhân mở mới hàng trăm nghìn tài khoản chứng khoán trong năm',
    'vn-index giảm điểm mạnh sau khi thị trường thế giới điều chỉnh giảm',
    'lợi nhuận của ngân hàng tăng nhờ thu nhập lãi thuần và dịch vụ tăng',
    'ngân hàng thương mại cắt giảm lãi suất cho vay để hỗ trợ doanh nghiệp sản xuất',
    'khối ngoại bán ròng cổ phiếu ngân hàng trong bối cảnh tỷ giá usd vnd tăng',
    'doanh thu của fpt tăng mạnh nhờ mảng công nghệ thông tin và xuất khẩu phần mềm',
    'giá thép tăng giúp cổ phiếu thép phục hồi sau giai đoạn điều chỉnh sâu',
    'nhà đầu tư nước ngoài đánh giá việt nam là điểm đến hấp dẫn của dòng vốn',
    'lãi suất cho vay mua nhà ở mức thấp kích thích nhu cầu mua nhà của người dân',
    'thị trường chứng khoán tăng điểm nhờ thông tin tích cực về tăng trưởng kinh tế',
    'doanh nghiệp niêm yết chia cổ tức tiền mặt với tỷ lệ cao cho cổ đông',
    'vn-index tăng điểm khi dòng tiền nội quay trở lại nhóm cổ phiếu vốn hóa lớn',
    'tỷ giá usd vnd tăng khi đồng đô la mạnh lên so với các đồng tiền trong khu vực',
    'cổ phiếu vinamilk tăng giá nhờ kết quả kinh doanh khả quan tại thị trường nội địa',
    'ngân hàng nhà nước điều hành chính sách tiền tệ linh hoạt để kiểm soát lạm phát',
    'doanh nghiệp thép ghi nhận lợi nhuận tăng mạnh nhờ sản lượng tiêu thụ tăng',
    'nhà đầu tư chứng khoán chú ý đến báo cáo kết quả kinh doanh quý của doanh nghiệp',
    'thị trường tăng điểm trong phiên chiều nhờ dòng tiền bắt đáy nhóm cổ phiếu ngân hàng',
    'vn-index dao động trong biên độ hẹp khi nhà đầu tư thận trọng chờ thông tin',
    'khối ngoại mua ròng cổ phiếu công nghệ khi triển vọng kinh tế việt nam tích cực',
    'lợi nhuận sau thuế của vcb tăng trưởng ổn định với tỷ lệ nợ xấu ở mức thấp',
    'giá vàng trong nước bám sát giá vàng thế giới nhờ tỷ giá usd vnd ổn định',
    'doanh nghiệp bán lẻ tăng trưởng doanh thu nhờ mở rộng chuỗi cửa hàng trên toàn quốc'
  ];
  const bi = new Map(), uni = new Map(), tot = new Map();
  corpus.forEach(x => { const w = x.split(' '); w.forEach((t, i) => { uni.set(t, (uni.get(t) || 0) + 1); if (i) { const k = w[i - 1]; if (!bi.has(k)) bi.set(k, new Map()); const m = bi.get(k); m.set(t, (m.get(t) || 0) + 1); tot.set(k, (tot.get(k) || 0) + 1); } }); });
  const vocab = [...uni.values()].reduce((a, b) => a + b, 0);
  const dist = (w) => {
    const m = new Map();
    if (bi.has(w)) bi.get(w).forEach((c, t) => m.set(t, 0.75 * c / tot.get(w)));
    uni.forEach((c, t) => m.set(t, (m.get(t) || 0) + 0.25 * c / vocab));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };
  let temp = 0.8;
  let seed = 42; const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const ta = h('textarea', { style: 'width:100%;height:64px;font-size:15px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-family:inherit', spellcheck: 'false' }, T('ngân hàng nhà nước quyết định', 'vn-index tăng điểm nhờ nhóm'));
  const tokBox = h('div', { style: 'display:flex;flex-wrap:wrap;gap:4px;margin:8px 0' });
  const bars = h('div', { style: 'min-height:170px' });
  const gen = h('div', { style: 'font-size:15px;line-height:1.6;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px;min-height:48px' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const norm = () => (ta.value || '').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').split(/\s+/).filter(Boolean);
  const probs = (w) => { const d = dist(w).slice(0, 5); const p = d.map(([, c]) => Math.pow(c, 1 / Math.max(temp, 0.05))); const z = p.reduce((a, b) => a + b, 0); return d.map(([t], i) => [t, p[i] / z]); };
  const draw = () => {
    const ws = norm();
    tokBox.innerHTML = '';
    ws.slice(-14).forEach((w, i) => tokBox.append(h('span', { style: `padding:3px 7px;border-radius:6px;font-size:14px;font-weight:600;color:#fff;background:${['#2563eb', '#7c3aed', '#0891b2', '#16a34a', '#f97316'][i % 5]}` }, w)));
    const P = probs(ws[ws.length - 1] || 'vn-index');
    bars.innerHTML = '';
    P.forEach(([w, p]) => bars.append(h('div', { style: 'display:flex;align-items:center;gap:8px;margin:4px 0' },
      h('span', { style: 'width:130px;font-size:14px;font-weight:600;text-align:right' }, w),
      h('div', { style: `height:18px;width:${Math.max(2, p * 360)}px;background:${C.p};border-radius:4px;opacity:.85` }),
      h('span', { style: 'font-size:13px;color:#6b7280' }, (p * 100).toFixed(1) + '%'))));
    note.innerHTML = `${T('Token cuối', 'Last token')}: <b>${ws[ws.length - 1] || '–'}</b> · temperature = <b>${temp.toFixed(1)}</b><br>${temp < 0.2 ? T('T=0: luôn chọn từ chắc chắn nhất → lặp lại, khô cứng.', 'T=0: always the most certain word → repetitive, rigid.') : temp > 1.2 ? T('T cao: từ hiếm xuất hiện nhiều → sáng tạo nhưng dễ vô nghĩa ("ảo giác từ").', 'High T: rare words appear more → creative but often nonsense.') : T('T ≈ 0,7: cân bằng giữa đúng và tự nhiên.', 'T ≈ 0.7: balanced between correct and natural.')}`;
  };
  const run = () => {
    seed = 42; const ws = norm(); const out = ws.slice(-14).map(w => w);
    for (let k = 0; k < 14; k++) {
      const P = probs(out[out.length - 1]); let u = rand(), acc = 0, pick = P[0][0];
      for (const [w, p] of P) { acc += p; if (u <= acc) { pick = w; break; } }
      out.push(pick);
    }
    gen.innerHTML = '<b>' + ws.slice(-14).join(' ') + '</b> ' + out.slice(ws.slice(-14).length).join(' ') + ' <span style="color:#7c3aed">▌</span>';
  };
  const sl = slider({ label: 'Temperature', min: 0, max: 2, step: 0.1, value: temp, dp: 1, oninput: v => { temp = v; draw(); } });
  ta.addEventListener('input', draw);
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('máy "đoán từ tiếp theo" như LLM', 'a machine "predicting the next word" like an LLM')),
    h('p', { class: 'sub' }, T('Mô hình bigram nhỏ huấn luyện ngay trên 40 câu tin tức chứng khoán. Gõ câu của bạn, xem xác suất 5 từ tiếp theo và câu được sinh ra theo temperature.', 'A tiny bigram model trained on 40 stock-news sentences. Type a sentence, see the 5 most likely next words and a generated continuation at your temperature.')),
    ta, tokBox, bars, sl.el, h('div', { class: 'row' }, btn(T('Sinh câu tiếp', 'Generate continuation'), run)), gen, note));
  draw(); run();
}
