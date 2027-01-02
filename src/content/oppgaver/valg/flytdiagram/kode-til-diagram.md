---
tittel: Tegn en løkke
niva: utfordring
rekkefolge: 3
---

Her er et program med både en løkke og et valg.

### JavaScript

```js
let number = 7;
let steps = 0;
while (number !== 1) {
    if (number % 2 === 0) {
        number /= 2;
    } else {
        number = number * 3 + 1;
    }
    steps++;
}
console.log(steps);
```

### Python

```python
number = 7
steps = 0
while number != 1:
    if number % 2 == 0:
        number //= 2
    else:
        number = number * 3 + 1
    steps += 1
print(steps)
```

### Oppgaven

a) Tegn flytdiagrammet. Du trenger to romber og én pil som går tilbake.

b) Følg diagrammet for hånd med starttallet 6, og skriv opp alle verdiene.

c) Endre koden så den skriver ut alle verdiene, og sjekk svaret ditt.

```text
6 3 10 5 16 8 4 2 1
```

## Hint

Betingelsen i løkka er den første romben. Når svaret er nei, er løkka ferdig. Pilen tilbake går fra slutten av løkka og opp til denne romben.

## Løsning

Den første romben er «Er tallet ulikt 1?». Nei går til utskriften og slutt. Ja går til den andre romben, «Er tallet et partall?». Begge svarene fører til hver sin utregning, så til «øk antall steg med 1», og tilbake til den første romben.

### JavaScript

```js
// Skriver ut alle verdiene fra 6 til 1
let number = 6;
let line = "6";
while (number !== 1) {
    if (number % 2 === 0) {
        number /= 2;
    } else {
        number = number * 3 + 1;
    }
    line += ` ${number}`;
}
console.log(line);
```

### Python

```python
# Skriver ut alle verdiene fra 6 til 1
number = 6
line = "6"
while number != 1:
    if number % 2 == 0:
        number //= 2
    else:
        number = number * 3 + 1
    line += f" {number}"
print(line)
```

### Utskrift

```text
6 3 10 5 16 8 4 2 1
```

Ingen har klart å bevise at alle starttall ender på 1. Problemet heter Collatz-formodningen.
