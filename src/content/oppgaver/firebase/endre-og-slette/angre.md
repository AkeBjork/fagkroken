---
tittel: Papirkurv med angreknapp
niva: utfordring
rekkefolge: 3
---

Det som slettes med `deleteDoc`, er borte for alltid. Mange tjenester bruker i stedet en papirkurv.

a) Lag et nytt felt, `slettet`, som er `false` for nye bøker. La slett-knappen sette det til `true` i stedet for å slette.

b) Vis bare bøker som ikke er slettet.

c) Lag en egen liste for papirkurven. Hver bok der skal ha en knapp som henter den tilbake.

d) Diskuter: Hva er fordelen og ulempen med denne løsningen, også når det gjelder personvern?

## Hint

De to listene trenger hver sin spørring med `where`. De kan bruke den samme funksjonen til å tegne bøkene.

Knappene gjør nesten det samme: begge setter `slettet` til en verdi.

## Løsning

```js
// Flytter bøker til og fra papirkurven
const activeEl = document.querySelector("#liste");
const trashEl = document.querySelector("#papirkurv");
const bookCollection = collection(db, "boker");

function showBook(bookDocument, parentEl, buttonText, newValue) {
    const itemEl = document.createElement("li");
    itemEl.textContent = `${bookDocument.data().tittel} `;
    const buttonEl = document.createElement("button");
    buttonEl.textContent = buttonText;
    buttonEl.addEventListener("click", () => {
        updateDoc(doc(db, "boker", bookDocument.id), { slettet: newValue });
    });
    itemEl.appendChild(buttonEl);
    parentEl.appendChild(itemEl);
}

onSnapshot(query(bookCollection, where("slettet", "==", false)), (documents) => {
    activeEl.innerHTML = "";
    documents.forEach((bookDocument) => {
        showBook(bookDocument, activeEl, "Slett", true);
    });
});

onSnapshot(query(bookCollection, where("slettet", "==", true)), (documents) => {
    trashEl.innerHTML = "";
    documents.forEach((bookDocument) => {
        showBook(bookDocument, trashEl, "Hent tilbake", false);
    });
});
```

Fordelen er at brukeren kan angre. Ulempen er at dataene fortsatt finnes, også når brukeren tror de er slettet. Gjelder det personopplysninger, må de slettes ordentlig når de ikke trengs lenger.

Dokumenter som mangler feltet `slettet`, vises ikke i noen av listene. Gamle bøker må derfor få feltet først.
