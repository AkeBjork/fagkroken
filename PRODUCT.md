# Product

<!-- impeccable:product-schema 1 -->

<!-- Overskriftene er på engelsk fordi designverktøyet Impeccable leser dem. Innholdet er på norsk. -->

## Platform

web

## Users

Elever i Informasjonsteknologi 1 (HTML, CSS, JavaScript) og Informasjonsteknologi 2 (Python) på videregående, 17–19 år. Nivået er lagt etter lærerens egne elever, men siden er åpen for alle.

Når de bruker siden:

- **I timen på PC**, ofte ved siden av VS Code, for å forstå et emne eller øve.
- **Hjemme, mest på PC**, men mobil skal fungere godt. Quiz og flippkort er naturlige å bruke på mobil.
- **Før prøver og eksamen**, til konsentrert repetisjon.
- **Læreren viser siden på storskjerm** i undervisningen.

Andre lesere: læreren, som skriver og godkjenner innholdet.

## Product Purpose

Fagkroken samler oppsummering, hjelpemidler og øving for IT1 og IT2 på ett sted. Det viktigste eleven skal få gjort:

1. **Forstå et emne**, steg for steg, med korte forklaringer og kodeeksempler.
2. **Øve**: quiz, flippkort og oppgaver med løsningsforslag.

Oppslag og eksamensforberedelse kommer i tillegg. Siden lykkes når elevene velger den selv for å forstå og øve, og når læreren kan vise den i timen.

## Positioning

- Ordnet etter emner, ikke etter lærebokas kapitler, med et valg for å vise emnene i lærebokas rekkefølge.
- Felles emner (variabler, løkker …) viser JavaScript og Python side om side. Fagvelgeren viser IT1, IT2 eller begge.
- Kodevelgeren viser hvert kodeeksempel med norske eller engelske navn og camelCase eller snake_case.
- Hvert begrep har kilde og status, og innhold som ikke er kvalitetssikret av læreren, merkes.
- Ingen innlogging, ingen sporing, ingen reklame.

## Operating Context

- Klasserom med PC og projektor, hjem på PC eller mobil.
- Elevene skriver kode i VS Code. Siden lenker til W3Schools for oppslag.
- Fagene og innholdet følger læreplanen. Læreboka omtales bare som «læreboka».
- Læreren godkjenner alt innhold i et lokalt verktøy (`npm run godkjenn`). Endres noe etter godkjenning, er det ikke godkjent lenger.

## Capabilities and Constraints

- Statisk side bygget med Astro, publisert med GitHub Pages på `akebjork.github.io/fagkroken`.
- Emner med underemner og faste adresser under `/emner/`. Flere fag kan legges til senere (matte er sannsynlig).
- Kodeblokker med linjenummer, kopieringsknapp og kodevelger. Utskriftsbokser uten linjenummer.
- Meny med innstillinger: fag, navn i koden, skrivemåte, og lys eller mørk modus. Innstillingene lagres bare i nettleseren.
- Siden skal ikke være søkbar: `noindex, nofollow`, ingen søkemotoroptimalisering.
- Innhold kommer senere: begrepsliste, flippkort, quiz, øvingsoppgaver, eksamensdel, illustrasjoner (for eksempel sprengskisse av maskinvare).
- Ikke bestemt: Open Graph-bilde for deling i Teams (kanskje senere), engelsk versjon (senere), Feide-innlogging (kanskje senere).

## Brand Commitments

- Navnet er **Fagkroken**. Laget av en lærer (ingen navn inntil videre).
- All tekst på norsk bokmål. Kode med engelske navn og camelCase som standard.
- Ærlig om KI: siden sier hvordan den er laget, og innhold som ikke er kvalitetssikret, merkes.

## Evidence on Hand

- Struktur, 32 emner og et eksempelemne (Løkker) med plassholdertekst.
- Tre godkjente begreper og en ordbok med godkjente navn.
- Ingen skjermbilder, sitater, brukertall eller elevarbeid. Slikt skal aldri lages eller brukes.

## Product Principles

1. **Forståelse før pynt.** Alt på siden skal hjelpe eleven å forstå eller øve. Illustrasjoner skal ha en pedagogisk mening.
2. **Ingenting om elever.** Ingen navn, arbeid eller vurderinger, heller ikke som eksempel.
3. **Eget innhold.** Ingenting kopieres fra læreboka eller bygges på elevarbeid.
4. **Rolig og ærlig.** Ingen sporing, ingen masete belønninger. Tydelig respons på trykk og svar, men nøktern.
5. **Fungerer for alle.** Universell utforming er et krav, ikke et tillegg.

## Accessibility & Inclusion

- WCAG 2.2 nivå AA, mobil først. Sjekkes med axe-core i testene.
- Aldri informasjon bare med farge. Trykkflater minst 24 × 24 piksler.
- Respekter `prefers-reduced-motion` og maskinens valg av lys eller mørk modus.
- Skrift som er god for lesere med lesevansker.
- Siden må være lesbar på projektor i et lyst klasserom.
