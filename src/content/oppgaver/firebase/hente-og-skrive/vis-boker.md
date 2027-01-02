---
tittel: Vis bøkene på siden
niva: grunnleggende
rekkefolge: 1
---

Du har samlingen `boker` med feltene `tittel` og `lest`. På siden er det en tom liste: `<ul id="liste"></ul>`.

a) Hent alle bøkene med `getDocs`.

b) Vis tittelen på hver bok som et listepunkt.

c) Skriv «(lest)» bak titlene på bøkene som er lest.

## Hint

Lag et `li`-element for hver bok med `createElement`. Sett teksten med `textContent`, og legg elementet til i listen med `appendChild`.

`lest` er sann eller usann, så den kan stå rett i en `if`.

## Løsning

```js
// Viser alle bøkene i en liste
import { db } from "./db.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const listEl = document.querySelector("#liste");

async function showBooks() {
    const documents = await getDocs(collection(db, "boker"));
    documents.forEach((bookDocument) => {
        const book = bookDocument.data();
        const itemEl = document.createElement("li");
        itemEl.textContent = book.tittel;
        if (book.lest) {
            itemEl.textContent += " (lest)";
        }
        listEl.appendChild(itemEl);
    });
}
showBooks();
```
