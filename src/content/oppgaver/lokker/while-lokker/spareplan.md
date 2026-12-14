---
tittel: Spareplan
niva: middels
rekkefolge: 2
---

Du har 500 kr og sparer 150 kr hver uke. Målet er å ha minst 2000 kr.

a) Lagre de tre beløpene i variabler.

b) Bruk en `while`-løkke til å finne hvor mange uker det tar.

c) Skriv ut svaret slik: `Etter 10 uker har du 2000 kr.`

## Hint

Du vet ikke på forhånd hvor mange uker det tar, derfor passer `while`. Lag en variabel som teller ukene, og legg til 1 i hver runde.

## Løsning

### JavaScript

```js
// Hvor mange uker tar det å spare til målet?
let balance = 500;
let weeklyAmount = 150;
let goal = 2000;
let weeks = 0;
while (balance < goal) {
    balance += weeklyAmount;
    weeks += 1;
}
console.log(`Etter ${weeks} uker har du ${balance} kr.`);
```

### Python

```python
# Hvor mange uker tar det å spare til målet?
balance = 500
weeklyAmount = 150
goal = 2000
weeks = 0
while balance < goal:
    balance += weeklyAmount
    weeks += 1
print(f"Etter {weeks} uker har du {balance} kr.")
```

### Utskrift

```text
Etter 10 uker har du 2000 kr.
```

Prøv å endre målet til 2100 kr. Da trenger du 11 uker, og du ender på 2150 kr, fordi løkka stopper først når du har minst like mye som målet.
