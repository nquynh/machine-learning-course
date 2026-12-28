// 7.6 Model comparison for fraud detection: accuracy vs cost vs explainability
export default function mount(root, K) {
  const { h, s, C, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const rows = [
    { n: 'Logistic', auc: 0.91, t: '1×', p: '≈ 120', ex: T('Rất nhanh, hệ số trực tiếp', 'Very fast, direct coefficients'), v: T('Chuẩn giải thích tốt cho ngân hàng; nếu sai số chấp nhận được thì chọn mô hình này.', 'Great explainability standard for banks; pick it if its errors are acceptable.') },
    { n: 'Random Forest', auc: 0.93, t: '5×', p: '≈ 10⁵–10⁶', ex: T('SHAP vừa phải', 'SHAP moderate'), v: T('Cân bằng tốt; SHAP theo cây nhanh, đủ để giải trình.', 'Good balance; tree SHAP is fast enough for explanations.') },
    { n: 'Gradient Boosting', auc: 0.94, t: '12×', p: '≈ 10⁵–10⁶', ex: T('SHAP nhanh (TreeSHAP)', 'Fast SHAP (TreeSHAP)'), v: T('Lựa chọn hợp lý: gần bằng mạng nơ-ron, giải thích được, nhanh — thường là "champion" thực tế.', 'The sensible pick: nearly net-level AUC, explainable, fast — often the real-world "champion".') },
    { n: T('MLP/LSTM', 'MLP/LSTM'), auc: 0.95, t: '50×', p: '≈ 10⁴–10⁵', ex: T('SHAP chậm/không ổn định', 'SHAP slow/unstable'), v: T('+0,01 AUC nhưng chậm 50 lần, khó giải thích cho khách và cơ quan giám sát → chỉ dùng "challenger" song song.', '+0.01 AUC but 50× slower and hard to explain to customers and supervisors → keep as a "challenger" running in parallel.') }
  ];
  let sel = -1;
  const tbl = h('table', { style: 'width:100%;border-collapse:collapse;font-size:15px' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const draw = () => {
    tbl.innerHTML = '';
    tbl.append(h('tr', {}, ...[T('Mô hình', 'Model'), 'AUC', T('Thời gian', 'Train time'), T('Tham số', 'Params'), T('Giải thích', 'Explainability')].map(x => h('th', { style: 'text-align:left;padding:8px 6px;border-bottom:2px solid #14213d' }, x))));
    rows.forEach((r, i) => {
      const tr = h('tr', { style: `cursor:pointer;background:${sel === i ? '#eef2ff' : ''}`, onclick: () => { sel = i; draw(); } },
        h('td', { style: 'padding:8px 6px;font-weight:700' }, r.n),
        h('td', { style: 'padding:8px 6px;font-weight:700;color:' + (r.auc >= 0.95 ? C.p : r.auc >= 0.93 ? C.g : C.a) }, r.auc.toFixed(2)),
        h('td', { style: 'padding:8px 6px' }, r.t),
        h('td', { style: 'padding:8px 6px' }, r.p),
        h('td', { style: 'padding:8px 6px' }, r.ex));
      tbl.append(tr);
    });
    note.innerHTML = sel < 0 ? T('Bấm vào từng dòng để xem nhận xét triển khai (20 triệu giao dịch ví điện tử, 0,3% gian lận).', 'Click a row to see the deployment verdict (20m e-wallet transactions, 0.3% fraud).') : `<b>${rows[sel].n}</b>: ${rows[sel].v}`;
  };
  const bars = h('div', { style: 'display:flex;gap:10px;align-items:flex-end;height:150px;margin:6px 0 10px' });
  rows.forEach(r => {
    const b = h('div', { style: 'flex:1;text-align:center' },
      h('div', { style: `height:${(r.auc - 0.88) * 1000}px;background:${C.p};opacity:.8;border-radius:6px 6px 0 0` }),
      h('div', { style: 'font-weight:700;font-size:13px;margin-top:4px' }, r.auc.toFixed(2) + ' · ' + r.t),
      h('div', { style: 'font-size:12px;color:#6b7280' }, r.n));
    bars.append(b);
  });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('mô hình nào nên triển khai?', 'which model should be deployed?')),
    h('p', { class: 'sub' }, T('Cùng dữ liệu gian lận: so AUC (cột), thời gian huấn luyện và khả năng giải thích — không chỉ chọn mô hình "cao điểm nhất".', 'Same fraud data: compare AUC (bars), training time and explainability — not just the "top score".')),
    bars, tbl, note));
  draw();
}
