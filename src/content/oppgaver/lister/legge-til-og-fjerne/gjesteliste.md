---
tittel: Gjesteliste uten duplikater
niva: middels
rekkefolge: 2
inndata: [Nora, Jonas, Nora, Selma, stopp]
---

Lag et program der brukeren skriver inn gjester, én om gangen, til brukeren skriver «stopp».

a) Legg hvert navn i en liste.

b) Legg bare til navnet hvis det ikke er med fra før. Skriv en melding når det allerede står der.

c) Skriv ut alle gjestene til slutt.

```text
Nora står allerede på lista.
Gjester: Nora, Jonas, Selma
```

## Hint

Les inn det første navnet før løkka, og det neste nederst i løkka. Da blir «stopp» aldri lagt til.

## Løsning

### JavaScript

```js
// Leser inn gjester til brukeren skriver stopp
let guests = [];
let guest = prompt("Navn (eller stopp): ");
while (guest !== "stopp") {
    if (guests.includes(guest)) {
        console.log(`${guest} står allerede på lista.`);
    } else {
        guests.push(guest);
    }
    guest = prompt("Navn (eller stopp): ");
}
console.log(`Gjester: ${guests.join(", ")}`);
```

### Python

```python
# Leser inn gjester til brukeren skriver stopp
guests = []
guest = input("Navn (eller stopp): ")
while guest != "stopp":
    if guest in guests:
        print(f"{guest} står allerede på lista.")
    else:
        guests.append(guest)
    guest = input("Navn (eller stopp): ")
print("Gjester:", ", ".join(guests))
```
