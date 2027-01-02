---
tittel: Fra sekunder til klokkeslett
niva: middels
rekkefolge: 2
---

En film varer i 7265 sekunder.

a) Regn ut hvor mange hele timer det er.

b) Regn ut hvor mange minutter som er igjen når timene er trukket fra.

c) Regn ut hvor mange sekunder som er igjen til slutt.

```text
2 t 1 min 5 s
```

## Hint

Det er 3600 sekunder i en time. Resten etter timene kan du dele opp i minutter på samme måte.

## Løsning

### JavaScript

```js
// Deler opp sekunder i timer, minutter og sekunder
let totalSeconds = 7265;
let hours = Math.floor(totalSeconds / 3600);
let rest = totalSeconds % 3600;
let minutes = Math.floor(rest / 60);
let seconds = rest % 60;
console.log(`${hours} t ${minutes} min ${seconds} s`);
```

### Python

```python
# Deler opp sekunder i timer, minutter og sekunder
totalSeconds = 7265
hours = totalSeconds // 3600
rest = totalSeconds % 3600
minutes = rest // 60
seconds = rest % 60
print(f"{hours} t {minutes} min {seconds} s")
```

### Utskrift

```text
2 t 1 min 5 s
```
