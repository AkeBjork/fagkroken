---
tittel: Rekord i et klikkespill
niva: middels
rekkefolge: 2
---

Lag et spill der brukeren skal klikke så mange ganger som mulig på fem sekunder.

a) Vis antall klikk mens spillet går.

b) Etter fem sekunder skal knappen slås av.

c) Lagre rekorden, og vis den også neste gang siden åpnes.

## Hint

Start tiden ved det første klikket med `setTimeout`.

Rekorden er tekst når den hentes. Hva skjer hvis du sammenligner tekstene «9» og «10»?

## Løsning

```html
<p>Klikk: <span id="antall">0</span></p>
<p>Rekord: <span id="rekord">0</span></p>
<button type="button" id="klikk">Klikk her</button>
```

```js
"use strict";
// Klikkespill på fem sekunder med lagret rekord
const countEl = document.querySelector("#antall");
const recordEl = document.querySelector("#rekord");
const buttonEl = document.querySelector("#klikk");
let count = 0;
let record = Number(localStorage.getItem("rekord"));
recordEl.textContent = record;

function addClick() {
    if (count === 0) {
        setTimeout(endGame, 5000);
    }
    count += 1;
    countEl.textContent = count;
}

function endGame() {
    buttonEl.disabled = true;
    if (count > record) {
        record = count;
        localStorage.setItem("rekord", record);
        recordEl.textContent = record;
    }
}

buttonEl.addEventListener("click", addClick);
```

Som tekst er «9» større enn «10», fordi de sammenlignes tegn for tegn. Derfor trengs `Number()`.
