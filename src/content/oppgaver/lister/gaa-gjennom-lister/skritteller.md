---
tittel: Skrittelleren
niva: middels
rekkefolge: 2
---

En klokke har lagret antall skritt for en uke: 8200, 4100, 12050, 9700, 3600, 15300 og 7000.

a) Finn det høyeste antallet uten en innebygd funksjon for det.

b) Finn også hvilken dag det var. Den første er dag 1.

c) Tell hvor mange dager som hadde minst 8000 skritt.

```text
Flest skritt: 15300 på dag 6
Dager med minst 8000: 4
```

## Hint

Husk indeksen til det høyeste i stedet for verdien. Da finner du både verdien og dagen.

## Løsning

### JavaScript

```js
// Finner dagen med flest skritt
let measurements = [8200, 4100, 12050, 9700, 3600, 15300, 7000];
let bestIndex = 0;
let activeDays = 0;
for (let i = 0; i < measurements.length; i++) {
    if (measurements[i] > measurements[bestIndex]) {
        bestIndex = i;
    }
    if (measurements[i] >= 8000) {
        activeDays++;
    }
}
console.log(`Flest skritt: ${measurements[bestIndex]} på dag ${bestIndex + 1}`);
console.log(`Dager med minst 8000: ${activeDays}`);
```

### Python

```python
# Finner dagen med flest skritt
measurements = [8200, 4100, 12050, 9700, 3600, 15300, 7000]
bestIndex = 0
activeDays = 0
for i in range(len(measurements)):
    if measurements[i] > measurements[bestIndex]:
        bestIndex = i
    if measurements[i] >= 8000:
        activeDays += 1
print(f"Flest skritt: {measurements[bestIndex]} på dag {bestIndex + 1}")
print(f"Dager med minst 8000: {activeDays}")
```

### Utskrift

```text
Flest skritt: 15300 på dag 6
Dager med minst 8000: 4
```
