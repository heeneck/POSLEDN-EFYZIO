/* Bloby: seznam kruhů [x, y, r] → jeden hladký obrys, ve kterém se blízké kruhy slévají.
   Stejnou funkci volá build (statický tvar bez JS) i prohlížeč (pohyb). */
export function blob(balls, w, h, level = 1, cells = 60, surface, walls) {
  const pad = 12, s = Math.max(w, h) / cells, nx = Math.ceil(w / s) + 2 * pad, ny = Math.ceil(h / s) + 2 * pad;
  const F = new Float32Array((nx + 1) * (ny + 1)), id = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const x = (i - pad) * s, y = (j - pad) * s; let f = 0;
    if (i && j && i < nx && j < ny) for (const [bx, by, r] of balls) {
      const q = r * r / ((x - bx) ** 2 + (y - by) ** 2 + 1e-3); f += q * Math.sqrt(q);
    }
    if (surface && j && i && i < nx) f += (surface(x) + 60) ** 3 / Math.max(1, y + 60) ** 3;   // hladina, do které se kapky vpíjejí
    if (walls) {                                        // u kraje fotky pole mizí, obrys se o něj opře a nikdy ho nepřejede
      const d = Math.min(1, Math.max(0, Math.min(x - walls[0], walls[2] - x, y - walls[1], walls[3] - y) / 36)); f *= d * d * (3 - 2 * d);
    }
    F[id(i, j)] = f - level;
  }
  // průsečíky na hranách mřížky, spojené do smyček
  const pt = new Map(), next = new Map();
  const edge = (i, j, v) => {
    const k = id(i, j) * 2 + v;
    if (!pt.has(k)) {
      const a = F[id(i, j)], b = v ? F[id(i, j + 1)] : F[id(i + 1, j)], t = a / (a - b);
      pt.set(k, [(i - pad + (v ? 0 : t)) * s, (j - pad + (v ? t : 0)) * s]);
    }
    return k;
  };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const c = (F[id(i, j)] > 0 ? 1 : 0) | (F[id(i + 1, j)] > 0 ? 2 : 0) | (F[id(i + 1, j + 1)] > 0 ? 4 : 0) | (F[id(i, j + 1)] > 0 ? 8 : 0);
    if (!c || c === 15) continue;
    const T = () => edge(i, j, 0), R = () => edge(i + 1, j, 1), B = () => edge(i, j + 1, 0), L = () => edge(i, j, 1);
    const go = (a, b) => next.set(a, b);
    switch (c) {
      case 1: go(L(), T()); break; case 2: go(T(), R()); break; case 3: go(L(), R()); break;
      case 4: go(R(), B()); break; case 5: go(L(), T()); go(R(), B()); break; case 6: go(T(), B()); break;
      case 7: go(L(), B()); break; case 8: go(B(), L()); break; case 9: go(B(), T()); break;
      case 10: go(T(), R()); go(B(), L()); break; case 11: go(B(), R()); break; case 12: go(R(), L()); break;
      case 13: go(R(), T()); break; case 14: go(T(), L()); break;
    }
  }
  const f = n => n.toFixed(1); let out = '';
  while (next.size) {
    const start = next.keys().next().value, ring = []; let k = start;
    while (next.has(k)) { ring.push(pt.get(k)); const n = next.get(k); next.delete(k); k = n; }
    const n = ring.length; if (n < 3) continue;
    // jemné vyhlazení, ať není vidět mřížka
    const sm = ring.map((p, i) => { const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; });
    const mid = i => { const a = sm[i % n], b = sm[(i + 1) % n]; return `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`; };
    out += `M${mid(n - 1)}`;
    for (let i = 0; i < n; i++) out += `Q${f(sm[i][0])} ${f(sm[i][1])} ${mid(i)}`;
    out += 'Z';
  }
  return out;
}

/** Pilulka x, y, w, h poskládaná z kruhů, aby se uměla slévat se sousedy. */
export function pill(x, y, w, h) {
  const r = h / 2, a = x + r * .62, b = x + w - r * .62, n = Math.max(1, Math.ceil((b - a) / (r * .75))), s = (b - a) / n;
  const q = Math.cbrt(s * r * r / 2) * .97;
  return Array.from({ length: n + 1 }, (_, i) => [a + s * i, y + r, q]);
}

/* Stékající hrany sekcí, rám 1440 × 170: hladina jako široká vlna a pár kapek. */
const swell = (a, p, b, q) => x => 46 + a * Math.sin(x / 1440 * 2 * Math.PI * 1.15 + p) + b * Math.sin(x / 1440 * 2 * Math.PI * 2.3 + q);
export const EDGES = [
  [swell(26, .4, 12, 2), [[330, 104, 30], [1128, 92, 24], [1196, 136, 16]]],
  [swell(28, 2.6, 10, .5), [[905, 122, 26], [838, 78, 15]]],
  [swell(24, 4.4, 14, 1.2), [[640, 112, 28], [716, 140, 15], [150, 86, 18]]],
];
/* Fotka v rozcestníku: vpravo a nahoře jde za okraj, vlevo a dole se vlní (rám 1150 × 1000). */
export const STAGE = [[900, 220, 500], [1170, 560, 330], [480, 560, 290], [330, 40, 215], [830, 800, 110], [88, 740, 50], [168, 900, 30]];

/* Okna do fotek v úvodu stránek, rám 1000 × 860. */
export const WINDOWS = {
  a: [[610, 400, 262], [330, 590, 168], [850, 640, 172], [880, 210, 158], [205, 300, 62], [400, 95, 74], [585, 805, 52], [700, 60, 34]],
  b: [[480, 450, 262], [780, 330, 200], [730, 690, 150], [210, 650, 112], [215, 170, 78], [960, 590, 54], [500, 60, 40], [410, 815, 46]],
  c: [[620, 480, 255], [340, 330, 188], [850, 260, 138], [350, 700, 118], [95, 520, 62], [620, 95, 62], [905, 760, 74], [120, 130, 40]],
};

/* Obrys okna. Level 1 je fotka (sahá od -60, -50 do 1060, 910), nižší level vlnky kolem ní. */
export const FRAME = [-60, -50, 1060, 910], RING = [-160, -160, 1160, 1020];
export const windowPath = (balls, level = 1) => blob(balls, 1000, 860, level, 60, null, level < 1 ? RING : FRAME);

/* Kapky na fotkách v rozcestníku: sedí na páteři nebo kloubu, o který jde (rám 1150 × 1000). */
export const POSES = {
  bolest: [[905, 478, 29], [812, 490, 35], [708, 492, 42], [596, 496, 45], [488, 532, 42], [386, 572, 37], [296, 604, 29]],
  uraz: [[905, 178, 29], [800, 236, 35], [690, 282, 42], [585, 345, 77], [580, 480, 40], [596, 590, 34], [614, 690, 27]],
  sport: [[230, 14, 40], [345, 88, 45], [462, 176, 52], [580, 300, 45], [690, 430, 62], [806, 545, 39], [916, 655, 30]],
  prevence: [[250, 700, 32], [352, 590, 40], [480, 510, 50], [628, 480, 60], [776, 512, 49], [898, 595, 39], [992, 704, 30]],
  skupina: [[566, 186, 30], [474, 178, 37], [376, 200, 44], [286, 254, 45], [222, 338, 42], [182, 430, 37], [160, 516, 30]],
};
