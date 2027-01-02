---
tittel: Når gjentar rekken seg?
niva: utfordring
rekkefolge: 3
---

Oppskriften `(number * 21 + 13) % 100` kan bare gi tallene fra 0 til 99. Før eller siden kommer den tilbake til startverdien, og da gjentar alt seg.

a) Lag et program som teller hvor mange steg det tar før startverdien 7 kommer tilbake.

b) Bytt 21 med 11, og prøv igjen. Hva skjer?

c) Hvorfor er en kort rekke et problem i et spill, og et enda større problem for passord?

```text
Rekken gjentar seg etter 100 steg.
```

## Hint

Regn ut det første tallet før løkka. Gå så videre til tallet er likt startverdien. Pass på at løkka ikke kan gå for alltid: stopp etter 1000 steg.

## Løsning

### JavaScript

```js
// Teller steg til startverdien kommer tilbake
let seed = 7;
let number = (seed * 21 + 13) % 100;
let steps = 1;
while (number !== seed && steps < 1000) {
    number = (number * 21 + 13) % 100;
    steps++;
}
console.log(`Rekken gjentar seg etter ${steps} steg.`);
```

### Python

```python
# Teller steg til startverdien kommer tilbake
seed = 7
number = (seed * 21 + 13) % 100
steps = 1
while number != seed and steps < 1000:
    number = (number * 21 + 13) % 100
    steps += 1
print(f"Rekken gjentar seg etter {steps} steg.")
```

### Utskrift

```text
Rekken gjentar seg etter 100 steg.
```

Med 21 er alle de 100 tallene innom før rekken starter på nytt. Kjenner noen oppskriften og ett av tallene, kan de regne ut alle de neste. Derfor trengs det egne metoder til passord.
