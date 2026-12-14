---
tittel: Summen fra start til slutt
niva: utfordring
rekkefolge: 3
---

Lag et program som legger sammen alle heltallene fra ett tall til et annet, og viser regnestykket.

a) Lagre det første tallet i `firstNumber` og det siste i `lastNumber`. Prøv med 3 og 6.

b) Regn ut summen med en `for`-løkke.

c) Bygg opp regnestykket som tekst i den samme løkka, og skriv det ut slik:

```text
3 + 4 + 5 + 6 = 18
```

Det skal ikke stå `+` etter det siste tallet.

## Hint

Lag en tekstvariabel før løkka, for eksempel `calculation`, og legg til ett tall i hver runde med `+=`.

Tenk over hvor `+` skal stå: foran hvert tall, unntatt det første.

### Python

Et tall må gjøres om til tekst før det skjøtes sammen med tekst (konkatenering): `str(i)`.

## Løsning 1

Løkka går gjennom alle tallene. En `if` legger til `+` foran alle tallene unntatt det første.

### JavaScript

```js
// Summen fra firstNumber til lastNumber, med regnestykket
let firstNumber = 3;
let lastNumber = 6;
let totalAmount = 0;
let calculation = "";

for (let i = firstNumber; i <= lastNumber; i++) {
    totalAmount += i;
    if (i > firstNumber) {
        calculation += " + ";
    }
    calculation += i;
}
console.log(`${calculation} = ${totalAmount}`);
```

### Python

```python
# Summen fra firstNumber til lastNumber, med regnestykket
firstNumber = 3
lastNumber = 6
totalAmount = 0
calculation = ""

for i in range(firstNumber, lastNumber + 1):
    totalAmount += i
    if i > firstNumber:
        calculation += " + "
    calculation += str(i)
print(f"{calculation} = {totalAmount}")
```

### Utskrift

```text
3 + 4 + 5 + 6 = 18
```

## Løsning 2

Det første tallet legges inn før løkka. Da kan løkka starte på det neste tallet og alltid sette `+` foran, uten `if`.

### JavaScript

```js
// Summen fra firstNumber til lastNumber, med regnestykket
let firstNumber = 3;
let lastNumber = 6;
let totalAmount = firstNumber;
let calculation = `${firstNumber}`;

for (let i = firstNumber + 1; i <= lastNumber; i++) {
    totalAmount += i;
    calculation += ` + ${i}`;
}
console.log(`${calculation} = ${totalAmount}`);
```

### Python

```python
# Summen fra firstNumber til lastNumber, med regnestykket
firstNumber = 3
lastNumber = 6
totalAmount = firstNumber
calculation = str(firstNumber)

for i in range(firstNumber + 1, lastNumber + 1):
    totalAmount += i
    calculation += f" + {i}"
print(f"{calculation} = {totalAmount}")
```

### Utskrift

```text
3 + 4 + 5 + 6 = 18
```
