---
quiz:
    - type: skriv
      tekst: Hva er `17 % 5`?
      svar: ['2']
      hint: 5 går opp i 17 tre ganger. Hva er det igjen?
      forklaring: 3 · 5 = 15, og resten er 2.
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              console.log(2 + 3 * 4);
      svar: ['14']
      hint: Hva skal regnes ut først?
      forklaring: Gange kommer før pluss, så 3 · 4 = 12, og 2 + 12 = 14.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              print(20 // 6)
      svar: ['3']
      hint: '`//` gir svaret uten desimaler.'
      forklaring: 6 går opp i 20 tre hele ganger.
    - type: flervalg
      tekst: Hva er alltid sant når `number % 2` er 0?
      valg: [Tallet er et partall, Tallet er 0, Tallet er et oddetall, Tallet er mindre enn 2]
      riktig: 1
      hint: Resten er 0 når divisjonen går opp.
      forklaring: Går tallet opp i 2, er det et partall.
---

Operatorer er tegn som gjør noe med verdier. Regneoperatorene følger den vanlige regnerekkefølgen fra matematikken.

## Regneoperatorene

| Operator | Betyr | Eksempel | Svar |
|---|---|---|---|
| `+` | pluss | `7 + 2` | 9 |
| `-` | minus | `7 - 2` | 5 |
| `*` | gange | `7 * 2` | 14 |
| `/` | dele | `7 / 2` | 3.5 |
| `%` | resten etter divisjon | `7 % 2` | 1 |
| `**` | opphøyd i | `7 ** 2` | 49 |

Gange og dele går foran pluss og minus. Bruk parentes når noe annet skal regnes ut først: `(2 + 3) * 4` er 20, mens `2 + 3 * 4` er 14.

## Resten er nyttig

`%` gir det som er igjen etter en divisjon. 17 delt på 5 er 3, med 2 i rest, så `17 % 5` er 2.

- Er `number % 2` lik 0, er tallet et partall.
- Er `number % 10` lik 0, slutter tallet på 0.
- `%` kan dele opp en mengde i hele enheter, som timer og minutter.

### JavaScript

`Math.floor` runder alltid ned. Sammen med `/` gir den antallet hele timer.

```js
// Gjør om 200 minutter til timer og minutter
let minutes = 200;
let hours = Math.floor(minutes / 60);
let rest = minutes % 60;
console.log(`${hours} timer og ${rest} minutter`);
```

### Python

`//` deler og runder ned. Det gir antallet hele timer.

```python
# Gjør om 200 minutter til timer og minutter
minutes = 200
hours = minutes // 60
rest = minutes % 60
print(f"{hours} timer og {rest} minutter")
```

### Utskrift

```text
3 timer og 20 minutter
```

## Kortere måter å endre en variabel på

| Kode | Betyr |
|---|---|
| `score += 5` | øk med 5 |
| `score -= 5` | minsk med 5 |
| `score *= 2` | gang med 2 |
| `score /= 2` | del på 2 |

### JavaScript

`score++` øker med 1, og `score--` minsker med 1.

### Python

Python har ikke `++`. Skriv `score += 1`.

## Avrunding

### JavaScript

```js
// Tre måter å runde av på
let price = 49.956;
console.log(Math.round(price));
console.log(Math.floor(price));
console.log(price.toFixed(2));
```

```text
50
49
49.96
```

`toFixed` gir en tekst, ikke et tall. Bruk den til slutt, når svaret skal vises.

### Python

```python
# Tre måter å runde av på
price = 49.956
print(round(price))
print(int(price))
print(f"{price:.2f}")
```

```text
50
49
49.96
```

`round` runder til nærmeste partall når tallet ligger midt imellom, så `round(2.5)` er 2. Biblioteket `math` har flere funksjoner, for eksempel `sqrt` for kvadratrot. Skriv `import math as m` øverst, og bruk `m.sqrt(16)`.
