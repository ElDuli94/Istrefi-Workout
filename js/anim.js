// Animerte øvelsesfigurer (SVG + SMIL). Figuren beveger seg mellom to stillinger (start ↔ slutt) i loop.
// Koordinater i 200×146 (viewBox 0 -16 200 146), gulv på y=126.
// Ramme: head, neck, hip, ctrl (valgfri krumning av overkroppen), n*/f* = nærmeste/fjerneste arm og bein.
// hl: grønne (arbeidende) segmenter: nThigh nShin fThigh fShin nUpper nFore fUpper fFore, samt
//     flekker: chest, abs, back, glute, delt.

const KS = '0.45 0 0.55 1';
const W = { torso: 24, thigh: 17, shin: 12, upper: 11, fore: 9, neck: 9 };

const BENCH = (x1, x2, y) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="6" rx="2" class="a-prop"/><line x1="${x1 + 6}" y1="${y + 6}" x2="${x1 + 6}" y2="126" class="a-propl"/><line x1="${x2 - 6}" y1="${y + 6}" x2="${x2 - 6}" y2="126" class="a-propl"/>`;
const RACK = (x, top) => `<line x1="${x}" y1="${top}" x2="${x}" y2="126" class="a-propl"/><line x1="${x - 6}" y1="126" x2="${x + 6}" y2="126" class="a-propl"/>`;
const STACK = (x, top) => `<line x1="${x}" y1="${top}" x2="${x}" y2="126" class="a-frame"/><rect x="${x - 7}" y="${top + 60}" width="14" height="40" rx="2" class="a-stack"/><circle cx="${x - 10}" cy="${top + 2}" r="4" class="a-pulley"/>`;

const EXS = {
  'back-squat': {
    dur: 3.4, hl: ['nThigh', 'fThigh', 'glute'], impl: 'bar', implBehind: true,
    props: RACK(170, 10),
    F: [
      { head: [106, 16], neck: [101, 29], hip: [100, 68], bar: [87, 29],
        nElbow: [88, 46], nHand: [86, 33], nKnee: [103, 96], nFoot: [101, 124] },
      { head: [122, 47], neck: [113, 57], hip: [85, 94], bar: [99, 50],
        nElbow: [97, 70], nHand: [98, 55], nKnee: [122, 98], nFoot: [106, 124] },
    ],
  },
  'barbell-bench-press': {
    dur: 3.2, hl: ['chest', 'delt', 'nUpper', 'nFore'], impl: 'bar',
    props: BENCH(36, 132, 98),
    F: [
      { head: [48, 88], neck: [62, 91], hip: [110, 93], hand: 'n',
        nElbow: [67, 70], nHand: [69, 47], nKnee: [136, 95], nFoot: [144, 124], bar: [69, 47] },
      { head: [48, 88], neck: [62, 91], hip: [110, 93],
        nElbow: [70, 104], nHand: [76, 80], nKnee: [136, 95], nFoot: [144, 124], bar: [76, 80] },
    ],
  },
  'cable-crunch': {
    dur: 3.4, hl: ['abs'], cable: [150, -10],
    props: STACK(160, -12),
    F: [
      { head: [108, 30], neck: [106, 43], hip: [100, 84], ctrl: [102, 64],
        nElbow: [116, 52], nHand: [113, 34], nKnee: [106, 122], nFoot: [72, 123] },
      { head: [139, 104], neck: [139, 91], hip: [100, 84], ctrl: [134, 58],
        nElbow: [128, 103], nHand: [144, 90], nKnee: [106, 122], nFoot: [72, 123] },
    ],
  },
};

// Fjern-siden = nær-siden forskjøvet litt, om ikke annet er oppgitt.
const OFF = [-4, 1];
function pt(F, name) {
  if (F[name]) return F[name];
  if (name[0] === 'f') { const n = F['n' + name.slice(1)]; if (n) return [n[0] + OFF[0], n[1] + OFF[1]]; }
  if (name === 'ctrl') return [(F.hip[0] + F.neck[0]) / 2, (F.hip[1] + F.neck[1]) / 2];
  return null;
}
const fmt = (v) => Math.round(v * 10) / 10;
const anim = (attr, a, b, dur) => (a === b ? '' : `<animate attributeName="${attr}" values="${a};${b};${a}" keyTimes="0;0.5;1" calcMode="spline" keySplines="${KS};${KS}" dur="${dur}s" repeatCount="indefinite"/>`);

function seg(e, p, q, cls, w) {
  const [A, B] = e.F;
  const a0 = pt(A, p), a1 = pt(B, p), b0 = pt(A, q), b1 = pt(B, q);
  const d = e.dur;
  return `<line x1="${fmt(a0[0])}" y1="${fmt(a0[1])}" x2="${fmt(b0[0])}" y2="${fmt(b0[1])}" class="${cls}" stroke-width="${w}">`
    + anim('x1', fmt(a0[0]), fmt(a1[0]), d) + anim('y1', fmt(a0[1]), fmt(a1[1]), d)
    + anim('x2', fmt(b0[0]), fmt(b1[0]), d) + anim('y2', fmt(b0[1]), fmt(b1[1]), d) + '</line>';
}
const quad = (F, t) => {
  const h = pt(F, 'hip'), c = pt(F, 'ctrl'), n = pt(F, 'neck');
  const u = 1 - t;
  return [u * u * h[0] + 2 * u * t * c[0] + t * t * n[0], u * u * h[1] + 2 * u * t * c[1] + t * t * n[1]];
};
function circle(e, f0, f1, r, cls) {
  const d = e.dur;
  return `<circle cx="${fmt(f0[0])}" cy="${fmt(f0[1])}" r="${r}" class="${cls}">`
    + anim('cx', fmt(f0[0]), fmt(f1[0]), d) + anim('cy', fmt(f0[1]), fmt(f1[1]), d) + '</circle>';
}
function torso(e, cls, w) {
  const [A, B] = e.F;
  const path = (F) => { const h = pt(F, 'hip'), c = pt(F, 'ctrl'), n = pt(F, 'neck'); return `M${fmt(h[0])} ${fmt(h[1])} Q${fmt(c[0])} ${fmt(c[1])} ${fmt(n[0])} ${fmt(n[1])}`; };
  const a = path(A), b = path(B);
  return `<path d="${a}" class="${cls}" stroke-width="${w}">${anim('d', a, b, e.dur)}</path>`;
}

function body(e) {
  const hl = new Set(e.hl || []);
  const c = (s, side) => (hl.has(s) ? 'a-hl' : side);
  const limbs = (s, side) => {
    const out = [];
    for (const [a, b, name, w] of [['hip', s + 'Knee', s + 'Thigh', W.thigh], [s + 'Knee', s + 'Foot', s + 'Shin', W.shin]]) {
      out.push(seg(e, a, b, 'a-ol', w + 3), seg(e, a, b, c(name, side), w));
    }
    return out.join('');
  };
  const arms = (s, side) => {
    const out = [];
    for (const [a, b, name, w] of [['neck', s + 'Elbow', s + 'Upper', W.upper], [s + 'Elbow', s + 'Hand', s + 'Fore', W.fore]]) {
      out.push(seg(e, a, b, 'a-ol', w + 3), seg(e, a, b, c(name, side), w));
    }
    return out.join('');
  };
  const [A, B] = e.F;
  const patches = [];
  if (hl.has('chest') || hl.has('back')) patches.push(circle(e, quad(A, 0.8), quad(B, 0.8), 9, 'a-hlp'));
  if (hl.has('abs')) { patches.push(circle(e, quad(A, 0.45), quad(B, 0.45), 9, 'a-hlp'), circle(e, quad(A, 0.2), quad(B, 0.2), 9, 'a-hlp')); }
  if (hl.has('glute')) patches.push(circle(e, pt(A, 'hip'), pt(B, 'hip'), 11, 'a-hlp'));
  if (hl.has('delt')) patches.push(circle(e, pt(A, 'neck'), pt(B, 'neck'), 7, 'a-hlp'));
  return arms('f', 'a-far') + limbs('f', 'a-far')
    + torso(e, 'a-ol', W.torso + 3) + torso(e, 'a-near', W.torso) + patches.join('')
    + seg(e, 'neck', 'head', 'a-near', W.neck)
    + circle(e, pt(A, 'head'), pt(B, 'head'), 11, 'a-head')
    + limbs('n', 'a-near') + arms('n', 'a-near');
}

function implement(e) {
  const [A, B] = e.F;
  if (e.impl === 'bar') return circle(e, A.bar, B.bar, 12, 'a-plate') + circle(e, A.bar, B.bar, 3.5, 'a-hub');
  if (e.cable) {
    const h0 = pt(A, 'nHand'), h1 = pt(B, 'nHand'), d = e.dur;
    return `<line x1="${e.cable[0]}" y1="${e.cable[1]}" x2="${h0[0]}" y2="${h0[1]}" class="a-cable">${anim('x2', h0[0], h1[0], d)}${anim('y2', h0[1], h1[1], d)}</line>`;
  }
  return '';
}

export const hasAnim = (id) => !!EXS[id];

export function animSVG(id, cls = 'anim') {
  const e = EXS[id];
  if (!e) return '';
  const im = implement(e);
  return `<svg class="${cls}" viewBox="0 -16 200 146" aria-hidden="true"><line x1="4" y1="126" x2="196" y2="126" class="a-floor"/>${e.props || ''}${e.implBehind ? im : ''}${body(e)}${e.implBehind ? '' : im}</svg>`;
}
