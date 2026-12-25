// 3.4 Grow a small decision tree on brokerage clients
export default function mount(root, K) {
  const { h, s, btn, C, L, lang } = K;
  const T = (vi, en) => lang === 'vi' ? vi : en;
  const clients = [];
  for (let i = 0; i < 80; i++) {
    const exp = Math.random() < 0.5, inc = Math.random() < 0.6, age = Math.random() < 0.5 ? 1 : 0;
    const p = 0.15 + 0.5 * exp + 0.2 * inc + 0.08 * age;
    clients.push({ exp, inc, age, y: Math.random() < p ? 1 : 0 });
  }
  let level = 0;
  const svg = s('svg', { viewBox: '0 0 640 330' });
  const note = h('div', { class: 'sim-note', style: 'font-size:14px;margin-top:10px' });
  const rate = set => set.length ? set.filter(c => c.y === 1).length / set.length : 0;
  const splits = {
    exp: { name: T('Có kinh nghiệm?', 'Experienced?'), f: c => c.exp, yes: T('Có', 'Yes'), no: T('Không', 'No') },
    inc: { name: T('Thu nhập cao?', 'High income?'), f: c => c.inc, yes: T('Có', 'Yes'), no: T('Không', 'No') },
    age: { name: T('Từ 40 tuổi?', 'Age ≥ 40?'), f: c => c.age, yes: T('Có', 'Yes'), no: T('Không', 'No') },
  };
  const entropy = set => { const p = rate(set); return p === 0 || p === 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p); };
  const best = set => Object.values(splits).map(sp => { const a = set.filter(sp.f), b = set.filter(c => !sp.f(c)); const ig = entropy(set) - (a.length * entropy(a) + b.length * entropy(b)) / Math.max(1, set.length); return { sp, ig, a, b }; }).sort((x, y) => y.ig - x.ig)[0];
  const draw = () => {
    svg.innerHTML = '';
    const W = 640;
    const node = (set, depth, x, y, w, sp) => {
      const p = rate(set);
      svg.append(s('rect', { x: x - w / 2, y: y - 22, width: w, height: 46, rx: 9, fill: p > 0.5 ? '#fef2f2' : '#eff6ff', stroke: p > 0.5 ? '#fca5a5' : '#93c5fd' }));
      svg.append(s('text', { x, y: y - 4, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: C.ink }, depth === 0 ? T('Tất cả 80 khách', 'All 80 clients') : sp.name));
      svg.append(s('text', { x, y: y + 13, 'text-anchor': 'middle', 'font-size': 12, fill: p > 0.5 ? C.r : C.a }, `${Math.round(p * 100)}% ${T('giao dịch thường xuyên', 'trade regularly')} (n=${set.length})`));
      if (depth >= level || set.length < 12) return;
      const b = best(set);
      const nx = x - w / 4, nxp = x + w / 4;
      svg.append(s('line', { x1: x, y1: y + 24, x2: nx, y2: y + 78, stroke: '#94a3b8', 'stroke-width': 2 }));
      svg.append(s('line', { x1: x, y1: y + 24, x2: nxp, y2: y + 78, stroke: '#94a3b8', 'stroke-width': 2 }));
      svg.append(s('text', { x: (x + nx) / 2 - 14, y: y + 54, 'font-size': 11, fill: C.g, 'font-weight': 700 }, b.sp.yes));
      svg.append(s('text', { x: (x + nxp) / 2 + 6, y: y + 54, 'font-size': 11, fill: C.r, 'font-weight': 700 }, b.sp.no));
      node(b.a, depth + 1, nx, y + 100, w / 2 - 8, b.sp);
      node(b.b, depth + 1, nxp, y + 100, w / 2 - 8, b.sp);
    };
    node(clients, 0, W / 2, 34, 300, null);
    const leaves = [];
    const collect = (set, d) => { if (d >= level || set.length < 12) leaves.push(set); else { const b = best(set); collect(b.a, d + 1); collect(b.b, d + 1); } };
    collect(clients, 0);
    const correct = leaves.reduce((t, l) => t + Math.max(l.filter(c => c.y === 1).length, l.filter(c => c.y === 0).length), 0);
    note.innerHTML = `${T('Số lá', 'Leaves')} = ${leaves.length} · ${L.accuracy} = <b>${(correct / clients.length * 100).toFixed(1)}%</b> · ${T('Tách bằng', 'Split by')} "${Object.values(splits).map(v => v.name).join('", "')}" — ${T('thuật toán chọn câu hỏi giảm entropy (độ "lộn xộn") nhiều nhất', 'the algorithm picks the question that cuts entropy ("messiness") the most')}`;
  };
  root.append(h('div', { class: 'sim' },
    h('h2', {}, L.tryit + ': ' + T('trồng một cây quyết định', 'grow a decision tree')),
    h('p', { class: 'sub' }, T('80 khách mở tài khoản chứng khoán (mô phỏng). Bấm "Tách tiếp" để cây hỏi thêm một lớp câu hỏi.', '80 brokerage clients (simulated). Click "Split again" to add one more level of questions.')),
    svg, note,
    h('div', { class: 'sim-row' }, btn(L.split, () => { if (level < 3) { level++; draw(); } }, 'go'), btn(L.reset, () => { level = 0; draw(); }))));
  draw();
}
