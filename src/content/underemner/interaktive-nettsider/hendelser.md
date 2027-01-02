---
quiz:
    - type: flervalg
      tekst: 'Hva er feil med `buttonEl.addEventListener("click", showMenu());`?'
      valg: ['Funksjonen kjøres med en gang, og ikke ved klikk', '`click` skal skrives `onclick`', Funksjonen mangler et navn, Ingenting er feil]
      riktig: 1
      hint: Hva betyr parentesene etter et funksjonsnavn?
      forklaring: 'Parentesene kaller funksjonen. Her skal lytteren bare få vite hvilken funksjon den skal bruke: `showMenu`.'
    - type: flervalg
      tekst: 'Hva er `event.target`?'
      valg: [Elementet som hendelsen skjedde på, Navnet på hendelsen, Hele nettsiden, Tidspunktet for klikket]
      riktig: 1
      hint: «Target» betyr mål.
      forklaring: Klikker du på en knapp, er `event.target` denne knappen.
    - type: flervalg
      tekst: 'Hva gjør `setInterval(countDown, 1000);`?'
      valg: ['Kaller `countDown` hvert sekund', 'Kaller `countDown` én gang etter ett sekund', 'Kaller `countDown` 1000 ganger med en gang', Stopper programmet i ett sekund]
      riktig: 1
      hint: Tiden er i millisekunder.
      forklaring: '1000 millisekunder er ett sekund. `setInterval` fortsetter til den stoppes med `clearInterval`.'
    - type: flervalg
      tekst: 'Hvilken hendelse passer når en figur skal styres med piltastene?'
      valg: ['`keydown`', '`click`', '`submit`', '`load`']
      riktig: 1
      hint: Hva skjer når en tast trykkes ned?
      forklaring: '`event.key` forteller hvilken tast det var, for eksempel `ArrowLeft`.'
---

En hendelse er noe som skjer på siden, for eksempel et klikk eller et tastetrykk. Med en lytter bestemmer du hva som skal skje da.

## Lytt etter et klikk

```html
<p>Antall klikk: <span id="antall">0</span></p>
<button type="button" id="tell">Tell</button>
```

```js
"use strict";
// Teller hvor mange ganger knappen er trykket
const countEl = document.querySelector("#antall");
const buttonEl = document.querySelector("#tell");
let count = 0;

function addOne() {
    count += 1;
    countEl.textContent = count;
}

buttonEl.addEventListener("click", addOne);
```

`addEventListener` får navnet på hendelsen og funksjonen som skal kjøres. Skriv `addOne` uten parenteser. Med parenteser kjøres funksjonen med en gang.

Variabelen `count` står utenfor funksjonen. Sto den inni, ville den startet på 0 ved hvert klikk.

## Vanlige hendelser

| Hendelse | Skjer når |
|---|---|
| `click` | noe trykkes på med mus, finger eller tastatur |
| `submit` | et skjema sendes |
| `input` | teksten i et felt endres |
| `change` | et valg er ferdig, som i en nedtrekksliste |
| `keydown` | en tast trykkes ned |

Bruk `<button>` til det som skal trykkes på. Den virker også med tastatur og skjermleser.

## Opplysninger om hendelsen

Funksjonen kan ta imot et objekt som beskriver hendelsen. `event.target` er elementet det skjedde på.

```html
<button type="button" class="farge">rød</button>
<button type="button" class="farge">blå</button>
<p id="valg"></p>
```

```js
// Samme funksjon for flere knapper
const choiceEl = document.querySelector("#valg");
const buttons = document.querySelectorAll(".farge");

function showColor(event) {
    choiceEl.textContent = "Du valgte " + event.target.textContent + ".";
}

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", showColor);
}
```

## Tastaturet

```js
// Flytter en figur med piltastene
const playerEl = document.querySelector("#figur");
let playerX = 0;

function movePlayer(event) {
    if (event.key === "ArrowRight") {
        playerX += 10;
    } else if (event.key === "ArrowLeft") {
        playerX -= 10;
    }
    playerEl.style.left = playerX + "px";
}

document.addEventListener("keydown", movePlayer);
```

Figuren må ha `position: relative;` eller `position: absolute;` i CSS. Her endres `style` direkte, fordi verdien er ny hver gang. Til faste utseender bruker du klasser.

## Gjenta med tid

```js
// Teller ned fra 10 og stopper på 0
const timeEl = document.querySelector("#tid");
let timeLeft = 10;

function countDown() {
    timeLeft -= 1;
    timeEl.textContent = timeLeft;
    if (timeLeft === 0) {
        clearInterval(timer);
    }
}

const timer = setInterval(countDown, 1000);
```

| Kode | Gjør |
|---|---|
| `setInterval(f, 1000)` | kaller `f` hvert sekund |
| `clearInterval(timer)` | stopper gjentakelsen |
| `setTimeout(f, 1000)` | kaller `f` én gang etter ett sekund |

Starter du timeren med en knapp, må du passe på at den ikke startes to ganger. Da går den dobbelt så fort.

## Vis og skjul

```html
<button type="button" id="visInfo" aria-expanded="false">Mer informasjon</button>
<p id="info" hidden>Kafeen har 40 sitteplasser.</p>
```

```js
// Viser og skjuler informasjonen
const infoEl = document.querySelector("#info");
const infoButtonEl = document.querySelector("#visInfo");

function toggleInfo() {
    infoEl.hidden = !infoEl.hidden;
    infoButtonEl.setAttribute("aria-expanded", !infoEl.hidden);
}

infoButtonEl.addEventListener("click", toggleInfo);
```

`!` snur verdien. `aria-expanded` forteller skjermlesere om innholdet er åpent.
