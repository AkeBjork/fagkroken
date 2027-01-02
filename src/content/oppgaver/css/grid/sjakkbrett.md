---
tittel: Sjakkbrett
niva: utfordring
rekkefolge: 3
---

Lag et sjakkbrett med 8 × 8 ruter.

a) Lag rutene med JavaScript i stedet for å skrive 64 elementer for hånd.

b) Brettet skal være kvadratisk og få plass på skjermen, både på mobil og PC.

c) Annenhver rute skal være mørk, og mønsteret skal forskyves for hver rad.

## Hint

En rute er mørk når summen av raden og kolonnen er et oddetall.

`aspect-ratio: 1;` gjør en boks like høy som den er bred. `min(90vw, 90vh)` velger den minste av to størrelser.

## Løsning

```html
<div id="brett"></div>
```

```css
#brett {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    width: min(90vw, 90vh);
    aspect-ratio: 1;
    border: 2px solid #1d2f5f;
}

.mork {
    background-color: #1d2f5f;
}
```

```js
"use strict";
// Lager 64 ruter og farger annenhver mørk
const boardEl = document.querySelector("#brett");
for (let row = 0; row < 8; row++) {
    for (let column = 0; column < 8; column++) {
        const squareEl = document.createElement("div");
        if ((row + column) % 2 === 1) {
            squareEl.classList.add("mork");
        }
        boardEl.appendChild(squareEl);
    }
}
```

Med `nth-child(even)` ville alle radene fått samme mønster, fordi det er et partall med ruter i hver rad.
