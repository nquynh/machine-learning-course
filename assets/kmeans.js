// Small k-means + silhouette helpers for the simulations (2-D points as [x, y]).
export function kmeansRun(pts, cents, iters = 1, log = null) {
  let assign = new Array(pts.length).fill(-1);
  for (let it = 0; it < iters; it++) {
    // assign
    assign = pts.map(p => {
      let best = 0, bd = Infinity;
      cents.forEach((c, j) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; if (d < bd) { bd = d; best = j; } });
      return best;
    });
    if (log) log('assign', assign.map(a => a));
    // update
    cents = cents.map((c, j) => {
      const own = pts.filter((_, i) => assign[i] === j);
      if (!own.length) return c;
      return [own.reduce((a, p) => a + p[0], 0) / own.length, own.reduce((a, p) => a + p[1], 0) / own.length];
    });
    if (log) log('update', assign.map(a => a));
  }
  return { cents, assign };
}
export const sse = (pts, cents, assign) => pts.reduce((t, p, i) => t + (p[0] - cents[assign[i]][0]) ** 2 + (p[1] - cents[assign[i]][1]) ** 2, 0);
export function kmeans(pts, k, seed = 1) {
  let r = seed % 233280 || 1; const rand = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  let best = null;
  for (let t = 0; t < 5; t++) { // n_init = 5
    let cents = Array.from({ length: k }, () => pts[Math.floor(rand() * pts.length)].slice());
    let assign = [];
    for (let it = 0; it < 100; it++) {
      const res = kmeansRun(pts, cents, 1);
      const moved = Math.max(...res.cents.map((c, j) => Math.hypot(c[0] - cents[j][0], c[1] - cents[j][1])));
      cents = res.cents; assign = res.assign;
      if (moved < 1e-6) break;
    }
    const s = sse(pts, cents, assign);
    if (!best || s < best.sse) best = { cents: cents.map(c => c.slice()), assign: assign.slice(), sse: s };
  }
  return best;
}
export function silhouette(pts, assign, k) {
  if (k < 2) return 0;
  const n = pts.length, d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  let tot = 0;
  for (let i = 0; i < n; i++) {
    const sums = new Array(k).fill(0), cnt = new Array(k).fill(0);
    for (let j = 0; j < n; j++) { if (i === j) continue; sums[assign[j]] += d(pts[i], pts[j]); cnt[assign[j]]++; }
    const own = assign[i];
    const a = cnt[own] ? sums[own] / cnt[own] : 0;
    let b = Infinity; for (let c = 0; c < k; c++) if (c !== own && cnt[c]) b = Math.min(b, sums[c] / cnt[c]);
    tot += (b - a) / Math.max(a, b, 1e-9);
  }
  return tot / n;
}
