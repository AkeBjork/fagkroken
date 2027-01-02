---
quiz:
    - type: flervalg
      tekst: 'Hva slags verdi gir `localStorage.getItem("poeng")` når noe er lagret?'
      valg: [Alltid tekst, Alltid et tall, Den samme typen som ble lagret, Et objekt]
      riktig: 1
      hint: Lageret kan bare ta vare på én datatype.
      forklaring: Gjør om med `Number()` før du regner.
    - type: flervalg
      tekst: Hva får du hvis ingenting er lagret under nøkkelen?
      valg: ['`null`', '`0`', En tom tekst, En feilmelding]
      riktig: 1
      hint: Det betyr «ingen verdi».
      forklaring: Sjekk derfor om verdien er `null` første gang siden åpnes.
    - type: flervalg
      tekst: Hva bør du aldri lagre i localStorage?
      valg: [Passord, Valg av mørk eller lys bakgrunn, Rekord i et spill, Hvilken fane som sist var åpen]
      riktig: 1
      hint: Alle skript på siden kan lese det.
      forklaring: Innholdet er ikke beskyttet. Den som bruker maskinen, kan også lese det.
    - type: flervalg
      tekst: Du lagrer en rekord på PC-en og åpner siden på mobilen. Hva skjer?
      valg: [Rekorden er ikke der, Rekorden vises etter et minutt, Rekorden vises hvis du bruker samme nett, Siden virker ikke]
      riktig: 1
      hint: Hvor ligger dataene?
      forklaring: localStorage ligger i én nettleser på én maskin. En database trengs for å dele data mellom maskiner.
---

localStorage er et lite lager i nettleseren. Det som lagres der, er fortsatt der når siden lukkes og åpnes igjen.

## Lagre og hente

```js
// Lagrer navnet og henter det igjen
localStorage.setItem("navn", "Ugle");
const savedName = localStorage.getItem("navn");
console.log(savedName);
```

Hver verdi har en nøkkel, her `"navn"`.

| Kode | Gjør |
|---|---|
| `localStorage.setItem("navn", "Ugle")` | lagrer |
| `localStorage.getItem("navn")` | henter |
| `localStorage.removeItem("navn")` | sletter én verdi |
| `localStorage.clear()` | sletter alt siden har lagret |

## Alt er tekst

Tall blir til tekst når de lagres. Bruk `Number()` når du henter dem.

```js
// Teller hvor mange ganger siden er åpnet
let visits = Number(localStorage.getItem("besok"));
visits += 1;
localStorage.setItem("besok", visits);
document.querySelector("#besok").textContent = visits;
```

Er ingenting lagret, gir `getItem` verdien `null`. `Number(null)` er 0, så telleren virker også første gang.

## Husk et valg

```html
<button type="button" id="tema">Bytt mellom lys og mørk</button>
```

```js
// Husker om brukeren valgte mørk bakgrunn
const themeButtonEl = document.querySelector("#tema");

if (localStorage.getItem("tema") === "mork") {
    document.body.classList.add("mork");
}

function changeTheme() {
    document.body.classList.toggle("mork");
    if (document.body.classList.contains("mork")) {
        localStorage.setItem("tema", "mork");
    } else {
        localStorage.setItem("tema", "lys");
    }
}

themeButtonEl.addEventListener("click", changeTheme);
```

Koden gjør to ting: Den henter valget når siden åpnes, og lagrer det når brukeren bytter.

## Hvor ligger dataene?

- De ligger i nettleseren på denne maskinen, og sendes ikke til serveren av seg selv.
- De gjelder bare for dette nettstedet og denne nettleseren.
- De blir liggende til noen sletter dem.
- `sessionStorage` virker på samme måte, men tømmes når fanen lukkes.

Høyreklikk på siden, velg «Inspiser», og åpne «Application» for å se hva som er lagret.

Skal flere brukere eller maskiner se de samme dataene, trenger du en [database](../../firebase/oppsett/).

## Ikke til hemmeligheter

Alle skript på siden kan lese localStorage, og det kan også andre som bruker maskinen. Lagre aldri passord, fødselsnummer eller andre opplysninger som kan skade noen hvis de kommer på avveie.

Reglene om samtykke gjelder også localStorage, ikke bare [informasjonskapsler](../../personvern/informasjonskapsler/).
