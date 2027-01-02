---
tittel: Hopp over 3-gangen
niva: grunnleggende
rekkefolge: 1
---

Lag en løkke som går fra 1 til 10.

a) Bruk `continue` til å hoppe over tallene i 3-gangen, og skriv ut resten.

b) Bruk `break` til å stoppe løkka når tallet er 8. Tallet 8 skal ikke skrives ut.

```text
1
2
4
5
7
```

## Hint

Et tall er i 3-gangen når resten er 0 etter divisjon med 3. Sjekk det med `%`.

Begge sjekkene må stå før linjen som skriver ut tallet.

## Løsning

### JavaScript

```js
// Hopper over 3-gangen og stopper på 8
for (let i = 1; i <= 10; i++) {
    if (i === 8) {
        break;
    }
    if (i % 3 === 0) {
        continue;
    }
    console.log(i);
}
```

### Python

```python
# Hopper over 3-gangen og stopper på 8
for i in range(1, 11):
    if i == 8:
        break
    if i % 3 == 0:
        continue
    print(i)
```

### Utskrift

```text
1
2
4
5
7
```
