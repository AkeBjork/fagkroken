---
tittel: RAM eller lagring?
niva: grunnleggende
rekkefolge: 1
---

Et spill trenger å holde styr på dette:

- plasseringen til spilleren på skjermen akkurat nå
- den beste poengsummen noen har fått
- bildene som brukes i spillet
- tiden som er igjen i runden

a) Hva holder det å ha i RAM, altså i en variabel?

b) Hva må også ligge i lagringen, for eksempel på en SSD?

c) Lag to variabler for det som endrer seg hele tiden, gi dem verdier, og skriv dem ut.

## Hint

Spør deg selv: Må verdien fortsatt finnes neste gang spillet starter?

## Løsning

Plasseringen og tiden trengs bare mens spillet kjører, så de kan ligge i variabler. Den beste poengsummen og bildene må ligge i lagringen. De blir hentet inn i RAM når spillet bruker dem.

### JavaScript

```js
// Verdier som bare trengs mens spillet kjører
let playerX = 120;
let timeLeft = 30;
console.log(playerX);
console.log(timeLeft);
```

### Python

```python
# Verdier som bare trengs mens spillet kjører
playerX = 120
timeLeft = 30
print(playerX)
print(timeLeft)
```

### Utskrift

```text
120
30
```
