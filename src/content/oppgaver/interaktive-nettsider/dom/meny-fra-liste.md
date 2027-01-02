---
tittel: Lag kort fra en liste
niva: middels
rekkefolge: 2
---

En kafé har tre retter med navn og pris.

a) Lag en liste med objekter.

b) Lag ett kort for hver rett med JavaScript. Kortet skal ha en overskrift og et avsnitt med prisen.

c) Retter under 50 kr skal få klassen `billig` og teksten «Godt kjøp» i tillegg til prisen.

## Hint

Lag en `div` for kortet. Sett overskriften og avsnittet inn i kortet, og kortet inn på siden.

## Løsning

```html
<div id="retter"></div>
```

```js
"use strict";
// Lager ett kort for hver rett
const dishes = [
    { name: "Suppe", price: 45 },
    { name: "Wrap", price: 79 },
    { name: "Pasta", price: 65 }
];
const dishesEl = document.querySelector("#retter");

for (let i = 0; i < dishes.length; i++) {
    const cardEl = document.createElement("div");
    cardEl.classList.add("kort");

    const titleEl = document.createElement("h2");
    titleEl.textContent = dishes[i].name;
    cardEl.appendChild(titleEl);

    const priceEl = document.createElement("p");
    priceEl.textContent = dishes[i].price + " kr";
    if (dishes[i].price < 50) {
        cardEl.classList.add("billig");
        priceEl.textContent += " (Godt kjøp)";
    }
    cardEl.appendChild(priceEl);

    dishesEl.appendChild(cardEl);
}
```
