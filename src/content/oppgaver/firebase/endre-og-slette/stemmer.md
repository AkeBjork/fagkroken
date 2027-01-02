---
tittel: Stem på en bok
niva: middels
rekkefolge: 2
---

Bøkene har fått et nytt felt, `stemmer`, som er et tall.

a) Lag en knapp for hver bok som viser tittelen og antall stemmer.

b) Øk antallet med 1 i databasen når brukeren klikker.

c) Noen gamle dokumenter mangler feltet `stemmer`. Sørg for at de også virker.

## Hint

Hent dokumentet, regn ut det nye tallet, og lagre det med `updateDoc`.

Mangler feltet, er verdien `undefined`. `||` kan gi en verdi i stedet: `book.stemmer || 0`.

## Løsning

```js
// Øker antall stemmer på boka brukeren klikket på
async function addVote(e) {
    const bookRef = doc(db, "boker", e.target.dataset.id);
    const bookDocument = await getDoc(bookRef);
    const votes = bookDocument.data().stemmer || 0;
    await updateDoc(bookRef, {
        stemmer: votes + 1
    });
}

function showBook(bookDocument) {
    const book = bookDocument.data();
    const voteEl = document.createElement("button");
    voteEl.textContent = `${book.tittel}: ${book.stemmer || 0} stemmer`;
    voteEl.dataset.id = bookDocument.id;
    voteEl.addEventListener("click", addVote);
    listEl.appendChild(voteEl);
}
```

Klikker to personer helt samtidig, kan begge lese det samme tallet, og én stemme blir borte. Firestore har funksjonen `increment` for dette: `updateDoc(bookRef, { stemmer: increment(1) })`. Da legger databasen til 1 selv.
