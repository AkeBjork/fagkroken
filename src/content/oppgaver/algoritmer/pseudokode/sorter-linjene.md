---
tittel: Sett linjene i riktig rekkefølge
niva: middels
rekkefolge: 2
---

Programmet skal finne det største tallet i en liste, men linjene har havnet i feil rekkefølge, og innrykket er borte.

```text
A   ENDIF
B   DISPLAY storst
C   FOR hvert tall i listen
D   SET storst TO tall
E   SET storst TO det første tallet i listen
F   IF tall GREATER THAN storst
G   ENDFOR
```

a) Sett bokstavene i riktig rekkefølge.

b) Skriv pseudokoden med innrykk.

c) Skriv koden, og test med tallene 12, 45, 7 og 30.

## Hint

Hva må skje før løkka, og hva må skje etter den? Finn så linjene som hører til inne i `IF`.

## Løsning

Rekkefølgen er E, C, F, D, A, G, B.

```text
SET storst TO det første tallet i listen
FOR hvert tall i listen
    IF tall GREATER THAN storst
        SET storst TO tall
    ENDIF
ENDFOR
DISPLAY storst
```

### JavaScript

```js
// Finner det største tallet
let numbers = [12, 45, 7, 30];
let highest = numbers[0];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > highest) {
        highest = numbers[i];
    }
}
console.log(highest);
```

### Python

```python
# Finner det største tallet
numbers = [12, 45, 7, 30]
highest = numbers[0]
for number in numbers:
    if number > highest:
        highest = number
print(highest)
```

### Utskrift

```text
45
```
