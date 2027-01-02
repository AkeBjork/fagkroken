---
tittel: Alle håndtrykkene
niva: middels
rekkefolge: 2
---

På et møte skal alle håndhilse på alle, én gang hver.

a) Lag en funksjon som teller håndtrykkene for n personer med en løkke i en løkke.

b) Skriv ut antallet for 10, 20 og 40 personer. Hvordan vokser det?

c) Finn en formel som gir svaret uten løkker, og lag en funksjon med den.

```text
10: 45 og 45
20: 190 og 190
40: 780 og 780
```

## Hint

Person nummer 1 hilser på n - 1 andre. Hvor mange nye hilser person nummer 2 på?

Til formelen: n personer hilser på n - 1 andre, men da er hvert håndtrykk telt to ganger.

## Løsning

### JavaScript

```js
// Teller håndtrykk ved å gå gjennom alle parene
function countHandshakes(n) {
    let count = 0;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            count++;
        }
    }
    return count;
}

// Gir samme svar uten løkker
function getHandshakes(n) {
    return n * (n - 1) / 2;
}

let sizes = [10, 20, 40];
for (let i = 0; i < sizes.length; i++) {
    console.log(`${sizes[i]}: ${countHandshakes(sizes[i])} og ${getHandshakes(sizes[i])}`);
}
```

### Python

```python
# Teller håndtrykk ved å gå gjennom alle parene
def countHandshakes(n):
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            count += 1
    return count

# Gir samme svar uten løkker
def getHandshakes(n):
    return n * (n - 1) // 2

sizes = [10, 20, 40]
for size in sizes:
    print(f"{size}: {countHandshakes(size)} og {getHandshakes(size)}")
```

### Utskrift

```text
10: 45 og 45
20: 190 og 190
40: 780 og 780
```

Dobbelt så mange personer gir omtrent fire ganger så mange håndtrykk. Veksten er kvadratisk. Formelen bruker alltid ett regnestykke, uansett hvor mange personer det er.
