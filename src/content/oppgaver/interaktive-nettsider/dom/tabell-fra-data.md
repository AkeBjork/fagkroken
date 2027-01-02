---
tittel: En tabell fra data
niva: utfordring
rekkefolge: 3
---

Du har en liste med fjell, der hvert objekt har navn, høyde og fylke.

a) Lag tabellen med overskriftsrad i HTML og en tom `<tbody>`.

b) Skriv en funksjon som fyller `<tbody>` fra listen. Den skal kunne kalles flere ganger uten at radene blir doble.

c) Det høyeste fjellet skal markeres, og ikke bare med farge.

d) Hvorfor er det lurt at data og visning er skilt fra hverandre?

## Hint

Finn plassen til det høyeste fjellet før du lager radene.

## Løsning

```html
<table>
    <caption>Fjell</caption>
    <thead>
        <tr>
            <th scope="col">Navn</th>
            <th scope="col">Høyde</th>
            <th scope="col">Fylke</th>
        </tr>
    </thead>
    <tbody id="fjell"></tbody>
</table>
```

```js
"use strict";
// Viser en liste med fjell i en tabell
const mountains = [
    { name: "Gaustatoppen", height: 1883, county: "Telemark" },
    { name: "Galdhøpiggen", height: 2469, county: "Innlandet" },
    { name: "Stetind", height: 1392, county: "Nordland" }
];
const bodyEl = document.querySelector("#fjell");

function addCell(rowEl, text) {
    const cellEl = document.createElement("td");
    cellEl.textContent = text;
    rowEl.appendChild(cellEl);
}

function showMountains() {
    bodyEl.textContent = "";
    let highestIndex = 0;
    for (let i = 1; i < mountains.length; i++) {
        if (mountains[i].height > mountains[highestIndex].height) {
            highestIndex = i;
        }
    }
    for (let i = 0; i < mountains.length; i++) {
        const rowEl = document.createElement("tr");
        let nameText = mountains[i].name;
        if (i === highestIndex) {
            nameText += " (høyest)";
            rowEl.classList.add("hoyest");
        }
        addCell(rowEl, nameText);
        addCell(rowEl, mountains[i].height + " moh.");
        addCell(rowEl, mountains[i].county);
        bodyEl.appendChild(rowEl);
    }
}

showMountains();
```

Da kan du endre eller sortere listen og kalle `showMountains()` på nytt. Du trenger ikke røre HTML-en.
