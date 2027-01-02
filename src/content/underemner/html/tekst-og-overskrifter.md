---
quiz:
    - type: flervalg
      tekst: Hvor mange `<h1>` bør en side vanligvis ha?
      valg: [Én, Ingen, Tre, Én for hvert avsnitt]
      riktig: 1
      hint: '`<h1>` er tittelen på hele siden.'
      forklaring: Siden har én hovedtittel. Resten deles inn med `<h2>` og `<h3>`.
    - type: flervalg
      tekst: 'En `<h2>` er for stor etter din smak. Hva gjør du?'
      valg: [Endrer størrelsen i CSS, Bytter den til `<h5>`, Bytter den til `<p>`, Skriver teksten med små bokstaver]
      riktig: 1
      hint: Nivået sier noe om strukturen, ikke om utseendet.
      forklaring: Utseendet hører til i CSS. Nivået skal passe med oppbygningen av siden.
    - type: flervalg
      tekst: Hva er forskjellen på `<div>` og `<span>`?
      valg: ['`<div>` samler en blokk, `<span>` markerer en del av en tekst', '`<div>` er for bilder, `<span>` er for lenker', '`<span>` gir alltid fet skrift', Det er ingen forskjell]
      riktig: 1
      hint: Den ene starter på en ny linje.
      forklaring: '`<div>` er et blokkelement og fyller linjen. `<span>` ligger inne i teksten.'
    - type: flervalg
      tekst: En `id` og en `class` ligner på hverandre. Hva er forskjellen?
      valg: ['En `id` brukes én gang på siden, en `class` kan brukes mange ganger', 'En `class` brukes bare i JavaScript', 'En `id` kan bare stå på bilder', 'En `class` må være et tall']
      riktig: 1
      hint: Tenk på et fødselsnummer og et etternavn.
      forklaring: En `id` er unik. En `class` samler alle elementene som skal se like ut.
---

Overskrifter og avsnitt gjør teksten lett å lese. De forteller også skjermlesere og nettleseren hvordan siden er bygget opp.

## Overskrifter

Det finnes seks nivåer, fra `<h1>` til `<h6>`. De virker som i en bok: tittel, kapittel og delkapittel.

```html
<h1>Turlaget Støvelen</h1>
<p>Vi går tur hele året.</p>

<h2>Turer</h2>
<h3>Sommer</h3>
<p>Toppturer og telt.</p>
<h3>Vinter</h3>
<p>Ski og truger.</p>

<h2>Bli medlem</h2>
<p>Meld deg på i dag.</p>
```

- `<h1>` er tittelen på siden. Bruk én.
- `<h2>` deler siden i hoveddeler.
- `<h3>` hører til under en `<h2>`.

Den som bruker skjermleser, kan hoppe fra overskrift til overskrift. Velg derfor nivå etter innholdet. Størrelsen endrer du i CSS.

## Avsnitt og linjeskift

`<p>` er et avsnitt. Nettleseren lager luft mellom avsnittene. Flere mellomrom og linjeskift i koden vises bare som ett mellomrom.

`<br>` gir linjeskift inne i et avsnitt. Bruk det der linjeskiftet er en del av innholdet, som i en adresse eller et dikt. Luft mellom elementer lager du i CSS.

## Samle innhold

`<div>` samler elementer som hører sammen, så de kan få felles utseende eller plassering.

```html
<!-- Kort om én tur -->
<div class="kort">
    <h3>Blåfjell</h3>
    <p>Lengde: <span class="viktig">12 km</span></p>
</div>
```

- `<div>` er en blokk. Den starter på en ny linje og fyller bredden.
- `<span>` markerer en del av en tekst uten å lage ny linje.

Blokkelementer, som `<p>`, `<h1>` og `<div>`, ligger under hverandre. Elementer inne i teksten, som `<span>` og `<a>`, ligger etter hverandre på linjen.

## Navn med id og class

| | `id` | `class` |
|---|---|---|
| Hvor mange ganger på siden? | én | så mange du vil |
| I CSS | `#meny` | `.kort` |
| Brukes til | én bestemt del | alt som skal se likt ut |

Et element kan ha flere klasser med mellomrom mellom: `class="kort viktig"`.

## Deler med navn

Noen tagger virker som `<div>`, men forteller også hva delen er:

| Tagg | Innhold |
|---|---|
| `<header>` | toppen av siden |
| `<nav>` | menyen |
| `<main>` | hovedinnholdet |
| `<footer>` | bunnen av siden |

De gjør koden lettere å lese, og skjermlesere kan hoppe rett til riktig del.

## Fet og kursiv skrift

Utseende hører til i CSS. Lag en klasse, og gi den `font-weight: bold;` eller `font-style: italic;`.
