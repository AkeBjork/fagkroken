---
tittel: Hvor lang tid tar turen?
niva: utfordring
rekkefolge: 3
inndata: ['130', '80']
---

Lag et program som spør etter avstanden i kilometer og farten i km/t, og som regner ut reisetiden.

a) Regn ut tiden i timer som et desimaltall.

b) Gjør om til hele timer og minutter. Rund av til nærmeste minutt.

c) Skriv ut svaret. 130 km i 80 km/t gir dette:

```text
Turen tar 1 t 38 min.
```

d) Test med 119,9 km i 60 km/t. Får du 1 t 60 min? Da må noe endres.

## Hint

Tid er avstand delt på fart. Regn om alt til minutter først, og rund av da. Del deretter opp i timer og minutter.

## Løsning

### JavaScript

```js
// Regner ut reisetiden i timer og minutter
let distance = Number(prompt("Avstand i km:"));
let speed = Number(prompt("Fart i km/t:"));
let totalMinutes = Math.round(distance / speed * 60);
let hours = Math.floor(totalMinutes / 60);
let minutes = totalMinutes % 60;
console.log(`Turen tar ${hours} t ${minutes} min.`);
```

### Python

```python
# Regner ut reisetiden i timer og minutter
distance = float(input("Avstand i km: "))
speed = float(input("Fart i km/t: "))
totalMinutes = round(distance / speed * 60)
hours = totalMinutes // 60
minutes = totalMinutes % 60
print(f"Turen tar {hours} t {minutes} min.")
```

Rundes minuttene av til slutt, kan 59,9 minutter bli til 60. Når alt rundes av først, blir turen på 119,9 km riktig: 2 t 0 min.
