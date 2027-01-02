---
tittel: Bestill kakao
niva: utfordring
rekkefolge: 3
---

Liten kakao koster 35 kr og stor koster 45 kr. Krem koster 8 kr ekstra per kopp.

a) Lag et skjema med størrelse, antall og valg av krem.

b) Prisen skal oppdateres med en gang brukeren endrer noe.

c) Når skjemaet sendes, skal det stå en kvittering på siden. Ugyldig antall skal gi en forklarende melding.

d) Legg prisene slik at det er lett å endre dem eller legge til en størrelse.

## Hint

Lag én funksjon som regner ut og returnerer prisen. Bruk den både når noe endres, og når skjemaet sendes.

Et objekt med prisene gjør at du kan slå opp med verdien fra nedtrekkslisten.

## Løsning

```html
<form id="bestilling">
    <label for="storrelse">Størrelse</label>
    <select id="storrelse">
        <option value="liten">Liten</option>
        <option value="stor">Stor</option>
    </select>

    <label for="antall">Antall</label>
    <input type="number" id="antall" value="1" min="1" max="20">

    <input type="checkbox" id="krem">
    <label for="krem">Med krem</label>

    <p>Pris: <span id="pris">35</span> kr</p>
    <button type="submit">Bestill</button>
</form>
<p id="kvittering" role="status"></p>
```

```js
"use strict";
// Regner ut prisen på kakao og viser en kvittering
const prices = {
    liten: 35,
    stor: 45
};
const CREAM_PRICE = 8;

const formEl = document.querySelector("#bestilling");
const sizeEl = document.querySelector("#storrelse");
const countEl = document.querySelector("#antall");
const creamEl = document.querySelector("#krem");
const priceEl = document.querySelector("#pris");
const receiptEl = document.querySelector("#kvittering");

function getPrice() {
    let price = prices[sizeEl.value];
    if (creamEl.checked) {
        price += CREAM_PRICE;
    }
    return price * Number(countEl.value);
}

function showPrice() {
    priceEl.textContent = getPrice();
}

function placeOrder(event) {
    event.preventDefault();
    const count = Number(countEl.value);
    if (count < 1 || count > 20) {
        receiptEl.textContent = "Velg fra 1 til 20 kopper.";
    } else {
        receiptEl.textContent = `Takk! ${count} ${sizeEl.value} kakao, ${getPrice()} kr.`;
    }
}

formEl.addEventListener("input", showPrice);
formEl.addEventListener("submit", placeOrder);
```

Lytteren for `input` står på skjemaet og får med seg endringer i alle feltene. En ny størrelse trenger bare én linje i `prices` og én `<option>`.
