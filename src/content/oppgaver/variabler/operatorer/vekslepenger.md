---
tittel: Vekslepenger
niva: utfordring
rekkefolge: 3
---

En automat skal gi tilbake 87 kr med færrest mulig mynter. Den har mynter på 20, 10, 5 og 1 krone.

a) Regn ut hvor mange det blir av hver mynt.

b) Regn ut hvor mange mynter det blir til sammen.

c) Skriv programmet så det også virker for andre beløp. Test med 99 kr.

```text
20 kr: 4
10 kr: 0
5 kr: 1
1 kr: 2
Mynter til sammen: 7
```

## Hint

Start med den største mynten. Hvor mange går det av den? Hva er resten, som de mindre myntene må dekke?

## Løsning 1

### JavaScript

```js
// Finner færrest mulig mynter
let rest = 87;
let twenties = Math.floor(rest / 20);
rest %= 20;
let tens = Math.floor(rest / 10);
rest %= 10;
let fives = Math.floor(rest / 5);
rest %= 5;
console.log(`20 kr: ${twenties}`);
console.log(`10 kr: ${tens}`);
console.log(`5 kr: ${fives}`);
console.log(`1 kr: ${rest}`);
console.log(`Mynter til sammen: ${twenties + tens + fives + rest}`);
```

### Python

```python
# Finner færrest mulig mynter
rest = 87
twenties = rest // 20
rest %= 20
tens = rest // 10
rest %= 10
fives = rest // 5
rest %= 5
print(f"20 kr: {twenties}")
print(f"10 kr: {tens}")
print(f"5 kr: {fives}")
print(f"1 kr: {rest}")
print(f"Mynter til sammen: {twenties + tens + fives + rest}")
```

### Utskrift

```text
20 kr: 4
10 kr: 0
5 kr: 1
1 kr: 2
Mynter til sammen: 7
```

## Løsning 2

De samme linjene gjentas for hver mynt. Med en liste og en løkke slipper du det, og det er lett å legge til flere mynter.

### JavaScript

```js
// Finner færrest mulig mynter med en løkke
let coins = [20, 10, 5, 1];
let rest = 87;
let coinCount = 0;
for (let i = 0; i < coins.length; i++) {
    let count = Math.floor(rest / coins[i]);
    rest %= coins[i];
    coinCount += count;
    console.log(`${coins[i]} kr: ${count}`);
}
console.log(`Mynter til sammen: ${coinCount}`);
```

### Python

```python
# Finner færrest mulig mynter med en løkke
coins = [20, 10, 5, 1]
rest = 87
coinCount = 0
for coin in coins:
    count = rest // coin
    rest %= coin
    coinCount += count
    print(f"{coin} kr: {count}")
print(f"Mynter til sammen: {coinCount}")
```

### Utskrift

```text
20 kr: 4
10 kr: 0
5 kr: 1
1 kr: 2
Mynter til sammen: 7
```
