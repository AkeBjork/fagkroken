---
tittel: Let i gjestelista
niva: middels
rekkefolge: 2
---

En gjesteliste har navnene Ali, Berit, Chen, Dina og Emil.

a) Lag et program som leter etter Chen, og slutter å lete når navnet er funnet.

b) Skriv ut hvert navn som blir sjekket, så du ser at løkka stopper.

c) Skriv til slutt ut om navnet ble funnet. Test også med et navn som ikke står på lista.

```text
Sjekker Ali
Sjekker Berit
Sjekker Chen
Chen står på lista.
```

## Hint

Lag en variabel som er usann før løkka, og gjør den sann når navnet er funnet. Da vet du svaret etter løkka.

## Løsning

### JavaScript

```js
// Leter etter et navn og stopper når det er funnet
let guests = ["Ali", "Berit", "Chen", "Dina", "Emil"];
let searchName = "Chen";
let found = false;
for (let i = 0; i < guests.length; i++) {
    console.log(`Sjekker ${guests[i]}`);
    if (guests[i] === searchName) {
        found = true;
        break;
    }
}
if (found) {
    console.log(`${searchName} står på lista.`);
} else {
    console.log(`${searchName} står ikke på lista.`);
}
```

### Python

```python
# Leter etter et navn og stopper når det er funnet
guests = ["Ali", "Berit", "Chen", "Dina", "Emil"]
searchName = "Chen"
found = False
for guest in guests:
    print(f"Sjekker {guest}")
    if guest == searchName:
        found = True
        break
if found:
    print(f"{searchName} står på lista.")
else:
    print(f"{searchName} står ikke på lista.")
```

### Utskrift

```text
Sjekker Ali
Sjekker Berit
Sjekker Chen
Chen står på lista.
```

Det er lett å skrive «står ikke på lista» inne i løkka. Da kommer meldingen for hvert navn som ikke passer, også når navnet står lenger ned.
