// Import av økter fra Hevy (teksten du får med «Del» → «Kopier tekst» i Hevy).
//
//   Workout B
//   Thursday, Dec 17, 2026 at 22:06
//
//   Overhead Press (Barbell)
//   Set 1: 20 kg x 6
//   ...
//   @hevyapp
//   https://hevy.com/workout/…
import { S, store, ex, hasEx } from './store.js';
import { EXERCISES, slug } from './exercises.js';
import { uid } from './util.js';

// Hevy-navn (små bokstaver) → øvelses-ID i appen. Generisk matching tar resten.
const ALIAS = {
  'squat (barbell)': 'back-squat',
  'squat (smith machine)': 'smith-machine-squat',
  'front squat (barbell)': 'front-squat',
  'bench press (barbell)': 'barbell-bench-press',
  'bench press (dumbbell)': 'dumbbell-bench-press',
  'bench press (smith machine)': 'smith-machine-bench-press',
  'incline bench press (barbell)': 'incline-barbell-bench-press',
  'incline bench press (dumbbell)': 'incline-dumbbell-press',
  'bicep curl (dumbbell)': 'dumbbell-curl',
  'bicep curl (barbell)': 'barbell-curl',
  'bicep curl (cable)': 'cable-curl',
  'hammer curl (dumbbell)': 'hammer-curl',
  'chest fly (machine)': 'pec-deck',
  'butterfly (pec deck)': 'pec-deck',
  'chest fly (dumbbell)': 'dumbbell-fly',
  'dumbbell row': 'one-arm-dumbbell-row',
  'bent over row (barbell)': 'barbell-row',
  'walking lunge': 'dumbbell-walking-lunge',
  'walking lunge (dumbbell)': 'dumbbell-walking-lunge',
  'lunge (dumbbell)': 'forward-lunge',
  'seated cable row - v grip (cable)': 'seated-cable-row',
  'seated cable row - bar grip': 'seated-cable-row',
  'lateral raise (dumbbell)': 'dumbbell-lateral-raise',
  'lateral raise (cable)': 'cable-lateral-raise',
  'deadlift (barbell)': 'deadlift',
  'romanian deadlift (barbell)': 'romanian-deadlift',
  'romanian deadlift (dumbbell)': 'dumbbell-romanian-deadlift',
  'hip thrust (barbell)': 'barbell-hip-thrust',
  'hip thrust (machine)': 'machine-hip-thrust',
  'leg press (machine)': 'leg-press',
  'leg extension (machine)': 'leg-extension',
  'lying leg curl (machine)': 'lying-leg-curl',
  'seated leg curl (machine)': 'seated-leg-curl',
  'overhead press (barbell)': 'overhead-press',
  'shoulder press (dumbbell)': 'dumbbell-shoulder-press',
  'triceps pushdown': 'triceps-pushdown',
  'triceps rope pushdown': 'rope-pushdown',
  'skullcrusher (barbell)': 'skull-crusher',
  'pull up': 'pull-up',
  'chin up': 'chin-up',
  'push up': 'push-up',
  'cycling': 'stationary-bike',
  'stationary bike': 'stationary-bike',
  'treadmill': 'incline-treadmill-walk',
};
// Utstyr i parentes hos Hevy → prefiks i appens navn + utstyrskode
const EQ = {
  barbell: ['Barbell', 'bb'], dumbbell: ['Dumbbell', 'db'], cable: ['Cable', 'cb'], machine: ['Machine', 'mc'],
  'smith machine': ['Smith Machine', 'sm'], kettlebell: ['Kettlebell', 'kb'], 'ez bar': ['EZ-Bar', 'ez'],
  band: ['Band', 'bd'], 'resistance band': ['Band', 'bd'], bodyweight: ['', 'bw'], 'weighted': ['Weighted', 'bw'],
  'trap bar': ['Trap Bar', 'tb'],
};

const MONTHS = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, mai: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, okt: 9, nov: 10, dec: 11, des: 11,
};

function findId(raw) {
  const name = raw.trim();
  const low = name.toLowerCase();
  const tryId = (id) => (id && hasEx(id) ? id : null);
  const a = ALIAS[low] || ALIAS[low.replace(/\s*\(.*\)\s*$/, '')];
  if (tryId(a)) return a;
  const m = name.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  const base = (m ? m[1] : name).replace(/\s+-\s+.*$/, '').trim();
  const eq = m ? EQ[m[2].toLowerCase()] : null;
  const byName = (n) => {
    const l = n.toLowerCase();
    const x = [...S.custom, ...EXERCISES].find((e) => e.name.toLowerCase() === l);
    return x ? x.id : tryId(slug(n));
  };
  const cands = [];
  if (eq && eq[0]) {
    cands.push(`${eq[0]} ${base}`);
    const w = base.split(' ');
    if (w.length > 1) cands.push([w[0], eq[0], ...w.slice(1)].join(' ')); // «Incline Barbell Bench Press»
  }
  cands.push(base, name);
  for (const c of cands) { const id = byName(c); if (id) return id; }
  return null;
}

async function resolve(raw, kind) {
  const id = findId(raw);
  if (id) return id;
  const cid = 'custom-' + slug(raw);
  if (!hasEx(cid)) {
    const m = raw.match(/\(([^)]*)\)\s*$/);
    const eq = m && EQ[m[1].toLowerCase()];
    await store.putCustom({ id: cid, name: raw.trim(), group: 'annet', eq: eq ? eq[1] : 'ot', type: kind });
  }
  return cid;
}

// «0:45», «1:02:30», «45s», «2min 30s», «1h 5min» → sekunder
function parseTime(t) {
  let m = t.match(/^(\d+):(\d{2})(?::(\d{2}))?$/);
  if (m) return m[3] != null ? +m[1] * 3600 + +m[2] * 60 + +m[3] : +m[1] * 60 + +m[2];
  let sec = 0, hit = false;
  for (const [, n, u] of t.matchAll(/(\d+(?:[.,]\d+)?)\s*(h|t|min|m|s|sek|sec)\b/gi)) {
    hit = true; const v = parseFloat(n.replace(',', '.'));
    sec += /^(h|t)$/i.test(u) ? v * 3600 : /^m/i.test(u) ? v * 60 : v;
  }
  return hit ? Math.round(sec) : null;
}

// Én settlinje (etter «Set 1:») → { kg, reps, sec, km, rpe }
function parseSet(body) {
  const s = {};
  let b = body.trim();
  const rpe = b.match(/@\s*(\d+(?:[.,]\d+)?)\s*rpe/i) || b.match(/rpe\s*(\d+(?:[.,]\d+)?)/i);
  if (rpe) { s.rpe = parseFloat(rpe[1].replace(',', '.')); b = b.replace(rpe[0], '').trim(); }
  const num = (v) => parseFloat(v.replace(',', '.'));
  let m = b.match(/^([+-]?\d+(?:[.,]\d+)?)\s*(kg|lbs?)\s*[x×]\s*(\d+)/i);
  if (m) {
    s.kg = num(m[1]) * (/lb/i.test(m[2]) ? 0.4536 : 1);
    s.kg = Math.round(s.kg * 100) / 100; s.reps = +m[3]; s.signed = /^[+-]/.test(m[1]);
    return s;
  }
  m = b.match(/^(\d+)\s*reps?\b/i);
  if (m) { s.reps = +m[1]; return s; }
  m = b.match(/(\d+(?:[.,]\d+)?)\s*(km|mi|m)\b/i);
  if (m && !/^\d+\s*m(in)?\b/i.test(b.replace(m[0], ''))) {
    const v = num(m[1]); s.km = m[2].toLowerCase() === 'km' ? v : m[2].toLowerCase() === 'mi' ? v * 1.609 : v / 1000;
    s.km = Math.round(s.km * 100) / 100;
    const rest = b.replace(m[0], '').replace(/^[\s\-–,]+/, '').trim();
    const sec = rest ? parseTime(rest) : null; if (sec != null) s.sec = sec;
    return s;
  }
  const kgT = b.match(/^([+-]?\d+(?:[.,]\d+)?)\s*kg\s*[x×-]?\s*(.+)$/i);
  if (kgT) { const sec = parseTime(kgT[2].trim()); if (sec != null) { s.kg = num(kgT[1]); s.sec = sec; return s; } }
  const sec = parseTime(b);
  if (sec != null) { s.sec = sec; return s; }
  return null;
}

function kindOf(sets) {
  if (sets.some((s) => s.km != null)) return 'c';
  if (sets.every((s) => s.reps == null && s.sec != null)) return 't';
  if (sets.some((s) => s.signed) || sets.every((s) => s.kg == null)) return 'b';
  return 'w';
}

function parseDate(line) {
  const l = line.toLowerCase();
  let d = null, mon = null, y = null;
  let m = l.match(/([a-zæøå]{3})[a-zæøå]*\.?\s+(\d{1,2}),?\s+(\d{4})/); // Dec 17, 2026
  if (m && m[1] in MONTHS) { mon = MONTHS[m[1]]; d = +m[2]; y = +m[3]; }
  if (mon == null) {
    m = l.match(/(\d{1,2})\.?\s+([a-zæøå]{3})[a-zæøå]*\.?\s+(\d{4})/); // 17. des. 2026
    if (m && m[2] in MONTHS) { d = +m[1]; mon = MONTHS[m[2]]; y = +m[3]; }
  }
  if (mon == null) return null;
  let h = 12, mi = 0;
  const t = l.match(/(\d{1,2})[:.](\d{2})\s*(am|pm)?/);
  if (t) { h = +t[1]; mi = +t[2]; if (t[3] === 'pm' && h < 12) h += 12; if (t[3] === 'am' && h === 12) h = 0; }
  return new Date(y, mon, d, h, mi).getTime();
}

const SET_RE = /^(set\s*\d+|warm[\s-]*up(?:\s*set)?(?:\s*\d+)?|drop\s*set(?:\s*\d+)?|failure(?:\s*set)?(?:\s*\d+)?)\s*:\s*(.+)$/i;

// Del opp tekst med én eller flere Hevy-økter. Returnerer [{ name, startedAt, exercises:[{ name, sets:[…] }] }]
export function parseHevy(text) {
  const lines = String(text || '').replace(/\r/g, '').split('\n').map((l) => l.trim());
  const blocks = []; let cur = [];
  for (const l of lines) {
    if (/hevy\.com\/workout/i.test(l)) { cur.push(l); blocks.push(cur); cur = []; } else cur.push(l);
  }
  if (cur.some(Boolean)) blocks.push(cur);
  const out = [];
  for (const b of blocks) {
    const ls = b.filter((l) => l && !/^@hevy/i.test(l) && !/hevy\.com/i.test(l));
    const firstSet = ls.findIndex((l) => SET_RE.test(l));
    if (firstSet < 1) continue;
    // Hodet: tittel, dato, ev. beskrivelse – alt før første øvelsesnavn
    const head = ls.slice(0, firstSet - 1);
    let startedAt = null, name = '';
    for (const l of head) {
      const t = parseDate(l);
      if (t != null && startedAt == null) startedAt = t;
      else if (!name) name = l;
    }
    const exercises = []; let e = null;
    for (let i = firstSet - 1; i < ls.length; i++) {
      const l = ls[i];
      const sm = l.match(SET_RE);
      if (sm) {
        const s = parseSet(sm[2]);
        if (s && e) { if (/warm/i.test(sm[1])) s.warmup = true; e.sets.push(s); }
      } else if (ls[i + 1] && (SET_RE.test(ls[i + 1]) || /^notes?:/i.test(ls[i + 1]))) {
        e = { name: l, sets: [] }; exercises.push(e);
      } else if (e && /^notes?:/i.test(l)) {
        e.notes = l.replace(/^notes?:\s*/i, '');
      }
    }
    const ok = exercises.filter((x) => x.sets.length);
    if (ok.length) out.push({ name: name || 'Hevy-økt', startedAt, exercises: ok });
  }
  return out;
}

// Lagre økter i loggen. Returnerer { added, skipped, sessions }
export async function importHevy(text) {
  const ws = parseHevy(text);
  let added = 0, skipped = 0; const sessions = [];
  for (const w of ws) {
    const startedAt = w.startedAt ?? Date.now();
    if (S.sessions.some((s) => s.source === 'hevy' && s.startedAt === startedAt && s.name === w.name)) { skipped++; continue; }
    const exercises = [];
    for (const e of w.exercises) {
      const kind = kindOf(e.sets);
      const exId = await resolve(e.name, kind);
      const type = ex(exId).type;
      const sets = e.sets.map((s) => {
        const o = { done: true };
        if (s.warmup) o.warmup = true;
        if (s.rpe != null) o.rpe = s.rpe;
        if (type === 'c') { if (s.km != null) o.km = s.km; if (s.sec != null) o.min = Math.round(s.sec / 6) / 10; }
        else if (type === 't') { o.sec = s.sec ?? s.reps ?? 0; if (s.kg) o.kg = s.kg; }
        else { if (s.kg != null) o.kg = Math.abs(s.kg); if (s.reps != null) o.reps = s.reps; if (s.reps == null && s.sec != null) o.reps = s.sec; }
        return o;
      });
      exercises.push({ exId, notes: e.notes || '', target: null, sets });
    }
    // Hevy-teksten har ikke varighet: anslå ca. 2,5 min per arbeidssett (maks 90 min).
    const n = exercises.reduce((a, e) => a + e.sets.filter((s) => !s.warmup).length, 0);
    const dur = Math.min(90, Math.max(15, n * 2.5)) * 60000;
    const tpl = S.templates.find((t) => t.name.toLowerCase() === w.name.toLowerCase());
    const sess = {
      id: uid(), templateId: tpl?.id || null, name: w.name, startedAt, finishedAt: startedAt + dur,
      notes: 'Importert fra Hevy (varighet anslått)', tplNotes: '', source: 'hevy', exercises,
    };
    await store.putSession(sess);
    sessions.push(sess); added++;
  }
  return { added, skipped, sessions };
}
