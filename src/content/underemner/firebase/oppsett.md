---
quiz:
    - type: flervalg
      tekst: Hva er den viktigste forskjellen på `localStorage` og en database på en server?
      valg:
          - Databasen kan deles av alle som bruker siden
          - '`localStorage` kan bare lagre tall'
          - Databasen ligger i nettleseren
          - '`localStorage` krever innlogging'
      riktig: 1
      hint: Hvor ligger dataene, og hvem kan se dem?
      forklaring: '`localStorage` ligger i én nettleser på én maskin. En database på en server gir alle brukerne de samme dataene.'
    - type: skriv
      tekst: Hva kalles en gruppe med dokumenter i Firestore? Skriv det engelske ordet.
      svar: [collection]
      hint: Ordet betyr «samling».
      forklaring: En collection (samling) inneholder dokumenter, og hvert dokument har felt.
    - type: flervalg
      tekst: Konsollen viser «Cannot use import statement outside a module». Hva mangler?
      valg:
          - '`type="module"` i `script`-taggen'
          - '`export` nederst i `script.js`'
          - En tom linje øverst i fila
          - '`firebase login`'
      riktig: 1
      hint: Nettleseren må få vite at fila er en modul. Hvor i HTML-koden hentes fila?
      forklaring: '`import` virker bare i moduler, så `script`-taggen må ha `type="module"`.'
    - type: flervalg
      tekst: Hva beskytter dataene i en Firestore-database?
      valg:
          - Reglene i Firestore
          - At `apiKey` er hemmelig
          - At adressen til siden er vanskelig å gjette
          - At koden ligger i `db.js`
      riktig: 1
      hint: Verdiene i `firebaseConfig` sendes til nettleseren til alle som åpner siden.
      forklaring: Alle kan lese `firebaseConfig`. Det er reglene i Firestore som bestemmer hvem som får lese og skrive.
---

Firebase er en tjeneste fra Google. I faget brukes to deler av den: Firestore, som er en database, og Hosting, som legger nettsiden din ut på nett. Her kobler du en nettside til en database.

Må du installere Node.js og Firebase CLI først? Stegene og løsninger på vanlige feil står på siden Installering i menyen.

## Hva er en database?

En database lagrer data på en ordnet måte, så det går raskt å finne, endre og hente dem. Firestore ligger på en server. Derfor ser alle som bruker siden, de samme dataene. Det er forskjellen fra `localStorage`, som bare finnes i din egen nettleser.

| | SQL-database | Firestore (NoSQL) |
|---|---|---|
| Lagrer i | tabeller med faste kolonner | dokumenter som kan ha ulike felt |
| Endre oppbygningen underveis | krever planlegging | lett |
| Eksempel | MySQL, PostgreSQL | Firebase Firestore |

## Samling, dokument og felt

Firestore har tre nivåer. En samling (collection) inneholder dokumenter. Et dokument inneholder felt, og hvert felt har et navn og en verdi. Et dokument ligner på et JavaScript-objekt.

Eksemplet videre er en leseliste. Samlingen heter `boker`, og hvert dokument er én bok:

| Felt | Verdi | Type |
|---|---|---|
| `tittel` | "Sult" | tekst (string) |
| `sider` | 190 | tall (number) |
| `lest` | false | boolsk (boolean) |

Firebase gir hvert dokument en unik id. Den trenger du når dokumentet skal endres eller slettes.

## Filene i prosjektet

Alt som skal på nett, ligger i mappen `public`.

```text
leseliste/
    firebase.json
    public/
        index.html
        css/style.css
        script/db.js
        script/script.js
```

`db.js` har bare oppsettet av databasen. Koden din står i `script.js`. Da er oppsettet likt i alle prosjekter, og du bytter bare verdiene i `firebaseConfig`.

## db.js kobler til databasen

Verdiene i `firebaseConfig` kopierer du fra Firebase, under Project settings og Your apps.

```js
// Setter opp databasen og gjør den tilgjengelig for andre filer
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "din-apiKey",
    authDomain: "ditt-prosjekt.firebaseapp.com",
    projectId: "ditt-prosjekt"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };
```

`export` gjør at andre filer kan hente `db`.

## script.js bruker databasen

```js
// Henter databasen og funksjonene vi trenger
import { db } from "./db.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const bookCollection = collection(db, "boker");
console.log("Databasen er klar");
```

I `index.html` må `script.js` lastes som en modul. Ellers virker ikke `import`. `db.js` trenger ingen egen linje, fordi `script.js` henter den.

```html
<script type="module" src="script/script.js"></script>
```

Åpne siden med Live Server. En modul virker ikke når du dobbeltklikker på HTML-fila.

## Reglene bestemmer hvem som får lese og skrive

Når du lager databasen, velger du mellom to utgangspunkt:

- **Test mode:** alle kan lese og skrive fram til en dato. Etter datoen stopper alt.
- **Production mode:** ingen kan lese eller skrive før du lager regler.

Med åpne regler kan hvem som helst lese, endre og slette alt. Det holder til øving, men ikke til ekte data. Legg aldri inn ekte personopplysninger.

Verdiene i `firebaseConfig` er ikke hemmelige. De sendes til nettleseren til alle som åpner siden. Det er reglene som beskytter dataene. Passord og andre hemmeligheter skal derimot aldri stå i koden på en nettside.

## Publisere siden

1. Åpne prosjektmappen i VS Code, ikke mappen `public`.
2. Skriv `firebase init hosting` i terminalen første gang. Velg prosjektet ditt, og bruk `public` som mappe.
3. Skriv `firebase deploy` hver gang du vil legge ut en ny versjon.

Husk at siden blir offentlig. Du må ha lov til å bruke bildene på den.
