---
tittel: Aldersgrense
niva: grunnleggende
rekkefolge: 1
---

En film har aldersgrense på 15 år.

a) Lag et skjema der brukeren skriver alderen sin.

b) Vis om brukeren får se filmen.

c) Er tallet negativt eller over 120, skal siden be om en ekte alder.

## Hint

Gjør om verdien med `Number()`. Sjekk ugyldige tall først.

## Løsning

```html
<form id="aldersskjema">
    <label for="alder">Hvor gammel er du?</label>
    <input type="number" id="alder" required>
    <button type="submit">Sjekk</button>
</form>
<p id="svar" role="status"></p>
```

```js
"use strict";
// Sjekker alderen mot aldersgrensen på 15 år
const formEl = document.querySelector("#aldersskjema");
const ageEl = document.querySelector("#alder");
const answerEl = document.querySelector("#svar");

function checkAge(event) {
    event.preventDefault();
    const age = Number(ageEl.value);
    if (age < 0 || age > 120) {
        answerEl.textContent = "Skriv en alder fra 0 til 120.";
    } else if (age >= 15) {
        answerEl.textContent = "Du kan se filmen.";
    } else {
        answerEl.textContent = "Filmen har aldersgrense på 15 år.";
    }
}

formEl.addEventListener("submit", checkAge);
```
