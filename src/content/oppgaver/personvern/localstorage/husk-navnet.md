---
tittel: Husk navnet
niva: grunnleggende
rekkefolge: 1
---

a) Lag et skjema der brukeren skriver navnet sitt. Lagre det i localStorage.

b) Når siden åpnes igjen, skal det stå «Velkommen tilbake» og navnet.

c) Lag en knapp som glemmer navnet.

## Hint

Sjekk om verdien er `null` når siden åpnes.

## Løsning

```html
<p id="hilsen">Velkommen!</p>
<form id="skjema">
    <label for="navn">Navn</label>
    <input type="text" id="navn" required>
    <button type="submit">Husk meg</button>
</form>
<button type="button" id="glem">Glem meg</button>
```

```js
"use strict";
// Husker navnet mellom hvert besøk
const greetingEl = document.querySelector("#hilsen");
const formEl = document.querySelector("#skjema");
const nameEl = document.querySelector("#navn");
const forgetEl = document.querySelector("#glem");

const savedName = localStorage.getItem("navn");
if (savedName !== null) {
    greetingEl.textContent = "Velkommen tilbake, " + savedName + "!";
}

function saveName(event) {
    event.preventDefault();
    localStorage.setItem("navn", nameEl.value);
    greetingEl.textContent = "Hei, " + nameEl.value + "!";
}

function forgetName() {
    localStorage.removeItem("navn");
    greetingEl.textContent = "Navnet er slettet.";
}

formEl.addEventListener("submit", saveName);
forgetEl.addEventListener("click", forgetName);
```
