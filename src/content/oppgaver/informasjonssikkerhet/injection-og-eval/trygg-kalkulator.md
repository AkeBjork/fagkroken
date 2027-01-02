---
tittel: En trygg kalkulator
niva: middels
rekkefolge: 2
---

Lag en kalkulator som ikke bruker `eval`.

a) Lag en funksjon som tar imot en tekst som `"12 * 3"`, og deler den i tre deler.

b) Gjør om det første og det siste til tall, og regn ut svaret for `+`, `-`, `*` og `/`.

c) Returner en feilmelding når noe er ugyldig.

d) Test med `"12 * 3"`, `"7 + to"`, `"8 / 0"` og `"slett alt"`.

## Hint

Del teksten ved mellomrom med `split`. Sjekk først at det ble tre deler.

## Løsning

```js
// Regner ut enkle stykker uten eval
function calculate(text) {
    let parts = text.split(" ");
    if (parts.length !== 3) {
        return "Skriv for eksempel 12 * 3";
    }
    let firstNumber = Number(parts[0]);
    let lastNumber = Number(parts[2]);
    if (isNaN(firstNumber) || isNaN(lastNumber)) {
        return "Ugyldig tall";
    }
    if (parts[1] === "+") {
        return firstNumber + lastNumber;
    } else if (parts[1] === "-") {
        return firstNumber - lastNumber;
    } else if (parts[1] === "*") {
        return firstNumber * lastNumber;
    } else if (parts[1] === "/" && lastNumber !== 0) {
        return firstNumber / lastNumber;
    }
    return "Ugyldig regnestykke";
}

for (let text of ["12 * 3", "7 + to", "8 / 0", "slett alt"]) {
    console.log(calculate(text));
}
```

```python
# Regner ut enkle stykker uten eval
def calculate(text):
    parts = text.split(" ")
    if len(parts) != 3:
        return "Skriv for eksempel 12 * 3"
    try:
        firstNumber = int(parts[0])
        lastNumber = int(parts[2])
    except ValueError:
        return "Ugyldig tall"
    if parts[1] == "+":
        return firstNumber + lastNumber
    elif parts[1] == "-":
        return firstNumber - lastNumber
    elif parts[1] == "*":
        return firstNumber * lastNumber
    elif parts[1] == "/" and lastNumber != 0:
        return firstNumber / lastNumber
    return "Ugyldig regnestykke"

for text in ["12 * 3", "7 + to", "8 / 0", "slett alt"]:
    print(calculate(text))
```

```text
36
Ugyldig tall
Ugyldig regnestykke
Skriv for eksempel 12 * 3
```

Bare fire regnetegn er lov. Alt annet blir avvist.
