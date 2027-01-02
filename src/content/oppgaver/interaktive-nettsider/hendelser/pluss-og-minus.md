---
tittel: Pluss og minus
niva: grunnleggende
rekkefolge: 1
---

Lag en teller for antall billetter.

a) Vis tallet 1, og lag to knapper: én for pluss og én for minus.

b) Tallet skal endres når knappene trykkes på.

c) Tallet skal aldri bli lavere enn 1 eller høyere enn 10.

## Hint

Sjekk tallet før du endrer det. En egen funksjon som viser tallet, gjør at du slipper å skrive det samme to ganger.

## Løsning

```html
<p>Billetter: <span id="antall">1</span></p>
<button type="button" id="minus" aria-label="Én billett mindre">-</button>
<button type="button" id="pluss" aria-label="Én billett mer">+</button>
```

```js
"use strict";
// Velger mellom 1 og 10 billetter
const countEl = document.querySelector("#antall");
const minusEl = document.querySelector("#minus");
const plusEl = document.querySelector("#pluss");
let count = 1;

function showCount() {
    countEl.textContent = count;
}

function addTicket() {
    if (count < 10) {
        count += 1;
    }
    showCount();
}

function removeTicket() {
    if (count > 1) {
        count -= 1;
    }
    showCount();
}

plusEl.addEventListener("click", addTicket);
minusEl.addEventListener("click", removeTicket);
```

`aria-label` gir knappene et navn som gir mening for skjermlesere.
