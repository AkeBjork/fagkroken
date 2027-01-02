---
quiz:
    - type: flervalg
      tekst: Hva gjør `await` foran `getDocs(bookCollection)`?
      valg:
          - Venter på svaret fra databasen før funksjonen går videre
          - Stopper hele nettsiden til svaret kommer
          - Henter bare det første dokumentet
          - Lagrer svaret i nettleseren
      riktig: 1
      hint: Databasen ligger på en server, så svaret kommer ikke med en gang.
      forklaring: '`await` gjør at funksjonen venter på svaret. Resten av siden virker som vanlig imens.'
    - type: skriv
      tekst: Hvilket nøkkelord må stå foran `function` for at du skal kunne bruke `await` i funksjonen?
      svar: [async]
      hint: Det er en forkortelse for «asynchronous».
      forklaring: '`async` foran funksjonen gjør at den kan bruke `await`.'
    - type: flervalg
      tekst: Hvorfor bør tekst fra databasen vises med `textContent` og ikke `innerHTML`?
      valg:
          - Med `innerHTML` kan noen få sin egen kode til å kjøre hos andre
          - '`textContent` er det eneste som viser æ, ø og å'
          - '`innerHTML` virker ikke med Firebase'
          - '`textContent` gjør teksten større'
      riktig: 1
      hint: Hva om noen lagrer HTML-kode i feltet `tittel`?
      forklaring: '`innerHTML` tolker teksten som HTML. Da kan en tekst i databasen kjøre kode hos alle som åpner siden. `textContent` viser den bare som tekst.'
    - type: flervalg
      tekst: Hva er forskjellen på `getDocs` og `onSnapshot`?
      valg:
          - '`getDocs` henter én gang, `onSnapshot` følger med på endringer'
          - '`getDocs` henter alt, `onSnapshot` henter ett dokument'
          - '`getDocs` leser, `onSnapshot` skriver'
          - Det er ingen forskjell
      riktig: 1
      hint: Hva skjer på siden din når noen andre legger til en bok?
      forklaring: '`onSnapshot` kjører på nytt hver gang dataene endres. `getDocs` henter bare det som finnes akkurat da.'
---

Her brukes leselisten fra forrige del: samlingen `boker`, der hvert dokument har feltene `tittel` og `lest`. Du lærer å hente bøkene, vise dem på siden og legge til nye.

| Du vil | Funksjon |
|---|---|
| hente én gang | `getDocs` |
| hente og følge med på endringer | `onSnapshot` |
| legge til et dokument | `addDoc` |

Alle funksjonene må importeres øverst i `script.js`.

## Hente dokumentene

Databasen ligger på en server, så svaret tar litt tid. `await` venter på svaret, og `async` må stå foran funksjonen.

```js
// Skriver tittelen på alle bøkene i konsollen
const bookCollection = collection(db, "boker");

async function logBooks() {
    const documents = await getDocs(bookCollection);
    documents.forEach((bookDocument) => {
        console.log(bookDocument.data().tittel);
    });
}
logBooks();
```

- `documents` er alle dokumentene i svaret.
- `data()` gir feltene i ett dokument som et objekt.
- `bookDocument.id` er id-en som Firebase har laget.

Glemmer du `await`, får du et løfte om et svar (en Promise) i stedet for dataene.

## Vise dem på siden

Lag et element for hver bok, og sett inn teksten med `textContent`.

```js
// Lager et listepunkt for én bok
const listEl = document.querySelector("#liste");

function showBook(bookDocument) {
    const itemEl = document.createElement("li");
    itemEl.textContent = bookDocument.data().tittel;
    listEl.appendChild(itemEl);
}
```

Bruk ikke `innerHTML` til tekst fra databasen. Skriver noen HTML-kode i feltet, vil nettleseren til alle som åpner siden, kjøre den. `textContent` viser den som vanlig tekst.

## Legge til et dokument

`addDoc` tar imot samlingen og et objekt med feltene.

```js
// Lagrer en ny bok når brukeren klikker på knappen
const inputEl = document.querySelector("#tittel");
const buttonEl = document.querySelector("#leggTil");

async function addBook() {
    if (inputEl.value === "") {
        return;
    }
    await addDoc(bookCollection, {
        tittel: inputEl.value,
        lest: false
    });
    inputEl.value = "";
}
buttonEl.addEventListener("click", addBook);
```

Sjekken øverst gjør at tomme titler ikke lagres. Til slutt tømmes feltet, så det er klart for neste bok.

## Oppdatere siden når noe endres

Med `getDocs` må siden lastes på nytt før en ny bok vises. `onSnapshot` kjører med en gang, og deretter hver gang dataene endres, også når det er noen andre som endrer dem.

```js
// Tegner lista på nytt hver gang databasen endres
onSnapshot(bookCollection, (documents) => {
    listEl.innerHTML = "";
    documents.forEach((bookDocument) => {
        showBook(bookDocument);
    });
});
```

Listen må tømmes først. Ellers kommer alle bøkene en gang til for hver endring. Her er `innerHTML` trygt, fordi teksten er tom og ikke kommer fra noen bruker.

## Sortere og filtrere

Med `query` kan databasen gjøre jobben, så du bare henter det du trenger.

| Spørring | Gir |
|---|---|
| `query(bookCollection, orderBy("tittel"))` | alfabetisk etter tittel |
| `query(bookCollection, orderBy("tittel", "desc"))` | omvendt rekkefølge |
| `query(bookCollection, where("lest", "==", false))` | bare bøker som ikke er lest |
| `query(bookCollection, limit(5))` | høyst fem bøker |

Bruk spørringen der du ellers ville skrevet samlingen, for eksempel `onSnapshot(query(bookCollection, orderBy("tittel")), ...)`.
