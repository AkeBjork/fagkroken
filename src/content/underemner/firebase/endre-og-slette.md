---
quiz:
    - type: flervalg
      tekst: Hva trenger du for å slette ett bestemt dokument?
      valg:
          - Samlingen og id-en til dokumentet
          - Bare tittelen
          - Nummeret i listen på siden
          - Alle feltene i dokumentet
      riktig: 1
      hint: Hva er det eneste som garantert er ulikt for alle dokumentene?
      forklaring: '`doc(db, "boker", id)` peker på ett bestemt dokument. Id-en er unik, mens to bøker kan ha samme tittel.'
    - type: skriv
      tekst: Hvilken funksjon endrer felt i et dokument som finnes fra før?
      svar: [updateDoc, updateDoc()]
      hint: Navnet begynner med det engelske ordet for «oppdatere».
      forklaring: '`updateDoc` endrer bare feltene du skriver. De andre feltene blir stående.'
    - type: flervalg
      tekst: '`e.target.dataset.id` er `undefined` når brukeren klikker. Hva er den mest sannsynlige feilen?'
      valg:
          - Elementet fikk aldri `dataset.id` da det ble laget
          - Dokumentet er slettet
          - Reglene i Firestore stopper koden
          - '`await` mangler'
      riktig: 1
      hint: Hvor kommer verdien i `dataset.id` fra?
      forklaring: '`dataset.id` finnes bare hvis koden satte den da elementet ble laget.'
    - type: flervalg
      tekst: Boka har `lest` lik `true`. Hva er verdien etter `lest` settes til `!book.lest`?
      valg: ['`false`', '`true`', '`undefined`', '`"lest"`']
      riktig: 1
      hint: '`!` betyr «ikke».'
      forklaring: '`!` snur verdien, så `true` blir `false`.'
---

For å endre eller slette må du vite hvilket dokument det gjelder. Hvert dokument har en unik id. Den lagrer du på elementet på siden, så koden vet hva brukeren klikket på.

## Koble elementet til dokumentet

`dataset.id` lagrer en verdi på elementet. I HTML-koden blir den til `data-id`.

```js
// Lager en knapp for boka og lagrer id-en på den
function showBook(bookDocument) {
    const book = bookDocument.data();
    const buttonEl = document.createElement("button");
    buttonEl.textContent = book.lest ? `${book.tittel} (lest)` : book.tittel;
    buttonEl.dataset.id = bookDocument.id;
    buttonEl.addEventListener("click", toggleRead);
    listEl.appendChild(buttonEl);
}
```

`book.lest ? ... : ...` er en kort `if`: er boka lest, brukes den første teksten, ellers den andre.

Et `button`-element kan brukes med tastatur. Det kan ikke et vanlig avsnitt med en klikkhendelse.

## Endre et dokument

`doc` peker på ett dokument, og `updateDoc` endrer feltene du skriver. Resten av dokumentet blir stående.

```js
// Bytter mellom lest og ikke lest
async function toggleRead(e) {
    const bookRef = doc(db, "boker", e.target.dataset.id);
    const bookDocument = await getDoc(bookRef);
    await updateDoc(bookRef, {
        lest: !bookDocument.data().lest
    });
}
```

Funksjonen har tre steg: finn dokumentet, les verdien som er der nå, og lagre den motsatte. `!` snur `true` til `false` og omvendt. Merk at `getDoc` uten s henter ett dokument, mens `getDocs` henter mange.

## Slette et dokument

```js
// Sletter boka hvis brukeren bekrefter
async function deleteBook(e) {
    if (confirm("Vil du slette boka?")) {
        await deleteDoc(doc(db, "boker", e.target.dataset.id));
    }
}
```

Det som er slettet, kan ikke hentes tilbake. Derfor spør programmet først. `confirm` gir `true` hvis brukeren svarer OK.

Bruker siden `onSnapshot`, forsvinner boka fra listen av seg selv. Bruker den `getDocs`, må du hente listen på nytt etterpå.

## Vanlige feil

- **`dataset.id` er `undefined`:** id-en ble ikke satt da elementet ble laget, eller brukeren klikket på et element inni knappen. `e.currentTarget` gir alltid elementet som har hendelsen.
- **Ingenting skjer, og konsollen sier «Missing or insufficient permissions»:** reglene i Firestore stopper koden. Sjekk om datoen i test mode er passert.
- **Funksjonen finnes ikke:** `doc`, `getDoc`, `updateDoc` og `deleteDoc` må importeres, akkurat som de andre.
