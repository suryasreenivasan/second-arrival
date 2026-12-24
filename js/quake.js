/* The ground: two kinds of wave crossing an invented country at steady speeds. Distances in km, times in seconds. No page needed. */
(function (root) {
'use strict';
const P = 6, S = 3.5, PER = 1 / (1 / S - 1 / P), W = 300, H = 190;                       // km a second; km of distance for each second of gap; size of the map
const TOWNS = [['Alder Point', 62, 48], ['Brack', 236, 40], ['Cold Harbour', 252, 142], ['Dunmere', 96, 150], ['Eastle', 160, 92]].map(([name, x, y]) => ({ name, x, y, letter: name[0] }));
const LAND = [[24, 62], [38, 34], [70, 22], [104, 30], [132, 16], [170, 24], [204, 14], [248, 20], [276, 44], [270, 74], [284, 104], [272, 142], [250, 166], [212, 160], [186, 176], [150, 164], [112, 178], [74, 168], [52, 140], [60, 112], [34, 96]];
function random(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), gap = km => km / PER, onLand = (x, y) => { let c = false; for (let i = 0, j = LAND.length - 1; i < LAND.length; j = i++) if (LAND[i][1] > y !== LAND[j][1] > y && x < (LAND[j][0] - LAND[i][0]) * (y - LAND[i][1]) / (LAND[j][1] - LAND[i][1]) + LAND[i][0]) c = !c; return c; };
/* A made-up seismograph line: faint noise, then a quick small shake (P), then a slower big one (S). `lead` is where P falls on the paper. */
function trace(seed, km, lead, span, rate = 20) {
  const r = random(seed), n = Math.round(span * rate), o = new Float32Array(n), p = lead, s = lead + gap(km), f1 = 2.6 + r(), f2 = 1.1 + r() * .5, a = r() * 6, b = r() * 6; let slow = 0;
  for (let i = 0; i < n; i++) { const t = i / rate; slow = slow * .8 + (r() - .5) * .05; let v = slow + (r() - .5) * .035; if (t >= p) { const u = t - p; v += .26 * Math.min(1, u * 5 + .4) * (.35 + .65 * Math.exp(-u / 5)) * Math.sin(6.283 * f1 * u + a) * (.7 + .3 * r()); } if (t >= s) { const u = t - s; v += Math.min(1, u * 3 + .5) * (.12 + .88 * Math.exp(-u / 8)) * Math.sin(6.283 * f2 * u + b) * (.8 + .2 * r()); } o[i] = v; } return { line: o, p, s, rate };
}
/* Where do the distances agree best? A plain search, used to check that the puzzles can be solved. */
function locate(st, km) { let best = 1e9, at = null; const cost = (x, y) => st.reduce((t, s, i) => t + (Math.hypot(s.x - x, s.y - y) - km[i]) ** 2, 0); for (let step = 8, cx = W / 2, cy = H / 2, rx = W / 2, ry = H / 2; step > .1; step /= 4) { for (let x = cx - rx; x <= cx + rx; x += step) for (let y = cy - ry; y <= cy + ry; y += step) { const c = cost(x, y); if (c < best) { best = c; at = { x, y }; } } cx = at.x; cy = at.y; rx = ry = step * 2; } return at; }
/* A quake that three given towns can find: on the map, not too close to a town, gaps that fit on the paper. */
function fresh(rnd, st) { for (let k = 0; k < 4000; k++) { const q = { x: 20 + rnd() * (W - 40), y: 16 + rnd() * (H - 32) }; if (onLand(q.x, q.y) && st.every(s => { const d = far(s, q); return d > 34 && d < 225; })) return q; } return { x: 150, y: 120 }; }
const cross = (a, ra, b, rb) => { const d = far(a, b), m = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ra * ra - m * m)), x = a.x + (b.x - a.x) * m / d, y = a.y + (b.y - a.y) * m / d; return [{ x: x + h * (b.y - a.y) / d, y: y - h * (b.x - a.x) / d }, { x: x - h * (b.y - a.y) / d, y: y + h * (b.x - a.x) / d }]; };
root.Quake = { P, S, PER, W, H, TOWNS, LAND, random, far, gap, trace, locate, fresh, cross, onLand };
})(typeof self !== 'undefined' ? self : globalThis);
