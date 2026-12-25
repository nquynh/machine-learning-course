// 1.2 Explore a table: rows, columns, target
export default function mount(root, K) {
  const { h, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const rows = [
    ['02/12', 0.8, 312, 210, -0.3], ['03/12', -0.3, 288, -150, 0.9], ['04/12', 0.9, 401, 320, 0.4],
    ['05/12', 0.4, 377, 120, -1.1], ['06/12', -1.1, 455, -480, 0.2], ['09/12', 0.2, 350, 90, 1.3],
    ['10/12', 1.3, 520, 610, -0.6], ['11/12', -0.6, 410, -220, 0.7],
  ];
  const cols = [T('Ngày', 'Date'), L.x1, L.x2, L.x3, L.y];
  const info = h('div', { class: 'sim-note', style: 'margin-top:12px;min-height:48px' });
  const tbl = h('table', { class: 't', style: 'width:100%' });
  let sel = null;
  const draw = () => {
    tbl.innerHTML = '';
    const tr = h('tr');
    cols.forEach((c, j) => tr.append(h('th', { class: (sel && sel.j === j) || (sel && sel.target && j === 4) ? 'hl' : '', style: 'cursor:pointer;color:' + (j === 4 ? '#dc2626' : '#14213d') }, c + (j === 4 ? ' ★' : ''))));
    tbl.append(h('thead', {}, tr));
    const tb = h('tbody');
    rows.forEach((r, i) => {
      const tr = h('tr', { style: { cursor: 'pointer' } });
      r.forEach((v, j) => tr.append(h('td', { class: sel && sel.i === i && !sel.j ? 'hl' : '', style: 'color:' + (j === 4 ? '#dc2626' : '#14213d') }, j === 1 || j === 4 ? (v > 0 ? '+' : '') + v.toFixed(1) + '%' : v)));
      tr.onclick = () => { sel = { i }; setInfo(); draw(); };
      tb.append(tr);
    });
    tbl.append(tb);
    tbl.querySelectorAll('th').forEach((th, j) => th.onclick = () => { sel = { j, target: j === 4 }; setInfo(); draw(); });
  };
  const setInfo = () => {
    if (!sel) return;
    if (sel.j != null) {
      info.innerHTML = sel.target
        ? `<b style="color:#dc2626">y (★): ${cols[4]}</b> — ${T('biến mục tiêu cần dự đoán. Nó phải là thông tin TƯƠNG LAI so với các biến X.', 'the target to predict. It must be FUTURE information relative to the X features.')}`
        : `<b style="color:#f97316">${cols[sel.j]}</b> — ${T('một biến (feature / cột). Mọi hàng có giá trị cho biến này.', 'one variable (feature / column). Every row has a value for it.')}`;
    } else {
      info.innerHTML = `<b style="color:#f97316">${T('Hàng', 'Row')} ${rows[sel.i][0]}</b> — ${T('một ví dụ: X = (', 'one example: X = (')} ${rows[sel.i].slice(1, 4).join(', ')} ) → y = ${(rows[sel.i][4] > 0 ? '+' : '') + rows[sel.i][4].toFixed(1)}%`;
    }
  };
  info.textContent = T('Bấm vào một hàng, một tiêu đề cột, hoặc cột đỏ ★ (biến mục tiêu).', 'Click a row, a column header, or the red ★ column (the target).');
  draw();
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('đọc một bảng dữ liệu', 'reading a table')),
    h('p', { class: 'sub' }, T('8 phiên VN-Index (số liệu minh họa). Cột đỏ ★ là "lợi nhuận ngày mai", thứ ta muốn dự đoán.', '8 VN-Index sessions (illustrative). The red ★ column is "tomorrow\'s return", what we want to predict.')),
    tbl, info));
}
