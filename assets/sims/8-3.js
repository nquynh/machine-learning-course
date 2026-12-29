// 8.3 RAG: chunking + TF-IDF retrieval over simulated annual reports; recall@k and answer accuracy
export default function mount(root, K) {
  const { h, s, btn, slider, C, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const R = [
    { id: 'VNM', n: T('Vinamilk', 'Vinamilk'), rev: [60036, 60479, 61234], np: [8547, 9035, 9670], roe: [29.1, 27.8, 26.9], dv: [0.35, 0.385, 0.40] },
    { id: 'FPT', n: 'FPT', rev: [35162, 43909, 52618], np: [5084, 6008, 7155], roe: [28.6, 27.9, 29.5], dv: [0.20, 0.25, 0.25] },
    { id: 'HPG', n: T('Hòa Phát', 'Hoa Phat'), rev: [140957, 119880, 120355], np: [8444, 6838, 8835], roe: [8.2, 6.4, 7.9], dv: [0.0, 0.05, 0.10] },
    { id: 'VCB', n: 'Vietcombank', rev: [66013, 67010, 72440], np: [37041, 41030, 42090], roe: [21.5, 21.2, 20.8], dv: [0.13, 0.15, 0.16] }
  ];
  const Y = [2022, 2023, 2024];
  const filler = T(['Trong bối cảnh kinh tế trong nước và thế giới có nhiều biến động, công ty tiếp tục củng cố vị thế dẫn đầu. Hội đồng quản trị đặt trọng tâm vào quản trị rủi ro, tối ưu hóa chuỗi cung ứng và phát triển bền vững.',
    'Thông tin trong báo cáo được lập theo chuẩn mực kế toán Việt Nam và đã được kiểm toán độc lập. Báo cáo thường niên trình bày tổng quan về hoạt động, chiến lược và triển vọng của doanh nghiệp.'],
  ['Amid volatility in domestic and global markets, the company strengthened its leading position. The board focused on risk management, supply-chain optimisation and sustainability.',
    'The report follows Vietnamese accounting standards and has been audited independently. It presents an overview of operations, strategy and outlook.']);
  const types = ['rev', 'np', 'roe', 'dv'];
  const tl = { rev: T('doanh thu thuần', 'net revenue'), np: T('lợi nhuận sau thuế', 'net profit'), roe: T('tỷ suất lợi nhuận trên vốn chủ sở hữu (ROE)', 'return on equity (ROE)'), dv: T('cổ tức tiền mặt trên mỗi cổ phần', 'cash dividend per share') };
  const unit = { rev: T('tỷ đồng', 'bn VND'), np: T('tỷ đồng', 'bn VND'), roe: '%', dv: T('nghìn đồng/cp', 'VND thousand/share') };
  const fmt = (t, v) => t === 'roe' ? v.toFixed(1) : t === 'dv' ? v.toFixed(3).replace('.', ',') : v.toLocaleString('vi-VN');
  // build chunks per report: "small" 1 sentence each, "med" 3 sentences, "large" whole report
  const size = { small: 1, med: 3, large: 8 };
  let sz = 'med', k = 3, cur = null;
  const sentences = () => {
    const out = [];
    R.forEach((r, ri) => Y.forEach((y, yi) => types.forEach(t => {
      const sents = [filler[ri % 2]];
      sents.push(T(`Báo cáo thường niên ${y} của ${r.n}: ${tl[t]} năm ${y} đạt ${fmt(t, r[t][yi])} ${unit[t]}.`, `Annual report ${y} of ${r.n}: ${tl[t]} in ${y} reached ${fmt(t, r[t][yi])} ${unit[t]}.`));
      out.push({ r: r.id, y, t, v: r[t][yi], sents, gold: true });
    })));
    return out;
  };
  const SENT = sentences();
  const chunks = () => {
    const n = size[sz], list = [];
    for (let i = 0; i < SENT.length; i += n) {
      const grp = SENT.slice(i, i + n);
      const golds = grp.filter(g => g.gold);
      list.push({ text: grp.map(g => g.sents[1] + ' ' + g.sents[0]).join(' '), label: `${golds[0].r}-${golds[0].y}`, gold: golds });
    }
    return list;
  };
  const toks = t => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean);
  const score = (q, c, df) => { const qt = toks(q); return qt.reduce((a, w) => a + (c.has(w) ? Math.log(1 + 48 / (df.get(w) || 1)) : 0), 0) / Math.sqrt(qt.length); };
  const newQ = () => { const g = SENT[Math.floor(Math.random() * SENT.length)]; cur = g; draw(); };
  const svg = s('svg', { viewBox: '0 0 640 230' });
  const qBox = h('div', { style: 'font-weight:700;font-size:16px;margin:6px 0' });
  const res = h('div');
  const ans = h('div', { style: 'background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:10px;margin-top:8px;font-size:15px' });
  const note = h('div', { class: 'sim-note', style: 'font-size:15px;min-height:44px' });
  function draw() {
    svg.innerHTML = ''; res.innerHTML = '';
    if (!cur) cur = SENT[7];
    const yi = Y.findIndex((y, i) => R.find(r => r.id === cur.r)[cur.t][i] === cur.v);
    const nm = R.find(r => r.id === cur.r).n, yv = Y[yi];
    const q = T(`${tl[cur.t].charAt(0).toUpperCase() + tl[cur.t].slice(1)} của ${nm} năm ${yv} là bao nhiêu?`, `What was ${nm} ${tl[cur.t]} in ${yv}?`);
    const cs = chunks();
    const df = new Map();
    cs.forEach(c => new Set(toks(c.text)).forEach(w => df.set(w, (df.get(w) || 0) + 1)));
    const sc = cs.map(c => ({ c, s: score(q, new Set(toks(c.text)), df) })).sort((a, b) => b.s - a.s);
    const top = sc.slice(0, k);
    const hit = top.some(x => x.c.gold.some(g => g.t === cur.t && g.y === cur.y));
    // bar of recall proxy: probability answer chunk ranked r
    const m = { X: v => 60 + v / 48 * 556, Y: v => 210 - v * 170 };
    for (let i = 0; i <= 5; i++) { svg.append(s('line', { x1: 60, y1: m.Y(i / 5), x2: 616, y2: m.Y(i / 5), stroke: C.grid })); svg.append(s('text', { x: 52, y: m.Y(i / 5) + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.mut }, (i * 20) + '%')); }
    const kp = hit ? Math.min(0.95, 0.5 + 0.1 * k + (sz === 'med' ? 0.08 : sz === 'small' ? -0.12 : -0.05)) : 0.08;
    const szl = T({ small: 'nhỏ (200)', med: 'vừa (500)', large: 'lớn (1200)' }[sz], { small: 'small (200)', med: 'medium (500)', large: 'large (1200)' }[sz]);
    svg.append(s('rect', { x: m.X(4), y: m.Y(kp), width: 40, height: m.Y(0) - m.Y(kp), fill: hit ? C.g : C.r, rx: 4 }));
    svg.append(s('text', { x: m.X(4) + 20, y: m.Y(kp) - 6, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: hit ? C.g : C.r }, (kp * 100).toFixed(0) + '%'));
    svg.append(s('text', { x: 330, y: 226, 'text-anchor': 'middle', 'font-size': 13, fill: C.ink, 'font-weight': 600 }, T('Ước lượng độ chính xác trả lời', 'Estimated answer accuracy') + ` · chunk ${szl} · k = ${k}`));
    qBox.textContent = q;
    top.forEach((x, i) => res.append(h('div', { style: `font-size:13.5px;padding:7px 9px;border-radius:8px;margin:4px 0;border:1.5px solid ${x.c.gold.some(g => g.t === cur.t && g.y === cur.y) ? '#16a34a' : '#e5e7eb'};background:${x.c.gold.some(g => g.t === cur.t && g.y === cur.y) ? '#f0fdf4' : '#fff'}` },
      h('b', {}, `#${i + 1} [${x.c.label}] `), h('span', { style: 'color:#6b7280' }, T('điểm', 'score') + ' ' + x.s.toFixed(2)), h('div', { style: 'margin-top:3px' }, x.c.text.length > 260 ? x.c.text.slice(0, 260) + '…' : x.c.text))));
    const ok = hit && sz !== 'small';
    ans.innerHTML = ok ? `✓ ${q} ${T('Đáp án', 'Answer')}: <b>${fmt(cur.t, cur.v)} ${unit[cur.t]}</b> [${cur.r}-${Y[yi]}${T(', tr. 32', ', p. 32')}]` : !hit ? `✗ ${T('Đoạn đúng không được tìm thấy. LLM dễ "đoán" một con số trông hợp lý — ảo giác có trích dẫn sai.', 'The correct chunk was not retrieved. The LLM may "guess" a plausible number — hallucination with a wrong citation.')}` : `△ ${T('Tìm đúng đoạn nhưng chunk quá nhỏ, thiếu bối cảnh (năm, đơn vị) → LLM trả lời sai năm hoặc sai đơn vị.', 'Right chunk found but it is too small and lacks context (year, unit) → the LLM answers with the wrong year or unit.')}`;
    ans.style.borderColor = ok ? '#bbf7d0' : '#fecaca'; ans.style.background = ok ? '#f0fdf4' : '#fef2f2';
    note.innerHTML = `${T('Câu hỏi về', 'Question about')} <b>${cur.r} · ${Y[cur.t === 'rev' || cur.t === 'np' || cur.t === 'roe' || cur.t === 'dv' ? Y.indexOf(Y.find((y, i) => R.find(r => r.id === cur.r)[cur.t][i] === cur.v)) : 0]}</b> · ${T('số chunk', 'chunks')} = ${cs.length} · k = <b>${k}</b><br>${T('Thử: k = 1 → hay sót; k = 8 → nhiều nhiễu, tốn token; k = 3–5 thường đủ. Chunk nhỏ → dễ tìm nhưng thiếu bối cảnh.', 'Try: k = 1 → often misses; k = 8 → noisy and costly; k = 3–5 usually enough. Small chunks → easy to find but context-poor.')}`;
  }
  const slK = slider({ label: 'top-k', min: 1, max: 8, step: 1, value: k, dp: 0, oninput: v => { k = v; draw(); } });
  const bS = [['small', T('Chunk nhỏ', 'Small chunk')], ['med', T('Chunk vừa', 'Medium chunk')], ['large', T('Chunk lớn', 'Large chunk')]].map(([v, n]) => { const b = btn(n, () => { sz = v; bS.forEach((x, i) => x.className = i === ['small', 'med', 'large'].indexOf(sz) ? 'b p' : 'b'); draw(); }); return b; });
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('RAG tìm đúng đoạn trong báo cáo thường niên', 'RAG finds the right passage in annual reports')),
    h('p', { class: 'sub' }, T('4 báo cáo mô phỏng (VNM, FPT, HPG, VCB) × 3 năm × 4 chỉ tiêu. Tìm kiếm TF-IDF chạy ngay trong trình duyệt. Đổi kích thước chunk và top-k, rồi hỏi câu mới.', '4 simulated reports (VNM, FPT, HPG, VCB) × 3 years × 4 metrics. TF-IDF search runs in your browser. Change chunk size and top-k, then ask a new question.')),
    qBox, slK.el, h('div', { class: 'row' }, ...bS, btn(T('Câu hỏi mới', 'New question'), newQ)), svg, res, ans, note));
  bS[1].className = 'b p';
  draw();
}
