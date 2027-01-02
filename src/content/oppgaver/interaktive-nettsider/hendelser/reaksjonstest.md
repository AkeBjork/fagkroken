---
tittel: Reaksjonstest
niva: utfordring
rekkefolge: 3
---

Lag et spill som måler hvor raskt du reagerer.

a) Når «Start» trykkes på, skal spillet vente mellom 2 og 5 sekunder før det står «NÅ!».

b) Når brukeren trykker på «Trykk her» etter det, vises tiden i millisekunder.

c) Trykker brukeren for tidlig, skal spillet si fra og stoppe.

d) Hva skjer hvis brukeren trykker på «Start» flere ganger? Sørg for at det ikke gir feil.

## Hint

`Date.now()` gir tiden nå i millisekunder. Lagre den når «NÅ!» vises, og trekk den fra når brukeren trykker.

`setTimeout` kan stoppes med `clearTimeout`.

## Løsning

```html
<p id="melding" role="status">Trykk på Start.</p>
<button type="button" id="start">Start</button>
<button type="button" id="trykk" disabled>Trykk her</button>
```

```js
"use strict";
// Måler tiden fra «NÅ!» vises til brukeren trykker
const messageEl = document.querySelector("#melding");
const startEl = document.querySelector("#start");
const pressEl = document.querySelector("#trykk");
let timer;
let startTime = 0;

function startGame() {
    startEl.disabled = true;
    pressEl.disabled = false;
    startTime = 0;
    messageEl.textContent = "Vent ...";
    const wait = 2000 + Math.random() * 3000;
    timer = setTimeout(showSignal, wait);
}

function showSignal() {
    messageEl.textContent = "NÅ!";
    startTime = Date.now();
}

function stopGame() {
    if (startTime === 0) {
        clearTimeout(timer);
        messageEl.textContent = "For tidlig! Prøv igjen.";
    } else {
        const reactionTime = Date.now() - startTime;
        messageEl.textContent = "Du brukte " + reactionTime + " millisekunder.";
    }
    startEl.disabled = false;
    pressEl.disabled = true;
}

startEl.addEventListener("click", startGame);
pressEl.addEventListener("click", stopGame);
```

`disabled` slår av knappen mens spillet går. Uten det kunne flere nedtellinger gått samtidig.
