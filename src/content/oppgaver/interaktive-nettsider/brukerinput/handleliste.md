---
tittel: Handleliste
niva: middels
rekkefolge: 2
---

a) Lag et skjema der brukeren kan legge til varer i en liste på siden.

b) Tomme varer skal ikke legges til. Husk mellomrom.

c) Feltet skal tømmes og være klart til neste vare.

d) Et klikk på en vare skal fjerne den. Sørg for at det også virker med tastatur.

## Hint

`trim()` fjerner mellomrom før og etter teksten. `focus()` setter markøren i feltet.

En knapp inni hvert listepunkt virker med tastatur.

## Løsning

```html
<form id="skjema">
    <label for="vare">Ny vare</label>
    <input type="text" id="vare">
    <button type="submit">Legg til</button>
</form>
<ul id="liste"></ul>
```

```js
"use strict";
// Handleliste der varer kan legges til og fjernes
const formEl = document.querySelector("#skjema");
const inputEl = document.querySelector("#vare");
const listEl = document.querySelector("#liste");

function addItem(event) {
    event.preventDefault();
    const text = inputEl.value.trim();
    if (text !== "") {
        const itemEl = document.createElement("li");
        itemEl.textContent = text + " ";

        const deleteEl = document.createElement("button");
        deleteEl.type = "button";
        deleteEl.textContent = "Fjern " + text;
        deleteEl.addEventListener("click", () => itemEl.remove());

        itemEl.appendChild(deleteEl);
        listEl.appendChild(itemEl);
    }
    inputEl.value = "";
    inputEl.focus();
}

formEl.addEventListener("submit", addItem);
```

Teksten fra brukeren vises med `textContent`, så HTML i feltet blir vist som vanlig tekst.
