# Fagkroken

En åpen nettside med oppsummering, hjelpemidler og øving for fagene Informasjonsteknologi 1 (HTML, CSS, JavaScript) og Informasjonsteknologi 2 (Python). Flere fag, som matte, kan komme senere. Laget av en lærer, bygget med Astro og publisert med GitHub Pages på `akebjork.github.io/fagkroken`.

@AGENTS.md

## Planen

Planen ligger **utenfor repoet**. Stien og oppstartsrutinen står i `CLAUDE.local.md` (lokal fil, lastes ikke opp). Mappen kalles `plan/` under.

Les `README.md`, `01_beslutninger.md` og den aktive iterasjonen i `iterasjoner/` ved starten av hver økt. Nye beslutninger føres inn der med en kategori (Ja, nå / Ja, prioritet / Ja, senere / Ja, med innlogging / Nei / Åpent).

## Arbeidsform

- Ingen ny funksjonalitet før læreren har sagt ja. Still mange spørsmål, også underveis i en iterasjon.
- Gi alltid sikkerhetstips når noe hemmelig eller risikabelt dukker opp.
- Last aldri opp til GitHub (push) uten at læreren har godkjent det i denne økten.

## Faste regler

1. **Ingenting om elever.** Ingen navn, innleveringer, karakterer eller vurderinger kommer på siden eller i repoet, heller ikke anonymisert eller som eksempel.
1a. **Aldri elevkode.** Innhold og kode bygges aldri på elevarbeid. Et eksempel kan løst bygge på en vanlig oppgavetype, men skal aldri være så likt elevarbeid eller læreboka at det kan kjennes igjen.
1b. **Anonym inntil videre.** Bare «læreren» eller «en lærer», ingen navn. Ingen fornavn, etternavn, skole, kommune, fylke, lærebokas tittel eller forlag på siden eller i repoet. Lokale stier som avslører dette, hører hjemme i `CLAUDE.local.md`.
1c. **Ikke søkbar med vilje.** `robots.txt` stenger for søkemotorer, og hver side har `<meta name="robots" content="noindex, nofollow">`. Ingen `meta description`, nøkkelord, sitemap, strukturerte data eller annen søkemotoroptimalisering. Spør læreren hvis du er usikker på om noe gjør siden lettere å finne.
2. **Ingenting kopiert fra læreboka.** Lag eget innhold på samme nivå. Boka nevnes bare som «læreboka», uten tittel eller forlag, og feil i boka omtales ikke.
3. **Norsk bokmål** i all tekst og alle kodekommentarer. Følg skillen `tekst-norsk` og fagreglene (skillen `it-fagregler`) for språk og begreper.
4. **Kode:** standard er engelske navn og camelCase i begge fag. Navn skrives uten æøå. Fire mellomrom innrykk. Kodeeksempler skrives slik at kodevelgeren kan vise dem på fire måter (norsk eller engelsk, camelCase eller snake_case).
5. **Bare materiale fra inneværende skoleår** brukes som grunnlag (se `plan/04_materiale.md`).
6. **Universell utforming (WCAG 2.2 AA) og mobil først.** Aldri informasjon bare med farge. Respekter `prefers-reduced-motion`.
7. **Ærlig om KI:** innhold som ikke er kvalitetssikret av læreren, merkes.

## Design

- Bruk Impeccable (`/impeccable`) til designretning og kritikk. Designbriefen ligger i `plan/08_designbrief.md`.
- Få farger: én fast palett, ingen ny farge per side, emne eller fag. Alle farger, størrelser og avstander kommer fra design tokens.

## Verktøy

- Astro-dokumentasjon: bruk MCP-serveren `astro-docs` i stedet for å gjette.
- Test visuelt med Playwright på mobil- og PC-størrelse.
- `npm test` bygger siden og kjører alle testene (axe-core, kodevelger, fagvelger). Testene kjøres også på GitHub før publisering.
- `npm run godkjenn` starter læreren sitt lokale verktøy for å godkjenne tekster, quiz, øvingsoppgaver, begreper, eksempler, kodeord og ordboka. Godkjenningene ligger i `src/data/godkjenninger.json` og faller bort hvis innholdet endres. Claude godkjenner aldri på vegne av læreren, og endrer ikke `godkjenninger.json` uten at læreren har bedt om det i økten. Ber læreren om å godkjenne på nytt det som bare er flyttet eller delt opp, sjekkes det at teksten er lik først.
- Når læreren skriver «alt godkjent», gjelder det som regel verktøyet. Se etter endringer i `src/data/godkjenninger.json` før opplasting, og spør hvis det er uklart.
