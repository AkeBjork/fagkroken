---
tittel: Koble en side til databasen
niva: middels
rekkefolge: 2
---

Lag et nytt prosjekt som er koblet til Firestore.

a) Lag et prosjekt og en database i Firebase. Velg test mode.

b) Lag samlingen `boker` med to dokumenter i Firebase. Hvert dokument skal ha feltene `tittel` og `lest`.

c) Lag `index.html`, `script/db.js` og `script/script.js`.

d) Hent dokumentene, og skriv antallet i konsollen.

## Hint

Sjekk én ting om gangen. Start med å skrive ut `db` i konsollen fra `script.js`. Får du en feilmelding der, ligger feilen i oppsettet, ikke i hentingen.

`getDocs` gir et resultat med egenskapen `size`, som er antallet dokumenter.

## Løsning

`index.html`:

```html
<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Leseliste</title>
</head>
<body>
    <h1>Leseliste</h1>
    <script type="module" src="script/script.js"></script>
</body>
</html>
```

`script/db.js` er lik den i forklaringen, med dine egne verdier i `firebaseConfig`.

`script/script.js`:

```js
// Teller dokumentene i samlingen
import { db } from "./db.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const bookCollection = collection(db, "boker");

async function countBooks() {
    const documents = await getDocs(bookCollection);
    console.log(`Antall bøker: ${documents.size}`);
}
countBooks();
```

Med to dokumenter står det «Antall bøker: 2» i konsollen. Står det 0, er navnet på samlingen som regel skrevet ulikt i koden og i Firebase.
