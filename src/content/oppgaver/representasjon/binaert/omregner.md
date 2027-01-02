---
tittel: Lag din egen omregner
niva: utfordring
rekkefolge: 3
---

a) Lag en funksjon i JavaScript som får et helt tall og returnerer det som en binær tekst. Ikke bruk `toString(2)`.

b) Test med 77, 8 og 0.

c) Bruk `toString(2)` til å kontrollere at funksjonen gir riktig svar for alle tall fra 0 til 255.

```text
1001101
1000
0
Alle er riktige
```

## Hint

Del tallet på 2 om og om igjen. Resten er 0 eller 1, og restene er sifrene fra høyre mot venstre.

Hva skal skje når tallet er 0?

## Løsning

```js
// Gir et helt tall som binær tekst
function toBinary(number) {
    if (number === 0) {
        return "0";
    }
    let digits = "";
    while (number > 0) {
        digits = (number % 2) + digits;
        number = Math.floor(number / 2);
    }
    return digits;
}

console.log(toBinary(77));
console.log(toBinary(8));
console.log(toBinary(0));

// Sammenligner med den innebygde metoden
let isCorrect = true;
for (let i = 0; i <= 255; i++) {
    if (toBinary(i) !== i.toString(2)) {
        isCorrect = false;
    }
}
if (isCorrect) {
    console.log("Alle er riktige");
}
```

```text
1001101
1000
0
Alle er riktige
```

Det nye sifferet settes foran de andre, fordi restene kommer i motsatt rekkefølge.
