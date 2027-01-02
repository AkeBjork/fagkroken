---
tittel: Mynt eller krone
niva: grunnleggende
rekkefolge: 1
---

a) Lag et program som kaster en mynt og skriver ut «Mynt» eller «Krone».

b) Kast mynten 10 ganger med en løkke.

c) Tell hvor mange ganger det ble krone, og skriv ut antallet til slutt.

## Hint

Trekk 0 eller 1, og bestem hva hvert tall betyr. Trekningen må stå inne i løkka.

## Løsning

### JavaScript

```js
// Kaster en mynt 10 ganger
let headsCount = 0;
for (let i = 0; i < 10; i++) {
    let coin = Math.floor(Math.random() * 2);
    if (coin === 0) {
        console.log("Mynt");
    } else {
        console.log("Krone");
        headsCount++;
    }
}
console.log(`Antall krone: ${headsCount}`);
```

### Python

```python
# Kaster en mynt 10 ganger
import random as rd

headsCount = 0
for i in range(10):
    coin = rd.randint(0, 1)
    if coin == 0:
        print("Mynt")
    else:
        print("Krone")
        headsCount += 1
print(f"Antall krone: {headsCount}")
```

Det blir ikke alltid 5 av hver. Prøv med 10 000 kast. Hvor nær halvparten kommer du da?
