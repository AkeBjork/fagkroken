---
tittel: La brukeren ombestemme seg
niva: utfordring
rekkefolge: 3
---

Bygg videre på samtykkelappen i forklaringen.

a) Tell hvor mange ganger siden er åpnet, men bare hvis brukeren har svart ja.

b) Lag en knapp nederst på siden som lar brukeren endre svaret.

c) Når brukeren trekker samtykket, skal det som er lagret om besøkene, slettes.

d) Hvorfor må du lagre svaret også når brukeren sier nei? Er det greit uten samtykke?

## Hint

Lag én funksjon som teller, og kall den bare når svaret er `"ja"`.

## Løsning

```html
<div id="samtykke">
    <p>Kan vi telle hvor ofte du besøker siden?</p>
    <button type="button" id="ja">Ja</button>
    <button type="button" id="nei">Nei</button>
</div>
<p id="status" role="status"></p>
<button type="button" id="endre">Endre samtykke</button>
```

```js
"use strict";
// Teller besøk bare når brukeren har samtykket
const consentEl = document.querySelector("#samtykke");
const statusEl = document.querySelector("#status");
const yesEl = document.querySelector("#ja");
const noEl = document.querySelector("#nei");
const changeEl = document.querySelector("#endre");

function countVisit() {
    const visits = Number(localStorage.getItem("besok")) + 1;
    localStorage.setItem("besok", visits);
    statusEl.textContent = "Besøk: " + visits;
}

function saveConsent(event) {
    const answer = event.target.id;
    localStorage.setItem("samtykke", answer);
    consentEl.hidden = true;
    if (answer === "ja") {
        countVisit();
    } else {
        localStorage.removeItem("besok");
        statusEl.textContent = "Vi teller ikke besøkene dine.";
    }
}

function askAgain() {
    consentEl.hidden = false;
    yesEl.focus();
}

const savedAnswer = localStorage.getItem("samtykke");
if (savedAnswer !== null) {
    consentEl.hidden = true;
}
if (savedAnswer === "ja") {
    countVisit();
}
yesEl.addEventListener("click", saveConsent);
noEl.addEventListener("click", saveConsent);
changeEl.addEventListener("click", askAgain);
```

Uten et lagret nei måtte siden spurt på nytt hver gang. Å huske svaret er nødvendig for å følge valget til brukeren, og det sier lite om hvem brukeren er.
