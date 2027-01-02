---
quiz:
    - type: flervalg
      tekst: 'Brukeren skriver 5 i et tallfelt. Hva er `inputEl.value + 1`?'
      valg: [Teksten `51`, Tallet 6, En feilmelding, Tallet 5]
      riktig: 1
      hint: Hvilken datatype har verdien i et felt?
      forklaring: '`value` er alltid tekst. Bruk `Number(inputEl.value)` for å regne.'
    - type: flervalg
      tekst: 'Hva gjør `event.preventDefault()` når et skjema sendes?'
      valg: [Hindrer at siden lastes på nytt, Tømmer feltene, Sjekker om svarene er riktige, Lagrer svarene]
      riktig: 1
      hint: Hva gjør nettleseren vanligvis med et skjema?
      forklaring: Nettleseren sender skjemaet og laster siden på nytt. Da forsvinner det JavaScript har vist.
    - type: flervalg
      tekst: Hvordan leser du om en avkryssingsboks er krysset av?
      valg: ['`boxEl.checked`', '`boxEl.value`', '`boxEl.textContent`', '`boxEl.on`']
      riktig: 1
      hint: Svaret skal være `true` eller `false`.
      forklaring: '`checked` er `true` når boksen er krysset av.'
    - type: flervalg
      tekst: 'Hva binder en `<label>` til riktig felt?'
      valg: ['At `for` er lik `id` på feltet', At de står på samme linje, At de har samme `class`, At teksten slutter med kolon]
      riktig: 1
      hint: To attributter må ha samme verdi.
      forklaring: Da kan brukeren klikke på teksten, og skjermleseren leser opp hva feltet er til.
---

Et skjema lar brukeren skrive og velge. JavaScript leser svarene, sjekker dem og viser et resultat.

## Et enkelt skjema

```html
<form id="skjema">
    <label for="navn">Hva heter du?</label>
    <input type="text" id="navn">
    <button type="submit">Send</button>
</form>
<p id="svar" role="status"></p>
```

```js
"use strict";
// Hilser på brukeren når skjemaet sendes
const formEl = document.querySelector("#skjema");
const nameEl = document.querySelector("#navn");
const answerEl = document.querySelector("#svar");

function greet(event) {
    event.preventDefault();
    answerEl.textContent = "Hei, " + nameEl.value + "!";
}

formEl.addEventListener("submit", greet);
```

- `value` er det som står i feltet.
- `preventDefault()` hindrer at siden lastes på nytt.
- Lytt etter `submit` på skjemaet, ikke `click` på knappen. Da virker også Enter.
- `role="status"` gjør at skjermlesere leser opp svaret når det kommer.

## Les verdien inni funksjonen

Verdien må hentes når brukeren sender skjemaet. Leser du den øverst i filen, er feltet fortsatt tomt.

## Ulike felter

| Felt | HTML | Les med |
|---|---|---|
| tekst | `<input type="text">` | `value` |
| tall | `<input type="number">` | `value` og `Number()` |
| e-post | `<input type="email">` | `value` |
| dato | `<input type="date">` | `value` |
| lang tekst | `<textarea>` | `value` |
| nedtrekksliste | `<select>` med `<option>` | `value` |
| avkryssing | `<input type="checkbox">` | `checked` |
| ett av flere | `<input type="radio">` | `value` på den som er valgt |

Riktig type gir riktig tastatur på mobilen.

## Tall er tekst først

```html
<form id="billettskjema">
    <label for="antall">Antall billetter</label>
    <input type="number" id="antall" min="1" max="10">
    <button type="submit">Regn ut</button>
</form>
<p id="pris" role="status"></p>
```

```js
// Regner ut prisen, og sjekker antallet først
const ticketFormEl = document.querySelector("#billettskjema");
const countEl = document.querySelector("#antall");
const priceEl = document.querySelector("#pris");

function showPrice(event) {
    event.preventDefault();
    const count = Number(countEl.value);
    if (count < 1 || count > 10) {
        priceEl.textContent = "Skriv et tall fra 1 til 10.";
    } else {
        priceEl.textContent = "Det blir " + count * 120 + " kr.";
    }
}

ticketFormEl.addEventListener("submit", showPrice);
```

Et tomt felt blir 0 med `Number`. Her blir det stoppet fordi 0 er mindre enn 1.

## Sjekk i HTML og i JavaScript

Nettleseren kan sjekke det enkleste for deg:

| Attributt | Krav |
|---|---|
| `required` | feltet må fylles ut |
| `min` og `max` | minste og største tall |
| `minlength` og `maxlength` | antall tegn |

Alt som kjører i nettleseren, kan brukeren endre. På ekte nettsteder må serveren eller databasen derfor sjekke på nytt.

Skriv feilmeldinger som forteller hva brukeren skal gjøre: «Skriv et tall fra 1 til 10», ikke bare «Feil».

## Nedtrekksliste og avkryssing

```html
<label for="storrelse">Størrelse</label>
<select id="storrelse">
    <option value="liten">Liten</option>
    <option value="stor">Stor</option>
</select>

<input type="checkbox" id="krem">
<label for="krem">Med krem</label>
```

```js
// Leser valgene
const sizeEl = document.querySelector("#storrelse");
const creamEl = document.querySelector("#krem");

function showOrder() {
    let order = sizeEl.value + " kakao";
    if (creamEl.checked) {
        order += " med krem";
    }
    console.log(order);
}

sizeEl.addEventListener("change", showOrder);
creamEl.addEventListener("change", showOrder);
```

## Radioknapper

Radioknapper med samme `name` hører sammen, og bare én kan velges. `<fieldset>` og `<legend>` gir gruppen et navn.

```html
<fieldset>
    <legend>Hvordan vil du reise?</legend>
    <input type="radio" name="reise" id="buss" value="buss" checked>
    <label for="buss">Buss</label>
    <input type="radio" name="reise" id="tog" value="tog">
    <label for="tog">Tog</label>
</fieldset>
```

```js
// Henter den radioknappen som er valgt akkurat nå
function getTravelChoice() {
    const chosenEl = document.querySelector("input[name='reise']:checked");
    return chosenEl.value;
}
```
