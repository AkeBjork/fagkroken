---
tittel: Uleste bøker i sanntid
niva: utfordring
rekkefolge: 3
---

Lag en side som alltid viser de uleste bøkene, og som oppdaterer seg selv.

a) Vis bare bøker der `lest` er `false`, med `onSnapshot` og `where`.

b) Vis hvor mange uleste bøker det er over listen.

c) Åpne siden i to vinduer, og legg til en bok i det ene. Hva skjer i det andre?

d) Vis teksten «Alle bøkene er lest!» når listen er tom.

## Hint

Lag spørringen først, og gi den til `onSnapshot` i stedet for samlingen.

Resultatet har egenskapen `size`. Hvor i funksjonen må listen tømmes?

## Løsning

```js
// Følger med på de uleste bøkene
import { db } from "./db.js";
import { collection, onSnapshot, query, where } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const listEl = document.querySelector("#liste");
const messageEl = document.querySelector("#melding");
const unreadBooks = query(collection(db, "boker"), where("lest", "==", false));

onSnapshot(unreadBooks, (documents) => {
    listEl.innerHTML = "";
    if (documents.size === 0) {
        messageEl.textContent = "Alle bøkene er lest!";
    } else {
        messageEl.textContent = `Uleste bøker: ${documents.size}`;
    }
    documents.forEach((bookDocument) => {
        const itemEl = document.createElement("li");
        itemEl.textContent = bookDocument.data().tittel;
        listEl.appendChild(itemEl);
    });
});
```

Det andre vinduet viser den nye boka uten at siden lastes på nytt. Databasen gir beskjed til alle som følger med.
