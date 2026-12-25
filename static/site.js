import { blob, windowPath, pill, FRAME, WINDOWS, POSES } from './blob.js';

const still = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const outQuart = u => 1 - (1 - u) ** 4;

/* ---------- Úvod: fotka v blobech. Slijí se při načtení, natahují se za kurzorem a dají se tahat. ---------- */
document.querySelectorAll('[data-window]').forEach(svg => {
  const paths = [...svg.querySelectorAll('path[data-level]')], REACH = 150, SIZE = 54;
  const b = WINDOWS[svg.dataset.window].map(([x, y, r]) => ({ x, y, r, hx: x, hy: y, vx: 0, vy: 0 }));
  const ptr = { on: false, cx: 0, cy: 0, x: 0, y: 0 }, tip = { x: 0, y: 0, r: 0, vx: 0, vy: 0 };
  let held = null, grip = [0, 0], raf = 0, last = 0;

  const inside = (o, r) => [clamp(o.x, FRAME[0] + r + 14, FRAME[2] - r - 14), clamp(o.y, FRAME[1] + r + 14, FRAME[3] - r - 14), r];
  const draw = () => {
    const list = b.map(o => inside(o, o.r));
    if (tip.r > 4) list.push(inside(tip, tip.r));
    paths.forEach(p => p.setAttribute('d', windowPath(list, +p.dataset.level)));
  };
  const spring = (o, tx, ty, k, c, dt) => {
    o.vx += ((tx - o.x) * k - o.vx * c) * dt; o.vy += ((ty - o.y) * k - o.vy * c) * dt;
    o.x += o.vx * dt; o.y += o.vy * dt;
    return Math.abs(o.vx) + Math.abs(o.vy) > 1.5 || Math.hypot(tx - o.x, ty - o.y) > .6;
  };
  const gap = (o, p) => Math.hypot(p.x - o.x, p.y - o.y) - o.r;
  const nearest = p => b.reduce((m, o) => (gap(o, p) < gap(m, p) ? o : m));
  const tick = now => {
    const dt = Math.min(.032, (now - last) / 1000 || .016); last = now;
    let busy = false;
    for (const o of b) {
      if (o === held) { busy = spring(o, ptr.x + grip[0], ptr.y + grip[1], 210, 27, dt) || busy; continue; }
      let tx = o.hx, ty = o.hy;
      if (ptr.on && !held) {                                     // bloby se ke kurzoru lehce naklánějí
        const dx = ptr.x - o.hx, dy = ptr.y - o.hy, d = Math.hypot(dx, dy) || 1, pull = Math.min(d / 2, 34 * Math.exp(-d / 420) * (300 / (o.r + 130)));
        tx += dx / d * pull; ty += dy / d * pull;
      }
      busy = spring(o, tx, ty, 46, 9, dt) || busy;
    }
    // výběžek za kurzorem: vyteče z nejbližšího blobu, a když je kurzor moc daleko, zase se do něj vrátí
    const host = nearest(ptr.on ? ptr : tip), g = gap(host, ptr), reach = ptr.on && !held && g < REACH;
    const to = reach ? SIZE * Math.min(1, (REACH - g) / 70) : 0;
    if (reach && tip.r < 4) { const u = Math.min(1, host.r * .7 / (g + host.r)); tip.x = host.x + (ptr.x - host.x) * u; tip.y = host.y + (ptr.y - host.y) * u; tip.vx = tip.vy = 0; }
    if (reach || tip.r > 1) busy = spring(tip, reach ? ptr.x : host.x, reach ? ptr.y : host.y, reach ? 190 : 90, reach ? 24 : 17, dt) || busy;
    tip.r += (to - tip.r) * Math.min(1, dt * (reach ? 11 : 7));
    if (Math.abs(to - tip.r) > .4) busy = true; else tip.r = to;
    draw();
    raf = busy || held ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const locate = () => { const p = new DOMPoint(ptr.cx, ptr.cy).matrixTransform(svg.getScreenCTM().inverse()); ptr.x = p.x; ptr.y = p.y; };
  const at = e => { ptr.cx = e.clientX; ptr.cy = e.clientY; locate(); };
  const grabbable = () => b.filter(o => gap(o, ptr) < o.r * .15).sort((p, q) => p.r - q.r)[0];

  if (!still.matches) {                                          // bloby přitečou z rozptylu a slijí se
    b.forEach((o, i) => { const a = i * 2.4; o.x = 500 + (o.hx - 500) * 1.5 + Math.cos(a) * 90; o.y = 430 + (o.hy - 430) * 1.5 + Math.sin(a) * 90; });
    draw();
    new IntersectionObserver((e, io) => { if (e.some(x => x.isIntersecting)) { io.disconnect(); wake(); } }, { threshold: .15 }).observe(svg);
  }
  const area = svg.closest('section');
  area.addEventListener('pointermove', e => {
    if (!held && e.pointerType !== 'mouse') return;
    at(e); svg.classList.toggle('can-grab', !!grabbable());
    if (still.matches && !held) return;
    ptr.on = e.pointerType === 'mouse'; wake();
  });
  const leave = () => { if (ptr.on) { ptr.on = false; wake(); } };
  area.addEventListener('pointerleave', leave);
  addEventListener('scroll', () => { if (ptr.on) { locate(); wake(); } }, { passive: true });   // stránka ujela pod stojícím kurzorem
  svg.addEventListener('pointerdown', e => {
    at(e);
    const hit = grabbable();
    if (!hit) return;
    held = hit; grip = [hit.x - ptr.x, hit.y - ptr.y];
    svg.setPointerCapture(e.pointerId); svg.classList.add('is-held'); wake();
  });
  const drop = () => { held = null; svg.classList.remove('is-held'); wake(); };
  svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
});

/* ---------- Rozcestník „Co vás k nám přivádí?": kapky přetečou na místo, o které jde ---------- */
const pick = document.querySelector('.pick');
if (pick) {
  const items = [...pick.querySelectorAll('.pick-item')], shots = [...pick.querySelectorAll('.stage img')], path = pick.querySelector('.stage path');
  let now = POSES[items[0].dataset.pose], raf = 0;
  const flow = to => {
    const from = now, t0 = performance.now(); cancelAnimationFrame(raf);
    const step = t => {
      const u = still.matches ? 1 : clamp((t - t0) / 900, 0, 1);
      now = from.map((p, i) => { const e = outQuart(clamp(u * 1.5 - i * .5 / from.length, 0, 1)); return p.map((v, k) => v + (to[i][k] - v) * e); });
      path.setAttribute('d', blob(now, 1150, 1000, 1, 90));
      if (u < 1) raf = requestAnimationFrame(step);
    };
    step(t0);
  };
  items.forEach((it, i) => it.querySelector('button').addEventListener('click', () => {
    items.forEach((x, j) => { x.classList.toggle('is-on', i === j); x.querySelector('button').setAttribute('aria-expanded', i === j); });
    shots.forEach((im, j) => im.classList.toggle('is-on', i === j));
    flow(POSES[it.dataset.pose]);
  }));
}

/* ---------- Ceník: zvýraznění přeteče z řádku na řádek ---------- */
const NS = 'http://www.w3.org/2000/svg';
const underlay = el => {
  const svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
  svg.setAttribute('class', 'flow'); svg.setAttribute('aria-hidden', 'true'); svg.append(path); el.prepend(svg); el.classList.add('has-flow');
  return path;
};
document.querySelectorAll('[data-flowhover]').forEach(box => {
  const path = underlay(box), N = 30, b = Array.from({ length: N }, () => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0 }));
  let goal = null, from = 0, raf = 0, last = 0;
  const tick = now => {
    const dt = Math.min(.032, (now - last) / 1000 || .016); last = now; let busy = false;
    b.forEach((o, i) => {
      const [x, y] = goal.at[i], lag = Math.abs(i / (N - 1) - from), k = 420 - 300 * lag, c = 2 * Math.sqrt(k) * .82;
      o.vx += ((x - o.x) * k - o.vx * c) * dt; o.vy += ((y - o.y) * k - o.vy * c) * dt;
      o.x += o.vx * dt; o.y += o.vy * dt; o.r += ((goal.on ? goal.r : 0) - o.r) * Math.min(1, dt * 14);
      if (Math.abs(o.vx) + Math.abs(o.vy) > 2 || Math.abs(y - o.y) > .5 || Math.abs((goal.on ? goal.r : 0) - o.r) > .2) busy = true;
    });
    const top = Math.min(...b.map(o => o.y)) - 90, h = Math.max(...b.map(o => o.y)) + 90 - top, W = box.offsetWidth;
    path.setAttribute('d', !busy && !goal.on ? '' : blob(b.map(o => [o.x, o.y - top, o.r]), W, h, 1, Math.min(170, W / 7)));
    path.setAttribute('transform', `translate(0 ${top})`);
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const go = (row, e) => {
    const p = box.getBoundingClientRect(), q = row.getBoundingClientRect(), h = q.height, x = q.left - p.left, y = q.top - p.top + h / 2;
    const a = x + h * .31, s = (q.width - h * .62) / (N - 1), fresh = !goal || !goal.on;
    goal = { on: true, r: Math.cbrt(s * h * h / 8) * .97, at: b.map((_, i) => [a + s * i, y]) };
    from = e.clientX ? clamp((e.clientX - q.left) / q.width, 0, 1) : 0;
    if (fresh || still.matches) b.forEach((o, i) => { [o.x, o.y] = goal.at[i]; o.vx = o.vy = 0; if (still.matches) o.r = goal.r; });
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const off = () => { if (goal) { goal.on = false; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } } };
  box.querySelectorAll('[data-row]').forEach(row => {
    row.addEventListener('pointerenter', e => e.pointerType === 'mouse' && go(row, e));
    row.addEventListener('focus', e => row.matches(':focus-visible') && go(row, e));
    row.addEventListener('blur', off);
  });
  box.addEventListener('pointerleave', off);
});

/* ---------- Nemocnice a kluby: bubliny, které se slévají ---------- */
document.querySelectorAll('[data-liquid]').forEach(ul => {
  const path = underlay(ul), lis = [...ul.querySelectorAll('li')], cur = { x: 0, y: 0, r: 0, to: 0 }; let raf = 0, rects = [];
  const draw = () => {
    const balls = rects.flatMap(q => pill(...q));
    if (cur.r > 3) balls.push([cur.x, cur.y, cur.r]);
    path.setAttribute('d', blob(balls, ul.offsetWidth, ul.offsetHeight, 1, Math.min(170, Math.max(60, ul.offsetWidth / 7))));
  };
  const measure = () => { rects = lis.map(li => [li.offsetLeft, li.offsetTop, li.offsetWidth, li.offsetHeight]); draw(); };
  const tick = () => { cur.r += (cur.to - cur.r) * .16; draw(); raf = Math.abs(cur.to - cur.r) > .3 ? requestAnimationFrame(tick) : 0; };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  ul.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || still.matches) return; const p = ul.getBoundingClientRect(); cur.x = e.clientX - p.left; cur.y = e.clientY - p.top; cur.to = 40; wake(); });
  ul.addEventListener('pointerleave', () => { cur.to = 0; wake(); });
  new ResizeObserver(measure).observe(ul); document.fonts.ready.then(measure);
});

/* ---------- Kroky: každý další blob se odlije z předchozího, jak čtete dál ---------- */
const flowSvg = document.querySelector('[data-flow]');
if (flowSvg) {
  const path = flowSvg.querySelector('path'), list = flowSvg.parentElement.querySelectorAll('li');
  let queued = false;
  const update = () => {
    queued = false;
    const box = flowSvg.getBoundingClientRect(), W = box.width, H = box.height, m = Math.min(W * .3, 92);
    const u = still.matches ? 1 : clamp((innerHeight * .82 - box.top) / (H * .92), 0, 1);
    const size = [.8, 1, .88, 1.12], side = W > 120 ? [.26, .72, .24, .66] : [.4, .6, .36, .55];
    const stops = [...list].map((li, i) => { const r = li.getBoundingClientRect(); return [W * side[i], r.top - box.top + r.height / 2, m * size[i]]; });
    const balls = [];
    stops.forEach((s, i) => {
      const e = i ? outQuart(clamp(u * 3.6 - i + .7, 0, 1)) : 1, p = stops[Math.max(0, i - 1)];
      if (!e) return;
      balls.push([p[0] + (s[0] - p[0]) * e, p[1] + (s[1] - p[1]) * e, s[2] * (.35 + .65 * e)]);
      if (i && W > 120) balls.push([p[0] + (s[0] - p[0]) * e * .56 + W * .1 * (i % 2 ? -1 : 1), p[1] + (s[1] - p[1]) * e * .5, m * .24 * e]);
    });
    flowSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    path.setAttribute('d', blob(balls, W, H, 1, 100));
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); document.fonts.ready.then(ask); update();
}

/* ---------- Hlavička a menu ---------- */
const head = document.querySelector('.head'), burger = document.querySelector('.burger');
let y0 = scrollY;
addEventListener('scroll', () => {
  const y = scrollY, h = document.querySelector('.hero')?.offsetHeight || 400;
  if (head.classList.contains('is-open')) return;
  head.classList.toggle('is-float', y > h);
  if (Math.abs(y - y0) > 6) { head.classList.toggle('is-shown', y < y0); y0 = y; }
}, { passive: true });
const menu = on => {
  head.classList.toggle('is-open', on); burger.setAttribute('aria-expanded', on);
  document.documentElement.classList.toggle('no-scroll', on);
};
burger.addEventListener('click', () => menu(!head.classList.contains('is-open')));
addEventListener('keydown', e => { if (e.key === 'Escape' && head.classList.contains('is-open')) { menu(false); burger.focus(); } });
head.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => menu(false)));

/* Kapka pod odkazy: stojí pod aktuální stránkou a přeteče pod odkaz, na který ukazujete */
const links = head.querySelector('nav'), drops = links.querySelectorAll('.drop'), current = links.querySelector('[aria-current]');
let under = null;
const flow = a => {
  const jump = !under;                       // odnikud se kapka neslévá, rovnou se objeví
  under?.classList.remove('is-under'); under = a; a?.classList.add('is-under');
  drops.forEach(d => {
    if (!a) { d.style.opacity = 0; return; }
    if (jump) d.style.transition = 'none';
    d.style.width = `${a.offsetWidth}px`; d.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop}px)`;
    if (jump) { d.offsetWidth; d.style.transition = ''; }
    d.style.opacity = 1;
  });
};
links.classList.add('has-drop');
links.querySelectorAll('a').forEach(a => { a.addEventListener('pointerenter', () => flow(a)); a.addEventListener('focus', () => flow(a)); });
links.addEventListener('pointerleave', () => flow(current));
links.addEventListener('focusout', e => { if (!links.contains(e.relatedTarget)) flow(current); });
const settle = () => { under?.classList.remove('is-under'); under = null; flow(current); };
addEventListener('resize', settle); document.fonts.ready.then(settle);

/* ---------- Mapy se načtou až na kliknutí (do té doby nic neodchází Googlu) ---------- */
document.querySelectorAll('[data-map]').forEach(b => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = b.dataset.map; f.title = b.dataset.title; f.referrerPolicy = 'no-referrer-when-downgrade';
  b.replaceWith(f);
}));
