---
name: Fagkroken
description: Oppsummering, hjelpemidler og øving for IT1 og IT2, som en ryddig kladdebok med ruter.
colors:
  ark: "#ffffff"
  ark-rute: "#f5f7fb"
  rute: "#e1e7f0"
  flate: "#f1f4f8"
  blekk: "#1e2430"
  blekk-dempet: "#535c6a"
  penn: "#23408e"
  penn-sterk: "#18306f"
  penn-svak: "#e7ecf8"
  marg: "#c4544d"
  strek: "#cdd4de"
  strek-tydelig: "#6b7484"
  kode-bunn: "#ffffff"
  kode-tekst: "#1f1f1f"
  linjenummer: "#6e7681"
  riktig: "#1f6b3a"
  riktig-svak: "#e5f2e9"
  feil: "#a3352f"
  feil-svak: "#f8e8e7"
typography:
  h1:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.5rem + 2.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  h3:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.15
  tekst:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  litt-liten:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  liten:
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  kode:
    fontFamily: "'JetBrains Mono', Consolas, ui-monospace, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'liga' 0, 'calt' 0"
rounded:
  hjorne-rute: "1px"
  hjorne: "4px"
  hjorne-stor: "6px"
  hjorne-pille: "999px"
spacing:
  rom-1: "0.25rem"
  rom-2: "0.5rem"
  rom-3: "0.75rem"
  rom-4: "1rem"
  rom-5: "1.5rem"
  rom-6: "2rem"
  rom-7: "3rem"
  rom-8: "4rem"
components:
  knapp:
    backgroundColor: "{colors.ark}"
    textColor: "{colors.penn}"
    typography: "{typography.litt-liten}"
    rounded: "{rounded.hjorne}"
    padding: "0 1rem"
    height: "2.75rem"
  knapp-hover:
    backgroundColor: "{colors.penn-svak}"
    textColor: "{colors.penn}"
  quiz-alternativ:
    backgroundColor: "{colors.ark}"
    textColor: "{colors.blekk}"
    rounded: "{rounded.hjorne-stor}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  quiz-alternativ-valgt:
    backgroundColor: "{colors.penn-svak}"
  quiz-alternativ-riktig:
    backgroundColor: "{colors.riktig-svak}"
  quiz-alternativ-feil:
    backgroundColor: "{colors.feil-svak}"
  svar-riktig:
    backgroundColor: "{colors.riktig-svak}"
    textColor: "{colors.riktig}"
    rounded: "{rounded.hjorne-stor}"
    padding: "0.75rem 1rem"
  svar-feil:
    backgroundColor: "{colors.feil-svak}"
    textColor: "{colors.feil}"
    rounded: "{rounded.hjorne-stor}"
    padding: "0.75rem 1rem"
  kodeblokk:
    backgroundColor: "{colors.kode-bunn}"
    textColor: "{colors.kode-tekst}"
    typography: "{typography.kode}"
    rounded: "{rounded.hjorne-stor}"
    padding: "1rem 1rem 1rem 0.75rem"
  kodeblokk-verktoy:
    backgroundColor: "{colors.ark-rute}"
    textColor: "{colors.blekk-dempet}"
    typography: "{typography.liten}"
  utskrift:
    backgroundColor: "{colors.flate}"
    textColor: "{colors.blekk}"
    typography: "{typography.kode}"
    rounded: "{rounded.hjorne-stor}"
    padding: "1rem"
  utkast:
    backgroundColor: "{colors.ark}"
    textColor: "{colors.blekk}"
    typography: "{typography.litt-liten}"
    rounded: "{rounded.hjorne-stor}"
    padding: "0.75rem 1rem"
  linjert-lenke:
    textColor: "{colors.blekk}"
  linjert-lenke-hover:
    textColor: "{colors.penn}"
  marg-lenke-her:
    backgroundColor: "{colors.penn-svak}"
    textColor: "{colors.penn}"
    rounded: "{rounded.hjorne}"
    padding: "0.5rem 0.75rem"
  bla-lenke:
    backgroundColor: "{colors.ark}"
    rounded: "{rounded.hjorne-stor}"
    padding: "0.75rem 1rem"
  bla-lenke-hover:
    backgroundColor: "{colors.penn-svak}"
---

# Design System: Fagkroken

## Overview

**Creative North Star: "Rutearket"**

Fagkroken er en ryddig kladdebok. Rammen er rutearket eleven kjenner fra matte og IT, mens lesekolonnen er ren og hvit. Ruter står bare i toppfeltet, i verktøylinja på kodelappene og i bunnen, aldri bak brødtekst. En tynn, dempet rød marglinje går sammenhengende fra toppen til bunnen og skiller margen fra teksten. Blå penn er eneste aksent.

Kode står på hvite lapper som er «limt inn» på arket, med fargene fra standardtemaet i VS Code (light-plus og dark-plus via Shiki). Status vises med form, ikon og tekst, aldri med farge alene. Siden er rolig: bevegelse er et valg i menyen med tre nivåer, og lyd er av til eleven slår den på.

Mørk modus følger maskinen og kan overstyres i menyen (`data-tema`). Arket blir mørk skifer med svake ruter, og den blå pennen lysner. Siden avviser den vanlige dokumentasjonssiden med grå sidemeny og blå lenker overalt.

**Key Characteristics:**
- Hvitt ark, ruter bare i rammen, rød marglinje gjennom hele siden.
- Blå penn til overskrifter, lenker, knapper og «her er du». Ingen andre aksentfarger.
- Lenker i lister er blekkfarget (blå ved pekerhover), så de skiller seg fra de blå overskriftene.
- Kodelapper i VS Code-farger, uten ligaturer.
- Stiplet ramme betyr alltid «ikke kvalitetssikret».
- Tegnede SVG-ikoner med strek, aldri tegn som ikoner.

## Colors

Én fast, kjølig palett: blekk og blå penn på hvitt ark, med dempet rødt bare i marglinja. Alle farger er `light-dark()`-par i `src/styles/tokens.css`. Frontmatter viser lys modus, og mørk verdi står i parentes under.

### Primary
- **Blå penn** (`--penn`, #23408e, mørk #a3b8f2): overskrifter h1 og h2, lenker i tekst, knapper, fokusring, valgt underemne, fremdriftslinje.
- **Sterk penn** (`--penn-sterk`, #18306f, mørk #c4d2f7): lenker ved pekerhover.
- **Svak penn** (`--penn-svak`, #e7ecf8, mørk #232c42): bakgrunn for valgt element, pekerhover på knapper og markering av tekst.

### Secondary
- **Marglinje** (`--marg`, #c4544d, mørk #b4605a): bare den røde marglinja (med 60 % dekkevne) og topplinja på flippkortene. Pynt som aldri bærer informasjon.

### Neutral
- **Ark** (`--ark`, #ffffff, mørk #161a22): bakgrunnen for all tekst.
- **Ark med ruter** (`--ark-rute`, #f5f7fb, mørk #1a1f29): bunnen i toppfeltet, bunnfeltet og verktøylinja på kodelappene.
- **Rute** (`--rute`, #e1e7f0, mørk #262d3a): rutelinjene og linjene i linjerte lister.
- **Flate** (`--flate`, #f1f4f8, mørk #1e2430): rolige flater som utskriftsbokser og `code` i tekst.
- **Blekk** (`--blekk`, #1e2430, mørk #e6e9ef): brødtekst og lenker i lister.
- **Dempet blekk** (`--blekk-dempet`, #535c6a, mørk #a7b0be): hjelpetekst, brødsmulesti, «ikke klar».
- **Strek** (`--strek`, #cdd4de, mørk #353d4c): tynne skillelinjer og rammer.
- **Tydelig strek** (`--strek-tydelig`, #6b7484, mørk #8a93a3): rammer på felt og svaralternativer (minst 3:1).
- **Kodebunn og kodetekst** (`--kode-bunn` #ffffff / mørk #1f1f1f, `--kode-tekst` #1f1f1f / mørk #d4d4d4): som editoren i VS Code. `--linjenummer` (#6e7681, mørk #8b949e).

### Riktig og feil
- **Riktig** (`--riktig`, #1f6b3a, mørk #86d3a0) med `--riktig-svak` som bakgrunn.
- **Feil** (`--feil`, #a3352f, mørk #f1a59f) med `--feil-svak` som bakgrunn.

### Named Rules
**The Én penn Rule.** Blå penn er eneste aksent. Ingen ny farge per side, emne eller fag.

**The Ruter i rammen Rule.** Rutemønsteret står bare i rammen (toppfelt, bunn, verktøylinjer). Aldri bak brødtekst.

**The Aldri bare farge Rule.** Riktig og feil har alltid ikon, ramme og tekst («Riktig», «Ditt svar»). Fargen er dempet og alene betyr den ingenting.

## Typography

**Tekstskrift:** Atkinson Hyperlegible Next (`--skrift-tekst`), med system-ui som reserve. Lexend kan velges i menyen (`data-skrift="lexend"`). Begge ligger i repoet. Valgt for lesere med lesevansker og for projektor.

**Kodeskrift:** JetBrains Mono (`--skrift-kode`). Cascadia Mono og Source Code Pro kan velges (`data-kodeskrift`). Ligaturer er slått av, så `<=` ser ut som det eleven skal skrive.

### Hierarchy
- **H1** (700, `--str-h1` flytende 2,125–3,25rem, linjehøyde 1,15, -0,02em): sidetittel i toppfeltet, blå penn.
- **H2** (700, 1,625rem, -0,01em): seksjoner, blå penn, med 3rem luft over.
- **H3** (700, 1,25rem): underseksjoner og quizspørsmål, blekk.
- **Tekst** (400, 1,125rem = 18 px, linjehøyde 1,65, lesebredde 66ch): brødtekst.
- **Litt liten** (1rem, 600 i knapper og menyen): knapper, menyen, brødsmulesti, margen.
- **Liten** (0,875rem): hjelpetekst, verktøylinja på kodelappene, bunnfeltet.
- **Kode** (0,9375rem, 0,875rem under 40rem, linjehøyde 1,6, tabulator 4).

## Layout

Mobil først. Hver rad (`.rad`) er et rutenett med to kolonner: marg (`--marg-bredde`) og innhold, med `--marg-mellomrom` mellom. Alle rader har samme kolonner, så marglinja går sammenhengende fra toppen til bunnen. Største sidebredde er 80rem.

- Under 40rem: ingen marg, luft mot kanten 1rem, marglinja står helt til venstre.
- Fra 40rem: luft mot kanten 2rem. Forrige/neste står i to kolonner.
- Fra 48rem: lange emnelister kan stå i to spalter.
- Fra 64rem: margen er 13rem og viser underemnene, klistret og høyrestilt. Under 64rem står underemnene under teksten, med en snarvei øverst.

Avstander kommer fra `--rom-1` til `--rom-8` (0,25–4rem). Toppfeltet bruker rutestørrelse 22px. Trykkflater er minst 44 px (`--trykkflate`).

## Elevation & Depth

Arket er flatt. Det eneste som løfter seg, er det som er «limt på» arket: kodelapper, flippkort og den åpne menyen. Utskriftsbokser ligger flatt på `--flate`.

**Shadow Vocabulary**
- `--skygge-lapp` (`0 1px 2px var(--skygge-farge), 0 6px 16px -6px var(--skygge-farge)`): kodelapper, flippkort, åpen meny.
- Mobillinja med varianter på lekeplassen: `0 -4px 16px -8px var(--skygge-farge)`.

**The Limt inn Rule.** Bare lapper som ligger oppå arket, får skygge. Flater som tilhører arket, har bare tynn strek.

## Shapes

Små, rolige hjørner: `--hjorne` (4px) på knapper, `code` i tekst og fokusring, `--hjorne-stor` (6px) på lapper, kort og bokser. Rammer er `--strek-bredde` (1px) i `--strek`. Felt som kan velges, har `--strek-tykk` (1,5px) i `--strek-tydelig`, og valgt eller riktig/feil får `--strek-tykkere` (2,5px). Små merker («kommer») og fremdriftslinja er pilleformet (`--hjorne-pille`). Andre tokens for størrelser: `--str-bitte` (0,8125rem, små merker), `--str-kode-liten` (0,875rem, kode på mobil), og linjehøydene `--linjehoyde-kompakt` (1,4), `--linjehoyde-middels` (1,5) og `--linjehoyde-kode` (1,6).

**The Stiplet betyr utkast Rule.** Stiplet ramme brukes bare på merket for innhold som ikke er kvalitetssikret (`.utkast`), sammen med ikon og tekst.

Ikoner er tegnede SVG-er (`.ikon`): 1,25em, strek 2, runde ender, `currentColor`.

## Components

### Knapper
Hvite med blå penn, som en penneramme. `.knapp` og `.meny-knapp`: 1,5px ramme i `--penn`, høyde 44 px, 600 vekt. Pekerhover og åpen meny gir `--penn-svak`. Trykk gir 1px ned (nivå B) eller skalering 0,95 (nivå C). Fokus er 3px `--penn` med 2px avstand.

### Kodelapp
En hvit lapp limt inn på arket. Verktøylinja står over koden på `--ark-rute` med kodevelger og kopier-knapp (tekstknapper i blå penn). Linjenummer i `--linjenummer`. Kode som er bredere enn skjermen, tones ut mot høyre til eleven har rullet til enden. Utskrift (språket «text») har ingen linjenummer, ingen skygge og ligger på `--flate`.

### Navigasjon
- **Toppfelt** med ruter: «Fagkroken» i blå penn og menyknapp på én linje, så brødsmulesti, tittel og utkastmerke.
- **Meny**: lapp med skygge som legger seg over siden. Uten JavaScript vises menyen alltid.
- **Margen**: underemnene, blekkfarget. «Her er du» er markert som med tusj: `--penn-svak`, blå og fet.
- **Linjerte lister**: emner som linjer i en skrivebok, med linjer i `--rute`. Lenkene er blekk og blir blå med understrek ved pekerhover.
- **Forrige og neste**: rammer i `--strek` som får blå ramme og `--penn-svak` ved pekerhover, med SVG-piler.

### Quiz
Svaralternativer er felt med 1,5px `--strek-tydelig`. Valgt gir blå ramme og `--penn-svak`. Etter svar får riktig alternativ grønn ramme og teksten «Riktig», og et feil valg får rød ramme og teksten «Ditt svar». Tilbakemeldingen har ikon (hake eller kryss), fet «Riktig!» eller «Ikke helt.» og forklaring eller hint i blekk.

### Flippkort
Et kartotekkort: hvitt med rød topplinje, og linjer på baksiden. Snus med 3D-rotasjon i nivå B og C, og byttes uten bevegelse i nivå A. Fremdriftslinja er blå penn.

### Variantvelger (lekeplassen)
Kort med radioknapp. På PC står den i margen. Under 64rem står den som fast linje nederst med A, B og C ved siden av hverandre.

### Bevegelse
Nivået settes som `data-bevegelse` på `<html>`: `a` (rolig, ingen bevegelse), `b` (middels, standard fra `src/lib/standardvalg.ts`) og `c` (livlig, med sprett). Ber maskinen om mindre bevegelse, brukes `a` til eleven velger selv. Alt som betyr noe, vises også i nivå A.

### Begreper i margen

På underemnesidene står godkjente begreper i høyre marg (`.notater`): begreper for emnet, og godkjente begreper som står i teksten. Begrepet står i `--penn` med fet skrift, og forklaringen står i `--blekk-dempet` under. Det er ingen strek på siden. På PC følger lista med når siden rulles. På mobil står den under teksten, foran lista over underemner.

## Do's and Don'ts

### Do:
- **Do** hent alle farger, størrelser og avstander fra `src/styles/tokens.css`.
- **Do** bruk `--penn` (#23408e) som eneste aksent, og `--blekk` på lenker i lister.
- **Do** vis riktig og feil med ikon, ramme og tekst i tillegg til `--riktig` og `--feil`.
- **Do** legg kode på kodelapp med `--kode-bunn`, 1px `--strek` og `--skygge-lapp`, uten ligaturer.
- **Do** bruk tegnede SVG-ikoner med klassen `.ikon`.
- **Do** gi alle trykkflater minst `--trykkflate` (44 px) og fokusring på 3px `--penn`.
- **Do** la bevegelse styres av `data-bevegelse`, og sørg for at nivå A viser alt uten bevegelse.

### Don't:
- **Don't** legg ruter bak brødtekst.
- **Don't** innfør nye farger per side, emne eller fag.
- **Don't** bruk stiplet ramme til noe annet enn «ikke kvalitetssikret».
- **Don't** la `--marg` bære informasjon. Den er bare marglinja.
- **Don't** bruk tegn eller emoji som ikoner.
- **Don't** gi skygge til flater som tilhører arket.
- **Don't** slå på lyd uten at eleven har valgt det.
