// 8.2 Prompt components → extraction accuracy / hallucination on 20 report excerpts (stylised)
export default function mount(root, K) {
  const { h, s, btn, C, L, lang, mapper, frame } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const comps = [
    { k: 'role', n: T('Vai trò ("bạn là chuyên viên phân tích")', 'Role ("you are a financial analyst")'), da: 0.12, dh: -0.04 },
    { k: 'few', n: T('2 ví dụ few-shot', '2 few-shot examples'), da: 0.15, dh: -0.06 },
    { k: 'con', n: T('Ràng buộc "chỉ dùng số trong văn bản, không có → NA"', 'Constraint "only numbers in the text, else NA"'), da: 0.18, dh: -0.14 },
    { k: 'cite', n: T('Bắt buộc trích nguồn (source_quote)', 'Require citation (source_quote)'), da: 0.09, dh: -0.16 }
  ];
  const on = { role: false, few: false, con: false, cite: false };
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const card = h('pre', { style: 'font-size:13.5px;background:#0f172a;color:#e2e8f0;padding:10px;border-radius:8px;overflow:auto;min-height:120px;white-space:pre-wrap' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  const metrics = () => {
    let a = 0.45, hl = 0.38;
    comps.forEach(c => { if (on[c.k]) { a += c.da; hl += c.dh; } });
    return { a: Math.min(0.98, a), hl: Math.max(0.01, hl) };
  };
  const draw = () => {
    svg.innerHTML = '';
    const m = mapper({ dx: [0, 4], dy: [0, 1], box: { x: 60, y: 20, w: 556, h: 260 } });
    frame(svg, m, { xlabel: T('Thành phần prompt', 'Prompt component'), ylabel: T('Tỷ lệ (trên 20 đoạn)', 'Rate (over 20 excerpts)'), ticksX: 0, ticksY: 5, tfmt: () => '', tfmtY: v => (v * 100).toFixed(0) + '%' });
    comps.forEach((c, i) => {
      const aOff = (() => { const o = on[c.k]; on[c.k] = false; const r = metrics().a; on[c.k] = o; return r; })();
      const aOn = aOff + c.da, hOff = (() => { const o = on[c.k]; on[c.k] = false; const r = metrics().hl; on[c.k] = o; return r; })();
      const hOn = Math.max(0.01, hOff + c.dh);
      const x = m.X(i + 0.5), bw = 50;
      [[aOff, C.soft, -bw / 2 - 2], [aOn, on[c.k] ? C.g : C.a, bw / 2 + 2]].forEach(([v, col, dx]) => svg.append(s('rect', { x: x + dx - bw / 2, y: m.Y(v), width: bw, height: m.Y(0) - m.Y(v), fill: col, opacity: 0.85, rx: 4 })));
      [[hOff, C.y, -bw / 2 - 2], [hOn, on[c.k] ? C.r : '#fca5a5', bw / 2 + 2]].forEach(([v, col, dx]) => svg.append(s('rect', { x: x + dx - bw / 2, y: m.Y(v), width: bw, height: Math.max(2, m.Y(0) - m.Y(v)), fill: col, opacity: 0.8, rx: 4 })));
      svg.append(s('text', { x, y: 300, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: C.ink }, 'abc'[i] === 'a' ? 'A' : c.k === 'few' ? 'B' : c.k === 'con' ? 'C' : 'D'));
    });
    svg.append(s('text', { x: 330, y: 14, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.ink }, 'A: ' + T('vai trò', 'role') + ' · B: few-shot · C: ' + T('ràng buộc', 'constraint') + ' · D: ' + T('trích nguồn', 'citation') + '   ' + T('(xanh: trích đúng, đỏ/vàng: ảo giác)', '(blue: correct, red/yellow: hallucination)')));
    const { a, hl } = metrics();
    const q = on.cite ? (on.con ? ' "Doanh thu 2024: 61.234 tỷ đồng"\n "source_quote": "Doanh thu thuần năm 2024 đạt 61.234 tỷ đồng"  ✓ ' + T('khớp văn bản gốc', 'matches the source') : '\n "source_quote": "Doanh thu thuần năm 2024 đạt 61.234 tỷ đồng"  ✓ ' + T('khớp — nhưng số cũ bị bịa', 'matches — but an invented old figure')) : '';
    card.textContent = (on.role ? '[' + T('Vai trò', 'Role') + '] ' + T('Bạn là chuyên viên phân tích tài chính.', 'You are a financial analyst.') + '\n' : '') + '[Tài liệu] ' + T('Doanh thu thuần năm 2024 đạt 61.234 tỷ đồng, lợi nhuận sau thuế 8.100 tỷ đồng...', 'Net revenue in 2024 reached VND 61,234 bn, net profit VND 8,100 bn...') + '\n' + (on.few ? '[Ví dụ] {…} → {"revenue_vnd_bn": 45000, …}\n' : '') + '[' + T('Nhiệm vụ', 'Task') + '] ' + (on.con ? T('Chỉ dùng số có trong văn bản; không có thì ghi "NA".', 'Use only numbers in the text; write "NA" if absent.') : T('Tóm tắt báo cáo.', 'Summarise the report.')) + '\n' + T('Đầu ra', 'Output') + ': {"revenue_vnd_bn": 61234, "net_profit_vnd_bn": 8100, "roe_pct": 25.4}' + q;
    note.innerHTML = `${T('Trích đúng', 'Correct extraction')} = <b style="color:${C.g}">${(a * 100).toFixed(0)}%</b> · ${T('Ảo giác (số không có trong văn bản)', 'Hallucination (number absent from text)')} = <b style="color:${hl > 0.2 ? C.r : C.g}">${(hl * 100).toFixed(0)}%</b><br>${!on.con && !on.cite ? T('Prompt yếu: mô hình "điền" số năm trước vào ô ROE — kiểu ảo giác nguy hiểm nhất.', 'Weak prompt: the model fills ROE with last year\'s figure — the most dangerous hallucination.') : a > 0.85 ? T('Prompt đầy đủ: đầu ra dùng được, trích nguồn kiểm tra được bằng mã.', 'Full prompt: usable output, citations verifiable in code.') : T('Đã tốt hơn — thử bật thêm ràng buộc và trích nguồn.', 'Better — try enabling the constraint and citation too.')}`;
  };
  const btns = comps.map(c => { const b = btn(c.n, () => { on[c.k] = !on[c.k]; b.className = on[c.k] ? 'b p' : 'b'; draw(); }); return b; });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('prompt nào trích số liệu báo cáo đúng nhất?', 'which prompt extracts report figures best?')),
    h('p', { class: 'sub' }, T('20 đoạn báo cáo thường niên mô phỏng. Bật/tắt từng thành phần prompt, xem tỷ lệ trích đúng và ảo giác (số liệu thống kê minh họa theo xu hướng nghiên cứu).', '20 simulated annual-report excerpts. Toggle each prompt component and watch extraction accuracy and hallucination (illustrative figures following research trends).')),
    h('div', { class: 'row' }, ...btns), svg, card, note));
  draw();
}
