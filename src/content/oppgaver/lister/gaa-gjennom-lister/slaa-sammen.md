---
tittel: Slå sammen to sorterte lister
niva: utfordring
rekkefolge: 3
---

To løp har hver sin sorterte liste med tider: 12, 15, 21, 30 og 11, 16, 22.

a) Lag én sortert liste med alle tidene, uten å bruke en innebygd metode for å sortere.

b) Test også når den ene lista er tom.

```text
11, 12, 15, 16, 21, 22, 30
```

## Hint

Ha én indeks i hver liste. Sammenlign de to tallene indeksene peker på, legg til det minste, og flytt bare den indeksen.

Hva gjør du når den ene lista er brukt opp?

## Løsning

### JavaScript

```js
// Slår sammen to sorterte arrayer til én
let first = [12, 15, 21, 30];
let second = [11, 16, 22];
let result = [];
let i = 0;
let j = 0;
while (i < first.length || j < second.length) {
    if (j >= second.length || (i < first.length && first[i] <= second[j])) {
        result.push(first[i]);
        i++;
    } else {
        result.push(second[j]);
        j++;
    }
}
console.log(result.join(", "));
```

### Python

```python
# Slår sammen to sorterte lister til én
first = [12, 15, 21, 30]
second = [11, 16, 22]
result = []
i = 0
j = 0
while i < len(first) or j < len(second):
    if j >= len(second) or (i < len(first) and first[i] <= second[j]):
        result.append(first[i])
        i += 1
    else:
        result.append(second[j])
        j += 1
print(*result, sep=", ")
```

### Utskrift

```text
11, 12, 15, 16, 21, 22, 30
```

Rekkefølgen i betingelsen er viktig. Programmet sjekker at indeksen finnes, før det henter elementet.
