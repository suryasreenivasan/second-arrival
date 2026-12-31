/* The look of the invented country: shallows, hills, woods, rivers, a scale bar and north. Drawn once, under everything else. It has no effect on the waves. */
(function (root) {
'use strict';
const RANGES = [[[92, 74], [112, 62], [131, 52], [150, 47]], [[188, 128], [204, 112], [222, 100]], [[190, 62], [206, 70]]], WOODS = [[84, 112, 11], [128, 132, 12], [178, 30, 9], [212, 146, 8], [246, 84, 10], [60, 80, 8], [262, 108, 6], [118, 92, 8]];
const RIVERS = ['M110 68C100 80 92 84 84 92S70 100 57 103', 'M206 116C212 128 206 138 210 146S208 156 206 162', 'M222 104C238 104 244 116 256 118S272 124 279 122', 'M146 52C150 42 146 34 151 27S149 22 151 20'];
root.drawLand = coast => {
  const r = Quake.random(41), n = v => v.toFixed(1), near = (x, y) => Quake.TOWNS.some(t => Math.hypot(t.x - x, t.y - y + 3) < 12), peaks = [], trees = [];
  for (const line of RANGES) for (let i = 0; i + 1 < line.length; i++) for (let k = 0; k < 7; k++) { const f = (k + r() * .8) / 7, x = line[i][0] + (line[i + 1][0] - line[i][0]) * f + (r() - .5) * 15, y = line[i][1] + (line[i + 1][1] - line[i][1]) * f + (r() - .5) * 13; if (!near(x, y)) peaks.push([x, y, 3.2 + r() * 3.4]); }
  for (const [x, y, d] of WOODS) for (let k = 0; k < d * 2.6; k++) { const a = r() * 6.283, q = Math.sqrt(r()) * d, u = x + Math.cos(a) * q * 1.3, v = y + Math.sin(a) * q * .8; if (Quake.onLand(u, v) && !near(u, v)) trees.push([u, v, .9 + r() * .7]); }
  const down = (a, b) => a[1] - b[1];
  return `<g class="ground" aria-hidden="true"><defs><clipPath id="shore"><path d="${coast}"/></clipPath></defs>${[34, 22, 11].map(w => `<path class="shallow" stroke-width="${w}" d="${coast}"/>`).join('')}<path class="land" d="${coast}"/><g clip-path="url(#shore)"><path class="beach" d="${coast}"/>${RIVERS.map(d => `<path class="river" d="${d}"/>`).join('')}</g>`
    + trees.sort(down).map(([x, y, s]) => `<circle class="tree" cx="${n(x)}" cy="${n(y)}" r="${n(s)}"/>`).join('') + peaks.sort(down).map(([x, y, s]) => `<path class="hill" d="M${n(x - s)} ${n(y)}L${n(x)} ${n(y - s * 1.15)}L${n(x + s)} ${n(y)}Z"/><path class="shade" d="M${n(x)} ${n(y - s * 1.15)}L${n(x + s)} ${n(y)}L${n(x + s * .15)} ${n(y)}Z"/>`).join('')
    + `<g class="key"><path d="M8 181v3h50v-3M33 184v-2"/><text x="33" y="179">50 km</text><path d="M288 184v-13M285 175l3-5 3 5"/><text x="288" y="167">N</text></g></g><g id="over"></g>`;
};
})(typeof self !== 'undefined' ? self : globalThis);
