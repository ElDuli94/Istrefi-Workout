// Illustrasjoner av øvelser (enkle figurer i SVG) + kort instruks.
// Hver positur er leddpunkter i et 200×140-koordinatsystem (gulv på y=125).
// n = nærmeste arm/bein (mørk), f = fjerneste (lys). hl = segmenter som tøyes (farges).
// Segmentnavn: nThigh, nShin, fThigh, fShin, nUpper, nFore, fUpper, fFore, torso.

const POSES = {
  'cat-cow': {
    cue: 'På alle fire. Pust inn: senk magen og løft blikket (ku). Pust ut: rund ryggen mot taket (katt). Rolig, i takt med pusten.',
    neck: [126, 80], hip: [70, 80], torsoCtrl: [98, 58], head: [139, 90],
    n: { elbow: [127, 102], hand: [128, 123], knee: [72, 122], foot: [40, 123] },
    f: { elbow: [122, 102], hand: [123, 123], knee: [67, 122], foot: [35, 123] },
    hl: ['torso'],
  },
  'standing-forward-fold': {
    cue: 'Stå med føttene i hoftebredde. Bøy fra hofta med lett bøy i knærne, la overkroppen og armene henge. Strekk knærne gradvis mens du puster ut.',
    hip: [86, 60], torsoCtrl: [126, 54], neck: [128, 90], head: [125, 104],
    n: { elbow: [126, 107], hand: [122, 123], knee: [88, 92], foot: [90, 123] },
    f: { elbow: [122, 107], hand: [117, 123], knee: [84, 92], foot: [84, 123] },
    hl: ['nThigh', 'nShin'],
  },
  'seated-forward-fold': {
    cue: 'Sitt med strake bein. Rett ryggen, bøy fram fra hofta (ikke fra ryggen) og strekk hendene mot tærne. Slapp av i nakken.',
    hip: [62, 117], neck: [99, 86], head: [112, 81],
    n: { elbow: [121, 100], hand: [143, 113], knee: [102, 119], foot: [145, 119] },
    f: { elbow: [117, 102], hand: [139, 115], knee: [102, 120], foot: [145, 120] },
    hl: ['nThigh', 'nShin'],
  },
  'hamstring-stretch': {
    cue: 'Sitt med ett bein strakt og det andre bøyd inn mot låret. Bøy fram fra hofta over det strake beinet. Bytt side.',
    hip: [62, 117], neck: [99, 86], head: [112, 81],
    n: { elbow: [121, 100], hand: [142, 113], knee: [102, 119], foot: [145, 119] },
    f: { elbow: [113, 103], hand: [124, 116], knee: [94, 104], foot: [80, 121] },
    hl: ['nThigh', 'nShin'],
  },
  'supine-hamstring-stretch': {
    cue: 'Ligg på ryggen, legg et håndkle rundt foten og løft det strake beinet. Trekk rolig mot deg til du kjenner strekk bak på låret. Bytt side.',
    neck: [62, 117], hip: [108, 117], head: [48, 114],
    n: { elbow: [80, 102], hand: [97, 95], knee: [112, 87], foot: [117, 57] },
    f: { elbow: [76, 108], hand: [94, 99], knee: [141, 118], foot: [172, 118] },
    hl: ['nThigh', 'nShin'],
    extra: '<path d="M97 95 L118 55 M94 99 L117 59" class="prop"/>',
  },
  'hip-flexor-stretch': {
    cue: 'Ett kne i gulvet, den andre foten fram. Hold overkroppen rett, klem setet på kneet bak og skyv hofta fram. Kjenner det foran på hofta. Bytt side.',
    hip: [100, 97], neck: [97, 53], head: [96, 40],
    n: { elbow: [108, 72], hand: [127, 89], knee: [78, 121], foot: [47, 122] },
    f: { elbow: [105, 74], hand: [124, 91], knee: [136, 94], foot: [140, 123] },
    hl: ['nThigh'],
  },
  'half-split': {
    cue: 'Fra knestående: strekk det fremste beinet med hælen i gulvet og tærne opp. Hold ryggen rett og bøy fram fra hofta med hendene i gulvet. Bytt side.',
    hip: [86, 93], neck: [124, 80], head: [137, 84],
    n: { elbow: [126, 101], hand: [125, 122], knee: [118, 108], foot: [151, 120] },
    f: { elbow: [121, 101], hand: [120, 122], knee: [84, 121], foot: [54, 122] },
    hl: ['nThigh', 'nShin'],
  },
  'pigeon-stretch': {
    cue: 'Fra planke: legg det ene kneet fram bak hånden og leggen på skrå. Strekk det andre beinet bakover. Senk hofta, hold ryggen rett. Bytt side.',
    hip: [96, 106], neck: [99, 62], head: [100, 49],
    n: { elbow: [109, 88], hand: [117, 120], knee: [131, 118], foot: [104, 121] },
    f: { elbow: [104, 88], hand: [112, 120], knee: [64, 119], foot: [33, 121] },
    hl: ['nThigh'],
  },
  'butterfly-stretch': {
    view: 'front',
    cue: 'Sitt med fotsålene mot hverandre og knærne ut til siden. Hold i føttene, rett ryggen og la knærne synke. Len deg litt fram for mer strekk.',
    hip: [100, 111], neck: [100, 66], head: [100, 52],
    n: { elbow: [119, 92], hand: [105, 116], knee: [143, 110], foot: [104, 121] },
    f: { elbow: [81, 92], hand: [95, 116], knee: [57, 110], foot: [96, 121] },
    hl: ['nThigh', 'fThigh'],
  },
  'side-lunge-stretch': {
    view: 'front',
    cue: 'Stå bredt. Bøy det ene kneet og sitt ned mot den siden, hold det andre beinet strakt med tærne opp. Hold hælene i gulvet. Bytt side.',
    hip: [82, 98], neck: [84, 55], head: [84, 41],
    n: { elbow: [94, 74], hand: [85, 86], knee: [122, 110], foot: [163, 122] },
    f: { elbow: [72, 74], hand: [82, 86], knee: [56, 96], foot: [58, 123] },
    hl: ['nThigh', 'nShin'],
  },
  'straddle-stretch': {
    view: 'front',
    cue: 'Sitt med beina så bredt du kan, knær og tær mot taket. Rett ryggen og gå fram med hendene i gulvet. Bøy fra hofta, ikke rund ryggen.',
    hip: [100, 117], neck: [100, 78], head: [100, 65],
    n: { elbow: [113, 99], hand: [117, 121], knee: [136, 119], foot: [172, 120] },
    f: { elbow: [87, 99], hand: [83, 121], knee: [64, 119], foot: [28, 120] },
    hl: ['nThigh', 'fThigh'],
  },
  'front-split': {
    cue: 'Fra halv spagat: skli det fremste beinet fram og det bakerste bakover, så langt det går uten smerte. Støtt deg på hendene og hold hofta rett fram. Bytt side.',
    hip: [100, 108], neck: [101, 63], head: [101, 50],
    n: { elbow: [106, 90], hand: [110, 121], knee: [133, 116], foot: [167, 121] },
    f: { elbow: [96, 90], hand: [92, 121], knee: [67, 116], foot: [33, 121] },
    hl: ['nThigh', 'nShin', 'fThigh'],
  },
  'deep-squat-hold': {
    cue: 'Sett deg i dyp knebøy med hælene i gulvet og føttene litt utover. Press knærne ut med albuene og hold brystet oppe.',
    hip: [90, 113], neck: [107, 71], head: [112, 58],
    n: { elbow: [126, 92], hand: [122, 80], knee: [124, 95], foot: [116, 123] },
    f: { elbow: [121, 94], hand: [118, 82], knee: [119, 97], foot: [110, 123] },
    hl: ['nThigh'],
  },
};

const line = (a, b, cls) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${cls}"/>`;

function figure(p) {
  const neck = p.neck, hip = p.hip;
  const c = (seg, side) => (p.hl?.includes(seg) ? 'hl' : side);
  const far = p.view === 'front' ? 'near' : 'far';
  const limb = (s, side, cls) => {
    const L = p[s];
    return line(hip, L.knee, c(s + 'Thigh', cls)) + line(L.knee, L.foot, c(s + 'Shin', cls));
  };
  const arm = (s, cls) => {
    const L = p[s];
    return line(neck, L.elbow, c(s + 'Upper', cls)) + line(L.elbow, L.hand, c(s + 'Fore', cls));
  };
  const torso = p.torsoCtrl
    ? `<path d="M${hip[0]} ${hip[1]} Q${p.torsoCtrl[0]} ${p.torsoCtrl[1]} ${neck[0]} ${neck[1]}" class="${c('torso', 'near')} t"/>`
    : `<line x1="${hip[0]}" y1="${hip[1]}" x2="${neck[0]}" y2="${neck[1]}" class="${c('torso', 'near')} t"/>`;
  return `<line x1="8" y1="126" x2="192" y2="126" class="floor"/>`
    + arm('f', far) + limb('f', 'f', far)
    + torso
    + `<circle cx="${p.head[0]}" cy="${p.head[1]}" r="10" class="headc"/>`
    + limb('n', 'n', 'near') + arm('n', 'near')
    + (p.extra || '');
}

export const hasPose = (id) => !!POSES[id];

export function poseHTML(id, size = 'lg') {
  const p = POSES[id];
  if (!p) return '';
  return `<div class="pose ${size}"><svg viewBox="4 30 192 100" aria-hidden="true">${figure(p)}</svg><p>${p.cue}</p></div>`;
}
