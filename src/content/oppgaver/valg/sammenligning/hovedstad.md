---
tittel: Hovedstadsquiz
niva: middels
rekkefolge: 2
inndata: [' OSLO ']
---

Lag et program som spør etter hovedstaden i Norge.

a) Skriv ut om svaret er riktig eller feil.

b) Godta svaret uansett om brukeren skriver store eller små bokstaver.

c) Godta også svar med mellomrom foran eller bak.

Skriver brukeren ` OSLO `, skal svaret være:

```text
Riktig!
```

## Hint

Gjør svaret likt fasiten før du sammenligner.

### JavaScript

`trim()` fjerner mellomrom foran og bak en tekst.

### Python

`strip()` fjerner mellomrom foran og bak en tekst.

## Løsning

### JavaScript

```js
// Spør etter hovedstaden og godtar ulike skrivemåter
let answer = prompt("Hva er hovedstaden i Norge?");
if (answer.trim().toLowerCase() === "oslo") {
    console.log("Riktig!");
} else {
    console.log("Det var ikke riktig.");
}
```

### Python

```python
# Spør etter hovedstaden og godtar ulike skrivemåter
answer = input("Hva er hovedstaden i Norge? ")
if answer.strip().lower() == "oslo":
    print("Riktig!")
else:
    print("Det var ikke riktig.")
```
