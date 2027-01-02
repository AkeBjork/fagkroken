---
quiz:
    - type: flervalg
      tekst: 'Hva henter `document.querySelector("#melding")`?'
      valg: ['Elementet med `id="melding"`', 'Alle elementer med `class="melding"`', Teksten «melding», Filen `melding.html`]
      riktig: 1
      hint: Selektorene er de samme som i CSS.
      forklaring: '`#` betyr `id`. Metoden gir det første elementet som passer.'
    - type: flervalg
      tekst: 'Variabelen `messageEl` er `null`. Hva er en vanlig grunn?'
      valg: [Selektoren er skrevet feil eller passer ikke med HTML-en, Elementet har ingen tekst, CSS-filen mangler, Nettleseren er for gammel]
      riktig: 1
      hint: '`null` betyr at ingenting ble funnet.'
      forklaring: Sjekk skrivemåten, og at du har `#` foran en `id` og punktum foran en `class`.
    - type: flervalg
      tekst: Hva er tryggest når du skal vise noe brukeren har skrevet?
      valg: ['`textContent`', '`innerHTML`', '`document.write`', Alle er like trygge]
      riktig: 1
      hint: Hva skjer hvis brukeren skriver en HTML-tagg?
      forklaring: '`textContent` viser alt som vanlig tekst. `innerHTML` tolker det som HTML, og da kan noen legge inn sin egen kode.'
    - type: flervalg
      tekst: 'Du har laget et element med `document.createElement("li")`, men det vises ikke. Hva mangler?'
      valg: ['Å sette det inn på siden med `appendChild`', Å laste siden på nytt, Å gi det en `id`, 'Å skrive `</li>`']
      riktig: 1
      hint: Elementet finnes bare i minnet.
      forklaring: Et nytt element må settes inn i et element som allerede er på siden.
---

DOM er nettleserens modell av siden. Med JavaScript kan du hente elementer fra modellen og endre dem. Siden oppdateres med en gang.

## Siden som et tre

DOM står for «Document Object Model». Hvert element på siden er et objekt, og elementene ligger inni hverandre som i et tre.

```text
document
    html
        head
        body
            h1
            ul
                li
                li
```

## Koble til skriptet

```html
<head>
    <link rel="stylesheet" href="css/style.css">
    <script src="script/script.js" defer></script>
</head>
```

`defer` gjør at skriptet venter til hele HTML-en er lest. Uten det finnes ikke elementene ennå når koden leter etter dem.

Skriv `"use strict";` øverst i JavaScript-filen. Da sier nettleseren fra om flere feil, for eksempel variabler du har glemt å lage.

## Hente og endre

```html
<h1 id="tittel">Velkommen</h1>
<p id="melding"></p>
```

```js
"use strict";
// Henter avsnittet og gir det en tekst
const messageEl = document.querySelector("#melding");
messageEl.textContent = "Kafeen er åpen til kl. 16.";
```

`querySelector` bruker de samme selektorene som CSS: `#` for `id`, punktum for `class` og bare navnet for en tagg. Endelsen `El` i navnet minner om at variabelen inneholder et element.

| Kode | Gir |
|---|---|
| `document.querySelector(".kort")` | det første elementet som passer |
| `document.querySelectorAll(".kort")` | alle som passer |

## Endre utseendet med klasser

Lag utseendet i CSS, og slå det av og på med JavaScript.

```css
.stengt {
    color: #a12622;
    font-weight: bold;
}
```

```js
// Legger til, fjerner og bytter en klasse
const messageEl = document.querySelector("#melding");
messageEl.classList.add("stengt");
messageEl.classList.remove("stengt");
messageEl.classList.toggle("stengt");
```

`toggle` legger til klassen hvis den mangler, og fjerner den hvis den er der.

## Lage nye elementer

Det er tre steg: lag elementet, gi det innhold, og sett det inn på siden.

```html
<ul id="liste"></ul>
```

```js
// Lager ett listepunkt for hver rett
const dishes = ["Suppe", "Wrap", "Pasta"];
const listEl = document.querySelector("#liste");
for (let i = 0; i < dishes.length; i++) {
    const itemEl = document.createElement("li");
    itemEl.textContent = dishes[i];
    listEl.appendChild(itemEl);
}
```

Uten `appendChild` finnes elementet bare i minnet. Skal listen vises på nytt, tømmer du den først med `listEl.textContent = "";`. Ellers kommer alt to ganger.

## Attributter

```js
// Bytter bildet og alt-teksten
const imageEl = document.querySelector("#bilde");
imageEl.src = "src/suppe.jpg";
imageEl.alt = "En bolle med tomatsuppe";
```

Bytter du bildet, må du også bytte alt-teksten.

## Tekst fra brukeren

Bruk `textContent` til tekst. `innerHTML` tolker teksten som HTML. Kommer teksten fra en bruker, kan noen da legge inn kode som kjører på siden din.

## Når det ikke virker

Høyreklikk på siden, velg «Inspiser», og åpne konsollen.

| Feilmelding | Vanlig årsak |
|---|---|
| `Cannot set properties of null` | elementet ble ikke funnet: sjekk selektoren og `defer` |
| `… is not defined` | navnet er skrevet feil, eller variabelen er ikke laget |
| `404` eller `ERR_FILE_NOT_FOUND` | stien til filen er feil |
