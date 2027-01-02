---
tittel: Slett-knapp på hver bok
niva: grunnleggende
rekkefolge: 1
---

Siden viser alle bøkene som listepunkter med `onSnapshot`.

a) Legg til en knapp med teksten «Slett» bak hver tittel.

b) Slett boka når brukeren klikker på knappen.

c) Spør «Er du sikker?» først.

## Hint

Knappen må vite hvilken bok den hører til. Hva kan du lagre i `dataset.id`?

Et listepunkt kan inneholde et element for teksten og et for knappen. Sett `textContent` på listepunktet før du legger til knappen. Ellers blir knappen borte.

## Løsning

```js
// Viser bøkene med hver sin slett-knapp
import { db } from "./db.js";
import { collection, deleteDoc, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const listEl = document.querySelector("#liste");

function showBook(bookDocument) {
    const itemEl = document.createElement("li");
    itemEl.textContent = `${bookDocument.data().tittel} `;
    const deleteEl = document.createElement("button");
    deleteEl.textContent = "Slett";
    deleteEl.dataset.id = bookDocument.id;
    deleteEl.addEventListener("click", deleteBook);
    itemEl.appendChild(deleteEl);
    listEl.appendChild(itemEl);
}

async function deleteBook(e) {
    if (confirm("Er du sikker?")) {
        await deleteDoc(doc(db, "boker", e.target.dataset.id));
    }
}

onSnapshot(collection(db, "boker"), (documents) => {
    listEl.innerHTML = "";
    documents.forEach((bookDocument) => {
        showBook(bookDocument);
    });
});
```
