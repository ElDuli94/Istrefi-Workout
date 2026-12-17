# Istrefi Workout – notater for Claude

Statisk PWA (vanilla JS, ingen build) hostet på GitHub Pages. Brukerdata ligger KUN i IndexedDB på brukerens
iPhone – aldri i repoet. UI-språk: norsk bokmål. Enheter: kg, cm.

## Rollen som personlig trener

Brukeren vil bruke Claude som PT som lager ukesprogrammer. Kontekst (fra oppstart, nov 2026):
- Mål: fettreduksjon / definisjon.
- Oppsett: Startet med 4 dager/uke overkropp/underkropp. Byttet 25.11.2026 til brukerens foretrukne «Korte økter – 5 dager»
  (30 min, 2–3 øvelser per dag, man–fre + gåtur lør, hvile søn). Liker korte, raske økter. Nybegynner.
  Alternativ ved lite tid: «Korte økter – 3 dager».
- Utstyr: fullt treningssenter. Hjemme: kun kroppsvekt + én kettlebell på 2 kg.
- Hjemmetrening (brukerens ønsker): INGEN møbler (ikke dips på stol, roing under bord, sofa/stol/trinn som hjelp),
  INGEN hopp (ikke burpees, hoppknebøy, box jumps), og ikke mountain climbers. Alt skal gjøres på gulvet.
- Fra 06.12.2026: program «Helkropp 3 dager – 10-ukers blokk» (tir/tor/lør, 40–45 min, basisløft + mage).
  Mål og tall avtales i chatten – skriv aldri personlige mål, vekt eller kroppsmål i repoet.
- Tøyer 15 min daglig (fra 05.12.2026) med mål: nå tærne med strake bein og spagat. Program: «Tøying – mot spagat».
- Logger kg, reps og RPE per sett. Kosthold logges i MyFitnessPal; brukeren skriver ev. kalorier/protein/karbo/fett/skritt
  inn i appens sjekkliste selv eller oppgir dem direkte i chatten (ingen automatisk Helse-kobling – valgt bort).

## Kveldsrapport → kode brukeren limer inn

Brukeren sender skjermbilder fra MyFitnessPal/Garmin. Les av tallene og svar med én linje per dag i en kodeblokk:

```
ISTREFI dato=2026-11-25 kcal=1890 protein=172 karbo=160 fett=60 skritt=9512 vekt=84.2 midje=90
ISTREFI dato=2026-11-26 vekt=83.2 fettprosent=22.0 muskel=34.4 bmi=25.7 benmasse=5.4 vann=56.9
```

- Felter (alle valgfrie unntatt `dato`): `kcal`, `protein` (g), `karbo` (g), `fett` (g), `skritt`, `vekt` (kg), `midje` (cm),
  `forbrent` (valgfritt: Garmin «Totalt»). Uten `forbrent` BEREGNER appen forbrenningen selv
  (BMR = snitt av Katch-McArdle [siste vekt/fett%] og Mifflin-St Jeor [alder/høyde/kjønn fra Innstillinger → Profil, kun lokalt]
  × aktivitetsfaktor for jobb [stillesittende 1,1 / lett 1,2 / fysisk 1,35] + skritt × 0,0004 × vekt + 2,5 × vekt × treningstimer)
  og viser underskudd = forbrent − kcal. Brukeren foretrekker beregningen (26.11.2026).
  og fra Garmin-vekta: `fettprosent` (%), `muskel` (kg), `bmi`, `benmasse` (kg), `vann` (%). NB: `fett` = gram fett i kosten, `fettprosent` = kroppsfett.
  Søvn følges ikke lenger (brukerens valg 26.11.2026) – ikke ta med `sovn`.
- Utelat felt du ikke kan lese sikkert. Flere dager = flere linjer.
- Brukeren kopierer og trykker «📋 Lim inn fra Claude» på forsiden. Data lagres kun på telefonen.
- ALDRI legg disse tallene i repoet (det er offentlig).

Hevy: brukeren logger ofte i Hevy og limer økta inn med «📋 Lim inn økt fra Hevy» (Logg-fanen, `js/hevy.js`).
Hevy-navn mappes til ID-er via `ALIAS` + generisk «Navn (Utstyr)»-matching; ukjente blir egne øvelser. Legg nye Hevy-navn i `ALIAS`.

Favorittøvelser: brukeren merker øvelser med ⭐ og limer inn «ISTREFI WORKOUT – FAVORITTØVELSER» (navn + [id]).
Lag da program KUN med de øvelsene (bruk id-ene i lista).

Brukeren limer inn en tekst-eksport av loggen (fra appen) i chatten. Bruk den til å vurdere progresjon
(e1RM, volum, RPE-trend, kroppsvekt) før du lager neste program.

## Levere et program

Enten (a) gi JSON i chatten som brukeren limer inn under Innstillinger → Importer, eller
(b) legg en fil i `programs/<navn>.json`, legg den til i `programs/index.json`, kjør
`node tools/check-programs.mjs` og commit/push. Brukeren henter den via «Hent programmer fra GitHub-repoet».
Ved (b): Pages bygger fra `main`, så filen må til `main` for at appen skal se den.

### Format `istrefi-program/1`

```json
{
  "format": "istrefi-program/1",
  "name": "Upper/Lower – blokk 2",
  "description": "Kort beskrivelse (vises i planen)",
  "weeks": 4,
  "notes": "Coaching-notater. Vises på forsiden. \\n gir linjeskift.",
  "workouts": [
    {
      "key": "upperA",
      "name": "Overkropp A",
      "notes": "Valgfritt",
      "exercises": [
        { "id": "barbell-bench-press", "sets": 4, "reps": "6-8", "rpe": "8", "rest": 150, "notes": "valgfritt" },
        { "name": "Helt Ny Øvelse", "group": "bryst", "equipment": "mc", "type": "w", "sets": 3, "reps": "10-12" }
      ]
    }
  ],
  "schedule": { "mon": ["upperA"], "tue": ["lowerA"], "thu": ["upperB"], "fri": ["lowerB"] }
}
```

- `id` må finnes i `js/exercises.js` (ID = slug av navnet). List alle: `node tools/check-programs.mjs --list`.
- Ukjent øvelse: bruk `name` (+ valgfritt `group`, `equipment`, `type`) – appen lager den som egen øvelse.
- `type`: `w` vekt×reps, `b` kroppsvekt(+kg)×reps, `t` tid (sek), `c` kondisjon (min/km).
- `group`: bryst, rygg, skuldre, biceps, triceps, underarmer, quads, hamstrings, sete, legger, core, helkropp, kondisjon, mobilitet.
- `equipment`: bb, db, cb, mc, bw, kb, bd, sm, ez, tb, ot.
- `schedule`-nøkler: mon…sun (eller man/tir/ons/tor/fre/lør/søn), verdier er `key` fra workouts.
- `reps` og `rpe` er fritekst ("8-10", "AMRAP", "12-15 min").
- Import erstatter ukesplanen og fjerner som standard øktmalene fra forrige importerte program (logg beholdes).
- `"mode": "add"` = tillegg (f.eks. tøyerutine): øktene legges TIL dagene i ukesplanen uten å erstatte noe.
  Vanlig import beholder tillegg som ligger i ukesplanen.
  Re-import av samme navn erstatter forrige versjon av tillegget.
- Illustrasjoner av øvelser: `js/poses.js`. Egne tegninger (`POSES`) for tøyeøvelser; øvrige øvelser kobles via `RULES`
  til ~40 grunnbevegelser (`ARCH`) med utstyr tegnet etter `eq`. Vises i biblioteket, i økta og på øvelsessiden.
  Tidsøvelser (type `t`) har ▶-knapp som teller ned holdet og huker av settet.

## Kodenotater

- Ikke endre navn på eksisterende øvelser i `js/exercises.js` – ID-ene brukes i logg og programmer. Legg til nye linjer i stedet.
- Muskelkart: `js/muscles.js`. Regler per gruppe/navn gir standard; `OVERRIDES` (per øvelses-ID) har forrang. Rett feil der.
- Øk `VERSION` i `sw.js` ved endringer i app-filer (ellers får telefonen gammel cache). Nye JS-filer må inn i `SHELL`.
