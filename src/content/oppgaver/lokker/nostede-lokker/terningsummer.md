---
tittel: Alle kast med to terninger
niva: utfordring
rekkefolge: 3
---

To terninger kan lande på mange måter. Finn ut hvor mange av dem som gir en bestemt sum, uten å kaste terningene.

a) Gå gjennom alle kombinasjonene av to terninger med en nøstet løkke.

b) Tell hvor mange kombinasjoner som gir summen 7.

c) Lag en løkke rundt det hele, så programmet skriver ut antallet for alle summene fra 2 til 12.

```text
Sum 2: 1 av 36
Sum 3: 2 av 36
Sum 4: 3 av 36
Sum 5: 4 av 36
Sum 6: 5 av 36
Sum 7: 6 av 36
Sum 8: 5 av 36
Sum 9: 4 av 36
Sum 10: 3 av 36
Sum 11: 2 av 36
Sum 12: 1 av 36
```

## Hint

Lag oppgave b først, og sjekk at svaret er 6.

I oppgave c trenger du tre løkker: én for summen, én for den første terningen og én for den andre. Telleren må starte på 0 for hver nye sum.

## Løsning

### JavaScript

```js
// Teller kombinasjonene for hver sum av to terninger
for (let diceSum = 2; diceSum <= 12; diceSum++) {
    let counter = 0;
    for (let firstDie = 1; firstDie <= 6; firstDie++) {
        for (let secondDie = 1; secondDie <= 6; secondDie++) {
            if (firstDie + secondDie === diceSum) {
                counter++;
            }
        }
    }
    console.log(`Sum ${diceSum}: ${counter} av 36`);
}
```

### Python

```python
# Teller kombinasjonene for hver sum av to terninger
for diceSum in range(2, 13):
    counter = 0
    for firstDie in range(1, 7):
        for secondDie in range(1, 7):
            if firstDie + secondDie == diceSum:
                counter += 1
    print(f"Sum {diceSum}: {counter} av 36")
```

### Utskrift

```text
Sum 2: 1 av 36
Sum 3: 2 av 36
Sum 4: 3 av 36
Sum 5: 4 av 36
Sum 6: 5 av 36
Sum 7: 6 av 36
Sum 8: 5 av 36
Sum 9: 4 av 36
Sum 10: 3 av 36
Sum 11: 2 av 36
Sum 12: 1 av 36
```

Koden i den innerste løkka kjører 11 · 6 · 6 = 396 ganger. Det går fort her, men antallet vokser raskt når løkker legges inni hverandre.
