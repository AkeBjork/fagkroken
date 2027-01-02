---
tittel: Bildekarusell
niva: middels
rekkefolge: 2
---

a) Lag en liste med tre bilder. Hvert objekt har en fil og en alt-tekst.

b) Vis det første bildet, og lag knappene «Forrige» og «Neste».

c) Etter det siste bildet skal karusellen starte på nytt, og «Forrige» på det første bildet skal gi det siste.

d) Hvorfor bør ikke karusellen skifte bilde av seg selv?

## Hint

Hold styr på plassen i en variabel. Når den blir lik lengden på listen, settes den til 0.

## Løsning

```html
<img id="bilde" src="src/elg.jpg" alt="Elg i et skogholt">
<button type="button" id="forrige">Forrige</button>
<button type="button" id="neste">Neste</button>
```

```js
"use strict";
// Blar mellom tre bilder
const images = [
    { file: "src/elg.jpg", description: "Elg i et skogholt" },
    { file: "src/rev.jpg", description: "Rødrev i snøen" },
    { file: "src/ugle.jpg", description: "Ugle på en grein" }
];
const imageEl = document.querySelector("#bilde");
const previousEl = document.querySelector("#forrige");
const nextEl = document.querySelector("#neste");
let index = 0;

function showImage() {
    imageEl.src = images[index].file;
    imageEl.alt = images[index].description;
}

function showNext() {
    index += 1;
    if (index === images.length) {
        index = 0;
    }
    showImage();
}

function showPrevious() {
    index -= 1;
    if (index < 0) {
        index = images.length - 1;
    }
    showImage();
}

nextEl.addEventListener("click", showNext);
previousEl.addEventListener("click", showPrevious);
```

Noen leser sakte eller blir forstyrret av bevegelse. Skifter bildet av seg selv, trengs det en knapp som stopper det.
