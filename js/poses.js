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

// ---------- Grunnbevegelser (arketyper) for styrke-/kondisjonsøvelser ----------
// Større ramme (viewBox 0 -16 200 146) slik at stående figurer med armene over hodet får plass.
// props: utstyr som tegnes fast (benk, stang, sete). anchor: festepunkt for kabel. implAt: 'hip' = vekten ligger på hofta.
const BENCH = (x1, x2, y) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="6" rx="2" class="propb"/><line x1="${x1 + 6}" y1="${y + 6}" x2="${x1 + 6}" y2="126" class="propl"/><line x1="${x2 - 6}" y1="${y + 6}" x2="${x2 - 6}" y2="126" class="propl"/>`;
const SEAT = (x1, x2, y, back) => BENCH(x1, x2, y) + (back ? `<line x1="${back[0]}" y1="${back[1]}" x2="${back[2]}" y2="${back[3]}" class="propbk"/>` : '');
const BAR = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="propbk"/>`;

const ARCH = {
  benchPress: {
    cue: 'Ligg på benken med føttene i gulvet og skulderbladene samlet. Senk vekten kontrollert mot brystet og press rett opp igjen.',
    head: [50, 89], neck: [63, 92], hip: [110, 94],
    n: { elbow: [66, 73], hand: [68, 52], knee: [136, 96], foot: [144, 124] },
    f: { elbow: [62, 73], hand: [64, 52], knee: [132, 98], foot: [138, 124] },
    props: BENCH(40, 132, 98),
  },
  chestPressSeated: {
    cue: 'Sitt med ryggen mot ryggstøtten. Press håndtakene fram til armene er nesten strake, og før dem kontrollert tilbake.',
    head: [86, 46], neck: [86, 58], hip: [88, 96],
    n: { elbow: [104, 64], hand: [124, 60], knee: [116, 98], foot: [118, 124] },
    f: { elbow: [100, 66], hand: [120, 62], knee: [112, 99], foot: [113, 124] },
    props: SEAT(66, 112, 100, [72, 100, 70, 44]),
  },
  pushUp: {
    cue: 'Hendene litt bredere enn skuldrene, kroppen rett som en planke. Senk brystet mot gulvet og press opp igjen.',
    head: [150, 82], neck: [137, 86], hip: [92, 100],
    n: { elbow: [139, 105], hand: [140, 124], knee: [66, 112], foot: [40, 124] },
    f: { elbow: [135, 105], hand: [135, 124], knee: [62, 112], foot: [36, 124] },
  },
  pike: {
    cue: 'Start i en omvendt V med hofta høyt. Bøy armene og senk hodet mot gulvet mellom hendene, press opp igjen.',
    head: [133, 108], neck: [128, 96], hip: [98, 66],
    n: { elbow: [134, 110], hand: [140, 124], knee: [80, 94], foot: [62, 124] },
    f: { elbow: [130, 110], hand: [135, 124], knee: [76, 94], foot: [57, 124] },
  },
  dip: {
    cue: 'Hold deg oppe med strake armer. Senk kroppen til overarmene er parallelle med gulvet, og press opp igjen.',
    head: [104, 32], neck: [100, 46], hip: [96, 84],
    n: { elbow: [86, 58], hand: [104, 72], knee: [104, 106], foot: [86, 114] },
    f: { elbow: [82, 58], hand: [100, 72], knee: [100, 106], foot: [82, 114] },
    props: BAR(80, 140, 74) + '<line x1="132" y1="74" x2="132" y2="126" class="propl"/>',
  },
  ohp: {
    cue: 'Stå stødig med stram mage. Press vekten rett opp over hodet til armene er strake, og senk kontrollert til skulderhøyde.',
    head: [103, 18], neck: [101, 30], hip: [100, 68],
    n: { elbow: [119, 20], hand: [115, -1], knee: [102, 96], foot: [101, 124] },
    f: { elbow: [115, 21], hand: [111, 0], knee: [98, 96], foot: [96, 124] },
  },
  lateralRaise: {
    view: 'front',
    cue: 'Stå med lett bøy i albuene. Løft armene ut til siden til skulderhøyde, og senk rolig ned igjen.',
    head: [100, 18], neck: [100, 31], hip: [100, 68],
    n: { elbow: [120, 34], hand: [140, 36], knee: [106, 96], foot: [108, 124] },
    f: { elbow: [80, 34], hand: [60, 36], knee: [94, 96], foot: [92, 124] },
  },
  frontRaise: {
    cue: 'Stå rett med stram mage. Løft armene rett fram til skulderhøyde, og senk kontrollert.',
    head: [103, 18], neck: [101, 30], hip: [100, 68],
    n: { elbow: [120, 31], hand: [140, 32], knee: [102, 96], foot: [101, 124] },
    f: { elbow: [116, 33], hand: [136, 34], knee: [98, 96], foot: [96, 124] },
  },
  uprightRow: {
    cue: 'Stå rett og trekk vekten opp langs kroppen med albuene først, til omtrent brysthøyde. Senk kontrollert.',
    head: [103, 18], neck: [101, 30], hip: [100, 68],
    n: { elbow: [122, 30], hand: [112, 42], knee: [102, 96], foot: [101, 124] },
    f: { elbow: [118, 32], hand: [108, 44], knee: [98, 96], foot: [96, 124] },
  },
  facePull: {
    cue: 'Trekk mot ansiktet med albuene høyt og ut til siden. Klem skulderbladene sammen, og slipp kontrollert tilbake.',
    head: [100, 18], neck: [99, 30], hip: [98, 68],
    n: { elbow: [86, 26], hand: [108, 20], knee: [100, 96], foot: [99, 124] },
    f: { elbow: [82, 28], hand: [104, 22], knee: [96, 96], foot: [94, 124] },
    anchor: [184, 20],
  },
  curl: {
    cue: 'Hold albuene inntil kroppen. Bøy armene og løft vekten mot skuldrene, senk helt ned igjen uten å svinge.',
    head: [103, 18], neck: [101, 30], hip: [100, 68],
    n: { elbow: [103, 50], hand: [120, 40], knee: [102, 96], foot: [101, 124] },
    f: { elbow: [99, 51], hand: [116, 42], knee: [98, 96], foot: [96, 124] },
  },
  pushdown: {
    cue: 'Hold albuene inntil kroppen. Press håndtaket ned til armene er strake, og slipp kontrollert opp til 90 grader.',
    head: [103, 18], neck: [101, 30], hip: [100, 68],
    n: { elbow: [106, 50], hand: [122, 64], knee: [102, 96], foot: [101, 124] },
    f: { elbow: [102, 51], hand: [118, 65], knee: [98, 96], foot: [96, 124] },
    anchor: [128, -12],
  },
  overheadExt: {
    cue: 'Hold vekten over hodet med albuene pekende opp. Senk vekten bak hodet ved å bøye albuene, og strekk opp igjen.',
    head: [103, 18], neck: [101, 30], hip: [100, 68],
    n: { elbow: [108, 10], hand: [92, 18], knee: [102, 96], foot: [101, 124] },
    f: { elbow: [104, 10], hand: [88, 19], knee: [98, 96], foot: [96, 124] },
  },
  skullCrusher: {
    cue: 'Ligg på benken med armene rett opp. Bøy kun albuene og senk vekten mot pannen, og strekk opp igjen.',
    head: [50, 89], neck: [63, 92], hip: [110, 94],
    n: { elbow: [66, 72], hand: [52, 76], knee: [136, 96], foot: [144, 124] },
    f: { elbow: [62, 72], hand: [48, 76], knee: [132, 98], foot: [138, 124] },
    props: BENCH(40, 132, 98),
  },
  row: {
    cue: 'Bøy fram fra hofta med rett rygg og lett bøy i knærne. Trekk vekten mot magen med albuene bak, og senk kontrollert.',
    head: [137, 54], neck: [125, 59], hip: [88, 74],
    n: { elbow: [112, 56], hand: [120, 78], knee: [106, 98], foot: [101, 124] },
    f: { elbow: [108, 58], hand: [116, 80], knee: [102, 99], foot: [96, 124] },
  },
  kickback: {
    cue: 'Bøy fram med rett rygg, overarmen inntil kroppen. Strekk armen bakover til den er rett, og bøy kontrollert tilbake.',
    head: [137, 54], neck: [125, 59], hip: [88, 74],
    n: { elbow: [108, 62], hand: [88, 64], knee: [106, 98], foot: [101, 124] },
    f: { elbow: [104, 64], hand: [84, 66], knee: [102, 99], foot: [96, 124] },
  },
  deadlift: {
    cue: 'Stå med vekten tett inntil leggene. Rett rygg, stram mage, og løft ved å strekke hofter og knær samtidig. Senk på samme måte.',
    head: [133, 60], neck: [122, 65], hip: [84, 80],
    n: { elbow: [121, 85], hand: [119, 104], knee: [112, 100], foot: [104, 124] },
    f: { elbow: [117, 86], hand: [115, 105], knee: [108, 101], foot: [99, 124] },
  },
  rdl: {
    cue: 'Lett bøy i knærne. Skyv hofta bakover og senk vekten langs beina med rett rygg til du kjenner strekk bak på låret, og reis deg igjen.',
    head: [136, 62], neck: [124, 65], hip: [84, 70],
    n: { elbow: [123, 82], hand: [122, 99], knee: [104, 96], foot: [100, 124] },
    f: { elbow: [119, 83], hand: [118, 100], knee: [100, 97], foot: [95, 124] },
  },
  squat: {
    cue: 'Føttene i skulderbredde. Sett deg ned og bak som på en stol, knærne følger tærne. Gå så dypt du klarer med rett rygg, og reis deg.',
    head: [116, 46], neck: [112, 58], hip: [99, 94],
    n: { elbow: [100, 64], hand: [108, 55], knee: [126, 100], foot: [110, 124] },
    f: { elbow: [96, 65], hand: [104, 56], knee: [122, 101], foot: [105, 124] },
  },
  lunge: {
    cue: 'Ta et langt steg og senk det bakerste kneet mot gulvet. Fremste kne over foten, overkroppen rett. Press deg opp igjen.',
    head: [104, 42], neck: [103, 54], hip: [102, 92],
    n: { elbow: [105, 74], hand: [106, 94], knee: [128, 96], foot: [130, 124] },
    f: { elbow: [101, 74], hand: [102, 94], knee: [84, 118], foot: [60, 122] },
  },
  legPress: {
    cue: 'Føttene i skulderbredde på platen. Senk platen kontrollert til knærne er rundt 90 grader, og press opp uten å låse knærne helt.',
    head: [60, 57], neck: [67, 69], hip: [90, 100],
    n: { elbow: [82, 90], hand: [92, 104], knee: [114, 78], foot: [140, 90] },
    f: { elbow: [78, 91], hand: [88, 105], knee: [110, 80], foot: [136, 92] },
    props: SEAT(64, 104, 104, [60, 104, 52, 60]) + '<rect x="142" y="66" width="6" height="44" rx="2" class="propb"/>',
  },
  legExtension: {
    cue: 'Sitt godt inntil ryggstøtten. Strekk beina til de er rette, hold et øyeblikk, og senk kontrollert.',
    head: [82, 44], neck: [82, 56], hip: [88, 94],
    n: { elbow: [88, 76], hand: [96, 94], knee: [114, 94], foot: [140, 88] },
    f: { elbow: [84, 77], hand: [92, 95], knee: [110, 95], foot: [136, 89] },
    props: SEAT(66, 112, 98, [70, 98, 68, 46]),
  },
  legCurl: {
    cue: 'Ligg på magen med knærne rett utenfor benken. Bøy knærne og trekk hælene mot setet, og senk kontrollert.',
    head: [44, 90], neck: [56, 93], hip: [96, 95],
    n: { elbow: [46, 104], hand: [38, 98], knee: [124, 95], foot: [128, 68] },
    f: { elbow: [42, 104], hand: [34, 98], knee: [120, 96], foot: [124, 69] },
    props: BENCH(36, 120, 99),
  },
  calfRaise: {
    cue: 'Stå på fremre del av foten. Løft hælene så høyt du kan, hold et øyeblikk, og senk rolig helt ned.',
    head: [103, 14], neck: [101, 26], hip: [100, 64],
    n: { elbow: [106, 46], hand: [110, 66], knee: [102, 92], foot: [102, 116], toe: [113, 124] },
    f: { elbow: [98, 47], hand: [100, 67], knee: [98, 92], foot: [98, 116], toe: [109, 124] },
  },
  hipThrust: {
    cue: 'Skuldrene mot benken, føttene i gulvet. Press hofta opp til kroppen er rett fra skuldre til knær, klem setet, og senk.',
    head: [60, 84], neck: [72, 88], hip: [110, 86],
    n: { elbow: [92, 98], hand: [108, 86], knee: [134, 90], foot: [138, 124] },
    f: { elbow: [88, 99], hand: [104, 87], knee: [130, 91], foot: [133, 124] },
    props: BENCH(40, 80, 92), implAt: 'hip',
  },
  gluteBridge: {
    cue: 'Ligg på ryggen med bøyde knær. Press hofta opp ved å klemme setet, hold et øyeblikk, og senk kontrollert.',
    head: [46, 116], neck: [58, 118], hip: [100, 98],
    n: { elbow: [74, 122], hand: [90, 123], knee: [124, 92], foot: [134, 124] },
    f: { elbow: [70, 122], hand: [86, 123], knee: [120, 93], foot: [129, 124] },
    implAt: 'hip',
  },
  donkeyKick: {
    cue: 'Stå på alle fire. Løft ett bein bakover og opp med bøyd kne, klem setet på toppen, og senk kontrollert. Bytt side.',
    head: [139, 90], neck: [126, 80], hip: [70, 80],
    n: { elbow: [127, 102], hand: [128, 123], knee: [46, 72], foot: [44, 46] },
    f: { elbow: [122, 102], hand: [123, 123], knee: [67, 122], foot: [35, 123] },
  },
  superman: {
    cue: 'Ligg på magen. Løft armer, bryst og bein litt fra gulvet samtidig, hold et par sekunder, og senk rolig.',
    head: [50, 104], neck: [62, 110], hip: [100, 118],
    n: { elbow: [46, 106], hand: [30, 100], knee: [130, 116], foot: [160, 110] },
    f: { elbow: [42, 108], hand: [26, 102], knee: [126, 117], foot: [156, 112] },
  },
  pulldown: {
    cue: 'Sitt med lårene under puten. Trekk stanga ned mot øvre del av brystet med albuene ned og bak, og slipp kontrollert opp.',
    head: [94, 46], neck: [95, 58], hip: [100, 98],
    n: { elbow: [92, 78], hand: [104, 50], knee: [126, 100], foot: [128, 124] },
    f: { elbow: [88, 79], hand: [100, 51], knee: [122, 101], foot: [123, 124] },
    props: SEAT(80, 124, 102), anchor: [104, -14],
  },
  pullUp: {
    cue: 'Heng fra stanga med strake armer. Trekk deg opp til haka er over stanga, og senk kontrollert helt ned.',
    head: [100, 4], neck: [100, 16], hip: [98, 54],
    n: { elbow: [114, 20], hand: [106, -6], knee: [104, 80], foot: [88, 98] },
    f: { elbow: [110, 22], hand: [102, -6], knee: [100, 81], foot: [84, 99] },
    props: BAR(64, 150, -6),
  },
  cableRow: {
    cue: 'Sitt med rett rygg og lett bøy i knærne. Trekk håndtaket mot magen og klem skulderbladene sammen, og strekk armene rolig fram.',
    head: [83, 58], neck: [82, 70], hip: [80, 108],
    n: { elbow: [66, 84], hand: [90, 86], knee: [110, 100], foot: [132, 110] },
    f: { elbow: [62, 85], hand: [86, 87], knee: [106, 101], foot: [128, 111] },
    props: SEAT(60, 100, 112), anchor: [180, 108],
  },
  plank: {
    cue: 'Albuene under skuldrene og kroppen rett fra hode til hæl. Stram mage og sete, og pust rolig.',
    head: [146, 96], neck: [134, 99], hip: [92, 106],
    n: { elbow: [136, 122], hand: [156, 123], knee: [66, 115], foot: [40, 124] },
    f: { elbow: [132, 122], hand: [152, 123], knee: [62, 115], foot: [36, 124] },
  },
  cableCrunch: {
    cue: 'Stå på knærne foran kabelen med tauet ved hodet. Rull overkroppen ned mot knærne ved å stramme magen – hofta står stille. Gå rolig opp igjen.',
    head: [139, 106], neck: [141, 94], hip: [100, 84], torsoCtrl: [134, 58],
    n: { elbow: [128, 104], hand: [144, 92], knee: [108, 122], foot: [74, 123] },
    f: { elbow: [124, 105], hand: [140, 93], knee: [104, 122], foot: [70, 123] },
    anchor: [150, -12],
  },
  inclinePress: {
    cue: '',
    head: [62, 56], neck: [72, 66], hip: [104, 96],
    n: { elbow: [76, 45], hand: [80, 25], knee: [130, 97], foot: [138, 124] },
    f: { elbow: [72, 46], hand: [76, 26], knee: [126, 98], foot: [133, 124] },
    props: '<rect x="98" y="100" width="34" height="6" rx="2" class="propb"/><line x1="100" y1="100" x2="62" y2="58" class="propseat"/><line x1="104" y1="106" x2="104" y2="126" class="propl"/><line x1="126" y1="106" x2="126" y2="126" class="propl"/><line x1="80" y1="80" x2="80" y2="126" class="propl"/>',
  },
  bulgarian: {
    cue: '',
    head: [100, 42], neck: [99, 54], hip: [98, 92],
    n: { elbow: [101, 74], hand: [102, 94], knee: [124, 96], foot: [127, 124] },
    f: { elbow: [97, 74], hand: [98, 94], knee: [78, 112], foot: [50, 94] },
    props: BENCH(26, 62, 96),
  },
  seatedOhp: {
    cue: '',
    head: [88, 44], neck: [87, 56], hip: [88, 96],
    n: { elbow: [104, 44], hand: [102, 22], knee: [116, 98], foot: [118, 124] },
    f: { elbow: [100, 45], hand: [98, 23], knee: [112, 99], foot: [113, 124] },
    props: SEAT(68, 112, 100, [72, 100, 70, 40]),
  },
  assistedPullUp: {
    cue: '',
    head: [99, 4], neck: [100, 16], hip: [98, 56],
    n: { elbow: [114, 18], hand: [108, -4], knee: [106, 92], foot: [80, 96] },
    f: { elbow: [110, 20], hand: [104, -4], knee: [102, 93], foot: [76, 97] },
    props: BAR(80, 154, -4) + '<line x1="150" y1="-4" x2="150" y2="126" class="propl"/><rect x="90" y="96" width="36" height="6" rx="2" class="propb"/><line x1="108" y1="102" x2="108" y2="126" class="propl"/>',
  },
  cableLateral: {
    view: 'front',
    cue: '',
    head: [100, 18], neck: [100, 31], hip: [100, 68],
    n: { elbow: [120, 34], hand: [140, 36], knee: [106, 96], foot: [108, 124] },
    f: { elbow: [86, 50], hand: [90, 66], knee: [94, 96], foot: [92, 124] },
    anchor: [56, 120],
  },
  crunch: {
    cue: 'Ligg på ryggen med bøyde knær. Rull overkroppen opp ved å stramme magen, og senk rolig. Ikke dra i nakken.',
    head: [62, 96], neck: [72, 104], hip: [100, 120], torsoCtrl: [80, 121],
    n: { elbow: [74, 88], hand: [64, 94], knee: [124, 96], foot: [138, 124] },
    f: { elbow: [70, 89], hand: [60, 95], knee: [120, 97], foot: [133, 124] },
  },
  lyingLegRaise: {
    cue: 'Ligg på ryggen med korsryggen presset mot gulvet. Løft beina rolig opp og senk dem sakte uten å svaie i ryggen.',
    head: [44, 116], neck: [56, 118], hip: [100, 118],
    n: { elbow: [72, 122], hand: [88, 123], knee: [112, 92], foot: [122, 66] },
    f: { elbow: [68, 122], hand: [84, 123], knee: [108, 93], foot: [118, 67] },
  },
  hangingLegRaise: {
    cue: 'Heng fra stanga med strake armer. Løft beina opp foran deg ved å stramme magen, og senk kontrollert uten å svinge.',
    head: [110, 20], neck: [101, 26], hip: [100, 64],
    n: { elbow: [102, 8], hand: [100, -6], knee: [126, 66], foot: [152, 68] },
    f: { elbow: [98, 8], hand: [96, -6], knee: [122, 67], foot: [148, 69] },
    props: BAR(64, 150, -6),
  },
  twist: {
    cue: 'Sitt med lent overkropp og føttene løftet eller i gulvet. Vri overkroppen rolig fra side til side med stram mage.',
    head: [74, 76], neck: [80, 87], hip: [100, 118],
    n: { elbow: [92, 100], hand: [102, 96], knee: [122, 98], foot: [140, 106] },
    f: { elbow: [88, 101], hand: [98, 97], knee: [118, 99], foot: [136, 107] },
  },
  carry: {
    cue: 'Stå rett med vekten i hendene langs siden. Stram mage og skuldre, og gå med rolige, kontrollerte steg.',
    head: [103, 18], neck: [101, 30], hip: [100, 68],
    n: { elbow: [107, 50], hand: [111, 70], knee: [102, 96], foot: [101, 124] },
    f: { elbow: [103, 51], hand: [107, 71], knee: [98, 96], foot: [96, 124] },
  },
  swing: {
    cue: 'Skyv hofta bakover med vekten mellom beina, og smell hofta fram så vekten svinger opp til brysthøyde. Kraften kommer fra hofta.',
    head: [103, 18], neck: [101, 30], hip: [98, 68],
    n: { elbow: [118, 38], hand: [138, 42], knee: [104, 96], foot: [101, 124] },
    f: { elbow: [114, 40], hand: [134, 44], knee: [100, 96], foot: [96, 124] },
  },
  run: {
    cue: 'Løp eller gå med oppreist overkropp og rolig, jevn pust. Avslappede skuldre og armer i takt med beina.',
    head: [109, 18], neck: [106, 30], hip: [100, 66],
    n: { elbow: [94, 48], hand: [104, 60], knee: [118, 86], foot: [112, 112] },
    f: { elbow: [114, 46], hand: [124, 36], knee: [92, 92], foot: [74, 104] },
  },
  bike: {
    cue: 'Still setet så knærne er nesten strake i bunnen. Tråkk jevnt med rolig overkropp.',
    head: [137, 40], neck: [127, 47], hip: [94, 70],
    n: { elbow: [138, 60], hand: [148, 62], knee: [116, 86], foot: [108, 110] },
    f: { elbow: [134, 61], hand: [144, 63], knee: [104, 92], foot: [98, 112] },
    props: '<circle cx="66" cy="108" r="17" class="propw"/><circle cx="150" cy="108" r="17" class="propw"/><path d="M66 108 L92 74 L148 64 L150 108 M92 74 L104 108 L66 108" class="propl"/>',
  },
  rowMachine: {
    cue: 'Skyv med beina først, len deg litt bakover og trekk håndtaket mot magen. Gå tilbake i motsatt rekkefølge.',
    head: [72, 62], neck: [77, 74], hip: [90, 112],
    n: { elbow: [64, 92], hand: [88, 88], knee: [114, 92], foot: [132, 112] },
    f: { elbow: [60, 93], hand: [84, 89], knee: [110, 93], foot: [128, 113] },
    props: '<line x1="40" y1="120" x2="172" y2="120" class="propbk"/>', anchor: [176, 104],
  },
};
for (const a of Object.values(ARCH)) a.vb = '0 -16 200 146';

// Kobling øvelse -> grunnbevegelse. [gruppe|null, regex på navn, arketype]. Første treff vinner.
const RULES = [
  [null, /^incline dumbbell (press|fly)$/i, 'inclinePress'],
  [null, /^(incline barbell bench press|smith machine incline press|incline machine press|low-incline dumbbell press)$/i, 'inclinePress'],
  [null, /bulgarian split squat/i, 'bulgarian'],
  [null, /^seated (dumbbell|barbell) shoulder press$|^arnold press$/i, 'seatedOhp'],
  [null, /^assisted pull-up machine$|^assisted dip machine$/i, 'assistedPullUp'],
  [null, /^cable lateral raise$/i, 'cableLateral'],
  [null, /world's greatest|couch/i, 'hip-flexor-stretch'],
  [null, /90-90/i, 'pigeon-stretch'],
  [null, /thoracic/i, 'cat-cow'],
  ['bryst', /dip/i, 'dip'],
  ['bryst', /push-up/i, 'pushUp'],
  ['bryst', /pec deck|machine|hammer strength|cable chest press|crossover|cable fly|seated cable|band chest|svend|plate press/i, 'chestPressSeated'],
  ['bryst', /./, 'benchPress'],
  ['rygg', /deadlift|rack pull/i, 'deadlift'],
  ['rygg', /shrug/i, 'carry'],
  ['rygg', /pull-up|chin-up|muscle-up/i, 'pullUp'],
  ['rygg', /pulldown|pullover|straight-arm/i, 'pulldown'],
  ['rygg', /seated cable|cable row|low row|face-away|machine row|chest-supported machine|hammer strength row|high row|band row/i, 'cableRow'],
  ['rygg', /extension|hyper|superman|jefferson/i, 'superman'],
  ['rygg', /./, 'row'],
  ['skuldre', /face pull|pull-apart|rear delt|reverse pec|y-t-w|external rotation|cuban|dislocates/i, 'facePull'],
  ['skuldre', /upright/i, 'uprightRow'],
  ['skuldre', /lateral|y-raise|lu raise/i, 'lateralRaise'],
  ['skuldre', /front raise/i, 'frontRaise'],
  ['skuldre', /pike|handstand push|wall walk/i, 'pike'],
  ['skuldre', /machine shoulder/i, 'chestPressSeated'],
  ['skuldre', /./, 'ohp'],
  ['biceps', /chin-up/i, 'pullUp'],
  ['biceps', /./, 'curl'],
  ['triceps', /dip/i, 'dip'],
  ['triceps', /push-up/i, 'pushUp'],
  ['triceps', /close-grip|jm press|smith/i, 'benchPress'],
  ['triceps', /skull|tate/i, 'skullCrusher'],
  ['triceps', /overhead/i, 'overheadExt'],
  ['triceps', /kickback/i, 'kickback'],
  ['triceps', /./, 'pushdown'],
  ['underarmer', /hang/i, 'pullUp'],
  ['underarmer', /curl/i, 'curl'],
  ['underarmer', /roller/i, 'frontRaise'],
  ['underarmer', /./, 'carry'],
  ['quads', /extension/i, 'legExtension'],
  ['quads', /leg press/i, 'legPress'],
  ['quads', /lunge|split|step-up/i, 'lunge'],
  ['quads', /./, 'squat'],
  ['hamstrings', /curl|nordic|glute-ham/i, 'legCurl'],
  ['hamstrings', /./, 'rdl'],
  ['sete', /hip thrust/i, 'hipThrust'],
  ['sete', /bridge|frog/i, 'gluteBridge'],
  ['sete', /kickback|donkey|fire hydrant/i, 'donkeyKick'],
  ['sete', /machine/i, 'legExtension'],
  ['sete', /pull-through/i, 'rdl'],
  ['sete', /45-degree/i, 'superman'],
  ['sete', /copenhagen/i, 'plank'],
  ['sete', /sumo deadlift/i, 'deadlift'],
  ['sete', /sumo squat/i, 'squat'],
  ['sete', /lunge|step-down/i, 'lunge'],
  ['sete', /./, 'carry'],
  ['legger', /./, 'calfRaise'],
  ['core', /plank|body saw|stir the pot|ab wheel/i, 'plank'],
  ['core', /mountain/i, 'pushUp'],
  ['core', /bird dog/i, 'donkeyKick'],
  ['core', /hanging|toes-to-bar|captain|l-sit/i, 'hangingLegRaise'],
  ['core', /hollow|dead bug|flutter|lying leg|v-up|jackknife|dragon|windshield/i, 'lyingLegRaise'],
  ['core', /cable crunch|machine crunch/i, 'cableCrunch'],
  ['core', /twist|rotation|woodchopper/i, 'twist'],
  ['core', /pallof/i, 'frontRaise'],
  ['core', /suitcase|side bend/i, 'carry'],
  ['core', /./, 'crunch'],
  ['helkropp', /swing/i, 'swing'],
  ['helkropp', /carry/i, 'carry'],
  ['helkropp', /burpee|bear crawl/i, 'pushUp'],
  ['helkropp', /sled push/i, 'lunge'],
  ['helkropp', /sled pull/i, 'row'],
  ['helkropp', /tire|clean pull/i, 'deadlift'],
  ['helkropp', /battle/i, 'frontRaise'],
  ['helkropp', /./, 'ohp'],
  ['kondisjon', /bike|cycling/i, 'bike'],
  ['kondisjon', /rowing/i, 'rowMachine'],
  ['kondisjon', /skierg/i, 'pulldown'],
  ['kondisjon', /swimming/i, null],
  ['kondisjon', /./, 'run'],
];

const line = (a, b, cls) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${cls}"/>`;

// Utstyr i hendene etter øvelsens utstyrstype.
function implement(p, eq) {
  const spots = p.implAt === 'hip' ? [p.hip] : p.view === 'front' && !p.anchor ? [p.n.hand, p.f.hand] : [p.n.hand];
  const at = (h, f) => spots.map(f).join('');
  switch (eq) {
    case 'bb': case 'sm': case 'tb': return at(0, (h) => `<circle cx="${h[0]}" cy="${h[1]}" r="11" class="plate"/><circle cx="${h[0]}" cy="${h[1]}" r="3" class="hub"/>`);
    case 'ez': return at(0, (h) => `<circle cx="${h[0]}" cy="${h[1]}" r="8" class="plate"/><circle cx="${h[0]}" cy="${h[1]}" r="2.5" class="hub"/>`);
    case 'db': return at(0, (h) => `<rect x="${h[0] - 8}" y="${h[1] - 3}" width="16" height="6" rx="2" class="dbb"/><rect x="${h[0] - 11}" y="${h[1] - 6}" width="5" height="12" rx="1.5" class="dbe"/><rect x="${h[0] + 6}" y="${h[1] - 6}" width="5" height="12" rx="1.5" class="dbe"/>`);
    case 'kb': return at(0, (h) => `<circle cx="${h[0]}" cy="${h[1] + 9}" r="7" class="kbb"/><path d="M${h[0] - 5} ${h[1] + 4} Q${h[0]} ${h[1] - 5} ${h[0] + 5} ${h[1] + 4}" class="kbh"/>`);
    case 'cb': return p.anchor ? `<line x1="${p.n.hand[0]}" y1="${p.n.hand[1]}" x2="${p.anchor[0]}" y2="${p.anchor[1]}" class="cable"/><circle cx="${p.anchor[0]}" cy="${p.anchor[1]}" r="4" class="hub"/>` : '';
    case 'bd': return p.anchor ? `<line x1="${p.n.hand[0]}" y1="${p.n.hand[1]}" x2="${p.anchor[0]}" y2="${p.anchor[1]}" class="prop"/>` : `<line x1="${p.n.hand[0]}" y1="${p.n.hand[1]}" x2="${p.n.foot[0]}" y2="${p.n.foot[1]}" class="prop"/>`;
    default: return '';
  }
}

function figure(p, eq) {
  const neck = p.neck, hip = p.hip;
  const c = (seg, side) => (p.hl?.includes(seg) ? 'hl' : side);
  const far = p.view === 'front' ? 'near' : 'far';
  const limb = (s, cls) => {
    const L = p[s];
    return line(hip, L.knee, c(s + 'Thigh', cls)) + line(L.knee, L.foot, c(s + 'Shin', cls)) + (L.toe ? line(L.foot, L.toe, cls) : '');
  };
  const arm = (s, cls, halo) => {
    const L = p[s];
    return (halo ? line(neck, L.elbow, 'halo') + line(L.elbow, L.hand, 'halo') : '')
      + line(neck, L.elbow, c(s + 'Upper', cls)) + line(L.elbow, L.hand, c(s + 'Fore', cls));
  };
  const torso = p.torsoCtrl
    ? `<path d="M${hip[0]} ${hip[1]} Q${p.torsoCtrl[0]} ${p.torsoCtrl[1]} ${neck[0]} ${neck[1]}" class="${c('torso', 'near')} t"/>`
    : `<line x1="${hip[0]}" y1="${hip[1]}" x2="${neck[0]}" y2="${neck[1]}" class="${c('torso', 'near')} t"/>`;
  return `<line x1="4" y1="126" x2="196" y2="126" class="floor"/>`
    + (p.props || '')
    + arm('f', far) + limb('f', far)
    + torso
    + `<circle cx="${p.head[0]}" cy="${p.head[1]}" r="10" class="headc"/>`
    + limb('n', 'near') + arm('n', 'near', p.view !== 'front')
    + (eq ? implement(p, eq) : '')
    + (p.extra || '');
}

// Presise instrukser for enkeltøvelser (har forrang foran grunnbevegelsens instruks).
const EX_CUES = {
  'back-squat': 'Stanga hviler på øvre del av ryggen, ikke på nakken. Føttene i skulderbredde, sett deg ned og bak med brystet oppe til lårene er minst vannrette, og press opp.',
  'barbell-bench-press': 'Grep litt bredere enn skuldrene, skulderbladene samlet og føttene i gulvet. Senk stanga til nedre del av brystet med albuene ca. 45° ut, og press opp.',
  'lat-pulldown': 'Grep litt bredere enn skuldrene. Len deg litt bakover og trekk stanga ned til øvre del av brystet med albuene ned mot sidene. Slipp kontrollert opp.',
  'dumbbell-romanian-deadlift': 'Manualene foran lårene. Lett bøy i knærne, skyv hofta bakover og senk manualene langs beina til midt på leggen med rett rygg. Reis deg ved å skyve hofta fram.',
  'romanian-deadlift': 'Stanga tett inntil lårene. Lett bøy i knærne, skyv hofta bakover og senk stanga til rett under knærne med rett rygg. Reis deg ved å skyve hofta fram.',
  'cable-lateral-raise': 'Stå sidelengs til kabelen og ta håndtaket med den ytterste hånda. Løft armen ut til siden til skulderhøyde med lett bøy i albuen, og senk rolig. Bytt side.',
  'incline-dumbbell-press': 'Still benken på ca. 30°. Press manualene opp over brystet, og senk dem kontrollert ned til siden av øvre del av brystet.',
  'seated-cable-row': 'Sitt med rett rygg og lett bøy i knærne. Trekk håndtaket mot magen med albuene tett inntil kroppen, klem skulderbladene sammen, og strekk armene rolig fram.',
  'dumbbell-bulgarian-split-squat': 'Bakerste fot på benken, fremste fot et godt steg fram. Senk deg rett ned til fremste lår er nesten vannrett, og press opp med fremste bein. Bytt bein.',
  'face-pull': 'Tauet i ansiktshøyde. Trekk mot ansiktet og del tauet ut til siden med albuene høyt, klem skulderbladene sammen, og slipp kontrollert.',
  'leg-press': 'Føttene i skulderbredde midt på platen. Senk platen til knærne er rundt 90 grader uten at korsryggen løfter seg, og press opp uten å låse knærne.',
  'seated-dumbbell-shoulder-press': 'Sitt med ryggen inntil ryggstøtten. Press manualene fra skulderhøyde rett opp over hodet, og senk kontrollert ned til ørehøyde.',
  'assisted-pull-up-machine': 'Knærne på puten, grip håndtakene. Trekk deg opp til haka er over håndtakene, og senk kontrollert. Mer vekt på maskinen betyr mer hjelp – ta bort litt etter hvert.',
  'barbell-hip-thrust': 'Skuldrene mot benken, stanga over hofta (gjerne med pute). Press hofta opp til kroppen er rett fra skuldre til knær, klem setet, og senk.',
  'dumbbell-curl': 'Stå rett med albuene inntil kroppen. Bøy armene og løft manualene mot skuldrene med håndflatene opp, og senk helt ned uten å svinge.',
  'rope-pushdown': 'Hold tauet med albuene inntil kroppen. Press ned og del tauet ut til siden i bunnen, og slipp kontrollert opp til 90 grader.',
  'deadlift': 'Stanga over midtfoten, tett inntil leggene. Rett rygg, stram mage, og løft ved å strekke hofter og knær samtidig. Senk på samme måte.',
  'overhead-press': 'Stanga foran på skuldrene, stram mage og sete. Press rett opp over hodet til armene er strake, og senk kontrollert til skuldrene.',
  'incline-barbell-bench-press': 'Benken på ca. 30°. Senk stanga til øvre del av brystet med albuene litt inn, og press rett opp.',
  'one-arm-dumbbell-row': 'Støtt hånd og kne på benken, rett rygg. Trekk manualen mot hofta med albuen tett inntil kroppen, og senk kontrollert.',
  'lying-leg-curl': 'Ligg på magen med knærne rett utenfor benken. Bøy knærne og trekk hælene mot setet, og senk kontrollert.',
  'pec-deck': 'Sitt med ryggen mot ryggstøtten og lett bøy i albuene. Før armene sammen foran brystet, klem, og slipp rolig tilbake.',
  'triceps-pushdown': 'Albuene inntil kroppen. Press stanga ned til armene er strake, og slipp kontrollert opp til 90 grader.',
  'hammer-curl': 'Hold manualene med tommelen opp. Bøy armene og løft mot skuldrene uten å svinge, og senk helt ned.',
  'dumbbell-walking-lunge': 'Ta lange steg framover og senk det bakerste kneet mot gulvet. Overkroppen rett, fremste kne over foten.',
  'dumbbell-lateral-raise': 'Lett bøy i albuene. Løft manualene ut til siden til skulderhøyde, og senk rolig ned igjen.',
  'stationary-bike': 'Rolig oppvarming i 5 minutter. Still setet så knærne er nesten strake i bunnen av tråkket.',
};

// Finn positur for en øvelse: egen tegning (tøying) > grunnbevegelse etter regler.
export function poseFor(x) {
  if (!x) return null;
  if (POSES[x.id]) return { p: POSES[x.id], own: true };
  for (const [g, re, key] of RULES) {
    if (g && g !== x.group) continue;
    if (re.test(x.name)) {
      if (!key) return null;
      const p = POSES[key] || ARCH[key];
      return p ? { p, own: !!POSES[key] } : null;
    }
  }
  return null;
}
export const hasPose = (x) => !!poseFor(x);

// Tett utsnitt rundt figuren (brukes til små bilder i lister).
function tightVB(p, ratio) {
  const pts = [p.head, p.neck, p.hip];
  for (const s of ['n', 'f']) for (const k of ['elbow', 'hand', 'knee', 'foot', 'toe']) if (p[s][k]) pts.push(p[s][k]);
  let x0 = Math.min(...pts.map((q) => q[0])) - 14, x1 = Math.max(...pts.map((q) => q[0])) + 14;
  let y0 = Math.min(...pts.map((q) => q[1])) - 14, y1 = 130;
  let w = x1 - x0, h = y1 - y0;
  if (w / h < ratio) { const nw = h * ratio; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / ratio; y0 -= nh - h; h = nh; }
  return `${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
}

export function poseSVG(x, cls = '') {
  const f = poseFor(x);
  if (!f) return '';
  const vb = cls === 'thumb' ? tightVB(f.p, 84 / 62) : f.p.vb || '4 30 192 100';
  return `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${figure(f.p, f.own ? null : x.eq)}</svg>`;
}

export function poseHTML(x, size = 'lg') {
  const f = poseFor(x);
  if (!f) return '';
  return `<div class="pose ${size}">${poseSVG(x)}<p>${EX_CUES[x.id] || f.p.cue}</p></div>`;
}
