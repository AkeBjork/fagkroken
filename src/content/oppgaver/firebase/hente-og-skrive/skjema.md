---
tittel: Legg til bøker med et skjema
niva: middels
rekkefolge: 2
---

Lag et felt for tittel, et felt for antall sider og en knapp.

a) Lagre en ny bok med feltene `tittel`, `sider` og `lest` når brukeren klikker på knappen. En ny bok er ikke lest.

b) Lagre antall sider som et tall, ikke som tekst.

c) Lagre ingenting hvis tittelen er tom eller antall sider ikke er større enn 0. Vis en melding i stedet.

## Hint

`inputEl.value` er alltid tekst, også når feltet har `type="number"`. Gjør om med `Number()`.

Sjekk svarene først, og bruk `return` for å avslutte funksjonen hvis noe er galt.

## Løsning

```html
<label for="tittel">Tittel</label>
<input id="tittel" type="text">
<label for="sider">Antall sider</label>
<input id="sider" type="number" min="1">
<button id="leggTil" type="button">Legg til</button>
<p id="melding" role="status"></p>
```

```js
// Lagrer en ny bok hvis svarene er gyldige
import { db } from "./db.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const titleEl = document.querySelector("#tittel");
const pagesEl = document.querySelector("#sider");
const messageEl = document.querySelector("#melding");

async function addBook() {
    const pageCount = Number(pagesEl.value);
    if (titleEl.value === "" || pageCount <= 0) {
        messageEl.textContent = "Skriv en tittel og et antall sider større enn 0.";
        return;
    }
    await addDoc(collection(db, "boker"), {
        tittel: titleEl.value,
        sider: pageCount,
        lest: false
    });
    messageEl.textContent = `${titleEl.value} er lagret.`;
    titleEl.value = "";
    pagesEl.value = "";
}
document.querySelector("#leggTil").addEventListener("click", addBook);
```

Meldingen lages før feltet tømmes. Ellers ville tittelen vært borte.
