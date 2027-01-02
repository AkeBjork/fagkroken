---
quiz:
    - type: flervalg
      tekst: Hva stopper en person som ikke er logget inn, fra å lese databasen?
      valg: [Reglene i Firestore, At innholdet er skjult med CSS, At knappen er borte, At koden ligger i en egen fil]
      riktig: 1
      hint: Hva kan brukeren endre i sin egen nettleser?
      forklaring: Alt i nettleseren kan endres av brukeren. Reglene sjekkes på serveren.
    - type: flervalg
      tekst: 'Hva er `user` i `onAuthStateChanged` når ingen er logget inn?'
      valg: ['`null`', '`0`', 'En tom tekst', '`false`']
      riktig: 1
      hint: Det betyr «ingenting».
      forklaring: Derfor kan du skrive `if (user)` for å sjekke om noen er logget inn.
    - type: flervalg
      tekst: 'Regelen er `allow read, write: if request.auth != null;`. Hvem slipper inn?'
      valg: [Alle som har logget inn med en Google-konto, Bare du, Bare klassen din, Ingen]
      riktig: 1
      hint: Hvem kan lage en Google-konto?
      forklaring: Regelen krever innlogging, men den sjekker ikke hvem det er.
---

Med innlogging vet nettsiden hvem brukeren er. Firebase tar seg av passordet, så du aldri ser det eller lagrer det.

Du bør først ha et prosjekt som virker med [Firestore](../../firebase/oppsett/).

## Slå på innlogging

I Firebase på nettet:

1. Åpne «Authentication», og trykk «Get started».
2. Velg «Google» under «Sign-in method», og slå den på.
3. Velg en e-postadresse for support, og lagre.

## Gjør auth tilgjengelig

Legg til `import` øverst i `db.js`, og de to andre linjene nederst:

```js
// Lager auth i tillegg til databasen
import { getAuth } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";

const auth = getAuth(app);
export { auth };
```

## Knapper for å logge inn og ut

```html
<button id="logg-inn">Logg inn med Google</button>
<button id="logg-ut" class="skjult">Logg ut</button>
<main id="innhold" class="skjult">
    <h1 id="hilsen"></h1>
</main>
```

```css
.skjult {
    display: none;
}
```

```js
// Logger inn og ut, og viser innholdet bare for dem som er logget inn
import { auth } from "./db.js";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";

let loginEl = document.querySelector("#logg-inn");
let logoutEl = document.querySelector("#logg-ut");
let mainEl = document.querySelector("#innhold");
let greetingEl = document.querySelector("#hilsen");
let provider = new GoogleAuthProvider();

loginEl.addEventListener("click", logIn);
logoutEl.addEventListener("click", logOut);
onAuthStateChanged(auth, showUser);

async function logIn() {
    try {
        await signInWithPopup(auth, provider);
    } catch (error) {
        console.log("Innloggingen ble avbrutt:", error.code);
    }
}

function logOut() {
    signOut(auth);
}

function showUser(user) {
    if (user) {
        greetingEl.textContent = "Hei, " + user.displayName;
        mainEl.classList.remove("skjult");
        logoutEl.classList.remove("skjult");
        loginEl.classList.add("skjult");
    } else {
        mainEl.classList.add("skjult");
        logoutEl.classList.add("skjult");
        loginEl.classList.remove("skjult");
    }
}
```

- `signInWithPopup` åpner vinduet til Google. Brukeren kan lukke det, derfor `try` og `catch`.
- `onAuthStateChanged` kaller `showUser` når siden åpnes, og hver gang noen logger inn eller ut.
- `user` er `null` når ingen er logget inn.

Lukkes ikke vinduet, eller får du `auth/unauthorized-domain`, må du sjekke adressen. Den må stå under «Authentication» → «Settings» → «Authorized domains». `localhost` er ikke det samme som `127.0.0.1`, som Live Server ofte bruker. Bytt i så fall til `localhost` i adressefeltet.

## Skjult er ikke det samme som sikkert

CSS skjuler innholdet på skjermen. Alle kan likevel se koden og endre siden i sin egen nettleser. Sikkerheten ligger i **reglene** i Firestore:

```text
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /brukere/{uid}/boker/{bok} {
            allow read, write: if request.auth != null && request.auth.uid == uid;
        }
    }
}
```

Hver bruker får sin egen samling, og kan bare lese og endre den. `uid` er en unik id som Firebase gir hver bruker. I koden blir stien `collection(db, "brukere", auth.currentUser.uid, "boker")`.

Skriver du bare `request.auth != null`, slipper alle med en Google-konto inn i alt. Det er ofte for åpent.

## Personvern

Navn, e-post og bilde er personopplysninger.

- Vis og lagre bare det du trenger.
- Fortell brukeren hva du lagrer og hvorfor.
- Test med din egen konto, og ikke be medelever om å logge inn på en uferdig side.
