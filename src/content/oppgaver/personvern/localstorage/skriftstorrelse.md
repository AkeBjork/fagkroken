---
tittel: Velg skriftstørrelse
niva: utfordring
rekkefolge: 3
---

Lag en innstilling der leseren kan velge liten, vanlig eller stor skrift.

a) Bruk radioknapper, og endre skriften med en klasse.

b) Husk valget til neste besøk. Riktig radioknapp skal også være valgt da.

c) Hva skjer hvis noen har endret den lagrede verdien til noe ugyldig? Gjør koden trygg mot det.

d) Hvilke opplysninger lagrer du nå om brukeren? Er det et problem?

## Hint

Legg de gyldige valgene i en liste. `includes` forteller om verdien er med.

## Løsning

```html
<fieldset id="skrift">
    <legend>Skriftstørrelse</legend>
    <input type="radio" name="skrift" id="liten" value="liten">
    <label for="liten">Liten</label>
    <input type="radio" name="skrift" id="vanlig" value="vanlig">
    <label for="vanlig">Vanlig</label>
    <input type="radio" name="skrift" id="stor" value="stor">
    <label for="stor">Stor</label>
</fieldset>
```

```css
.liten {
    font-size: 0.875rem;
}

.vanlig {
    font-size: 1rem;
}

.stor {
    font-size: 1.5rem;
}
```

```js
"use strict";
// Husker valgt skriftstørrelse
const sizes = ["liten", "vanlig", "stor"];
const sizeEl = document.querySelector("#skrift");

function setSize(newSize) {
    for (let i = 0; i < sizes.length; i++) {
        document.body.classList.remove(sizes[i]);
    }
    document.body.classList.add(newSize);
    document.querySelector("#" + newSize).checked = true;
}

function changeSize(event) {
    setSize(event.target.value);
    localStorage.setItem("skrift", event.target.value);
}

let savedSize = localStorage.getItem("skrift");
if (!sizes.includes(savedSize)) {
    savedSize = "vanlig";
}
setSize(savedSize);
sizeEl.addEventListener("change", changeSize);
```

Listen med gyldige valg stopper både `null` og verdier noen har endret.

Det lagres bare et valg brukeren selv har bedt om, og det sendes ikke videre. Det er et lite inngrep i personvernet, men det er likevel ryddig å fortelle om det.
