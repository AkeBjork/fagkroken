---
quiz:
    - type: flervalg
      tekst: 'Hva gjør `document.querySelectorAll(".terning")`?'
      valg: [Henter alle elementer med klassen terning, Henter bare det første elementet, Lager fem terninger, Sletter terningene]
      riktig: 1
      hint: Hva betyr «all»?
      forklaring: Du får en samling som du kan gå gjennom med en løkke.
    - type: flervalg
      tekst: 'Hva er `e.target` når brukeren klikker på den tredje terningen?'
      valg: [Den tredje terningen, Alle terningene, Tallet 3, Knappen]
      riktig: 1
      hint: «Target» betyr mål.
      forklaring: Derfor kan den samme funksjonen brukes på alle terningene.
    - type: flervalg
      tekst: 'Hva betyr `!` i `if (!diceEl.classList.contains("holdt"))`?'
      valg: [Ikke, Viktig, Alltid, Lik]
      riktig: 1
      hint: Hvilke terninger skal kastes?
      forklaring: Koden kjøres når terningen **ikke** har klassen.
---

Yatzy passer godt som prosjekt: Du trenger tilfeldige tall, løkker, klikk og klasser i CSS. Her er byggeklossene. Resten setter du sammen selv.

## Jobb i små steg

1. Lag fem terninger og en knapp i HTML og CSS.
2. La knappen kaste alle terningene.
3. La et klikk holde en terning.
4. Tell kastene, og stopp etter tre.

Test hvert steg før du går videre.

## Terningene i HTML

```html
<div id="terninger">
    <button class="terning">1</button>
    <button class="terning">1</button>
    <button class="terning">1</button>
    <button class="terning">1</button>
    <button class="terning">1</button>
</div>
<button id="kast">Kast</button>
<p>Kast igjen: <span id="igjen">3</span></p>
```

Terningene er knapper, fordi de skal kunne trykkes på. Da virker de også med tastatur.

## Kaste alle terningene

```js
// Gir hver terning en ny, tilfeldig verdi
let diceEls = document.querySelectorAll(".terning");
let throwEl = document.querySelector("#kast");

throwEl.addEventListener("click", throwAll);

function throwDie() {
    return Math.floor(Math.random() * 6) + 1;
}

function throwAll() {
    for (let i = 0; i < diceEls.length; i++) {
        diceEls[i].textContent = throwDie();
    }
}
```

`querySelectorAll` henter alle elementene med klassen. `diceEls[0]` er den første.

## Holde en terning

Legg en lytter på hver terning. `e.target` er den som ble trykket på.

```js
// Et klikk holder terningen, og et nytt klikk slipper den
let diceEls = document.querySelectorAll(".terning");

for (let i = 0; i < diceEls.length; i++) {
    diceEls[i].addEventListener("click", toggleHold);
}

function toggleHold(e) {
    e.target.classList.toggle("holdt");
}
```

Utseendet står i CSS. Bruk mer enn bare farge, så alle ser forskjellen:

```css
.holdt {
    background-color: #ffd54f;
    border: 0.25rem solid black;
}
```

## Kast bare dem som ikke holdes

Inne i løkka spør du om terningen har klassen: `if (!diceEls[i].classList.contains("holdt"))`. Utropstegnet betyr «ikke».

## Tell kastene

Variabelen må stå **utenfor** funksjonen. Ellers begynner den på 3 hver gang.

```js
// Teller ned til null og slår så av knappen
let throwsLeft = 3;

function useThrow() {
    throwsLeft--;
    document.querySelector("#igjen").textContent = throwsLeft;
    if (throwsLeft === 0) {
        document.querySelector("#kast").disabled = true;
    }
}
```

## Vanlige feil

| Det som skjer | Årsak |
|---|---|
| terningene kastes når siden lastes, ikke ved klikk | parenteser etter funksjonsnavnet i `addEventListener` |
| 3 og 4 blir 34 | `textContent` er tekst, bruk `Number()` |
| holdte terninger kastes likevel | klassenavnet er skrevet ulikt i CSS og JavaScript |
