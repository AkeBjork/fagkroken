---
quiz:
    - type: flervalg
      fag: [it1]
      tekst: Hvilke tall kan `Math.random()` gi?
      valg: ['Fra og med 0 til, men ikke med, 1', Bare 0 og 1, 1 til 100, Alle heltall]
      riktig: 1
      hint: Det er alltid et desimaltall, og det blir aldri helt 1.
      forklaring: '`Math.random()` gir et desimaltall fra og med 0 og opp til, men ikke med, 1.'
    - type: flervalg
      fag: [it1]
      tekst: Hva gir `Math.floor(Math.random() * 6) + 1`?
      valg: [Et heltall fra 1 til 6, Et heltall fra 0 til 6, Et heltall fra 1 til 7, Et desimaltall]
      riktig: 1
      hint: '`Math.floor(Math.random() * 6)` gir 0, 1, 2, 3, 4 eller 5.'
      forklaring: Når 1 legges til 0-5, blir det 1-6, som en terning.
    - type: flervalg
      fag: [it2]
      tekst: Hvilke tall kan `rd.randint(1, 6)` gi?
      valg: [1 til 6, 1 til 5, 0 til 6, 0 til 5]
      riktig: 1
      hint: '`randint` er annerledes enn `range` når det gjelder det siste tallet.'
      forklaring: '`randint` tar med begge grensene, så 6 er mulig.'
    - type: flervalg
      tekst: Du kaster en digital terning tre ganger og får 6 hver gang. Hva er sjansen for 6 i neste kast?
      valg: [1 av 6, Mindre enn 1 av 6, Større enn 1 av 6, '0']
      riktig: 1
      hint: Husker terningen de forrige kastene?
      forklaring: Hvert kast er uavhengig av de forrige, så sjansen er alltid 1 av 6.
---

Tilfeldige tall gjør at et program oppfører seg ulikt hver gang. De brukes i spill, i trekninger og når noe skal simuleres.

## Et tilfeldig heltall

### JavaScript

`Math.random()` gir et desimaltall fra 0 til, men ikke med, 1. For å få et heltall fra 1 til 6 trengs tre steg:

| Steg | Kode | Gir |
|---|---|---|
| 1. Gang med antall muligheter | `Math.random() * 6` | 0 til 5.99 |
| 2. Rund ned | `Math.floor(...)` | 0, 1, 2, 3, 4 eller 5 |
| 3. Legg til det laveste tallet | `... + 1` | 1, 2, 3, 4, 5 eller 6 |

```js
// Kaster en terning
let die = Math.floor(Math.random() * 6) + 1;
console.log(`Du fikk ${die}`);
```

Generelt: `Math.floor(Math.random() * antall) + laveste`. Fra 10 til 20 er det 11 muligheter, så da blir det `Math.floor(Math.random() * 11) + 10`.

### Python

Importer biblioteket `random` øverst. `randint` gir et heltall, og begge grensene er med.

```python
# Kaster en terning
import random as rd

die = rd.randint(1, 6)
print(f"Du fikk {die}")
```

`rd.randint(10, 20)` gir et heltall fra og med 10 til og med 20.

## Trekke fra en liste

### JavaScript

Lag en tilfeldig indeks. Lengden på lista er antallet muligheter, og den laveste indeksen er 0.

```js
// Trekker et tilfeldig navn
let names = ["Ali", "Berit", "Chen"];
let index = Math.floor(Math.random() * names.length);
console.log(`Vinneren er ${names[index]}`);
```

### Python

`choice` trekker ett element, og `shuffle` stokker hele lista.

```python
# Trekker et tilfeldig navn
import random as rd

names = ["Ali", "Berit", "Chen"]
winner = rd.choice(names)
print(f"Vinneren er {winner}")
```

## Noe som skjer med en viss sjanse

Skal noe skje i 25 % av tilfellene, sjekker du om et tilfeldig tall mellom 0 og 1 er under 0,25.

### JavaScript

```js
// 25 % sjanse for å finne en skatt
if (Math.random() < 0.25) {
    console.log("Du fant en skatt!");
} else {
    console.log("Ingen skatt denne gangen.");
}
```

### Python

```python
# 25 % sjanse for å finne en skatt
import random as rd

if rd.random() < 0.25:
    print("Du fant en skatt!")
else:
    print("Ingen skatt denne gangen.")
```

## Vanlige feil

- **Tallet trekkes bare én gang:** skal hvert kast være nytt, må trekningen stå inne i løkka.
- **Tallet trekkes to ganger:** lagre det i en variabel. Ellers kan programmet vise ett tall og sjekke et annet.

### Python

Kall aldri fila di `random.py`. Da importerer Python fila di i stedet for biblioteket.
