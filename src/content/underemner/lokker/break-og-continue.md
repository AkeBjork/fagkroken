---
quiz:
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              for i in range(1, 10):
                  if i == 4:
                      break
                  print(i)
      svar: ["1\n2\n3"]
      hint: Hva skjer med resten av løkka når `i` er 4?
      forklaring: '`break` avslutter løkka når `i` er 4, før tallet blir skrevet ut.'
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              for (let i = 1; i <= 5; i++) {
                  if (i === 3) {
                      continue;
                  }
                  console.log(i);
              }
      svar: ["1\n2\n4\n5"]
      hint: '`continue` hopper over resten av runden, men løkka fortsetter.'
      forklaring: Bare runden der `i` er 3, blir hoppet over. Løkka går videre med 4 og 5.
    - type: flervalg
      tekst: Du leter etter et navn i en lang liste og har funnet det. Hva passer best?
      valg: ['`break`', '`continue`', La løkka gå ferdig, Starte løkka på nytt]
      riktig: 1
      hint: Trenger du å se på resten av lista?
      forklaring: Når navnet er funnet, er det ingen grunn til å lete videre. `break` avslutter løkka.
    - type: flervalg
      tekst: En nøstet løkke har `break` i den indre løkka. Hva stopper?
      valg:
          - Bare den indre løkka
          - Bare den ytre løkka
          - Begge løkkene
          - Hele programmet
      riktig: 1
      hint: '`break` gjelder løkka den står i.'
      forklaring: Den indre løkka avsluttes, og den ytre fortsetter med neste runde.
---

`break` og `continue` endrer hvordan en løkke går. `break` avslutter hele løkka. `continue` avslutter bare denne runden og går videre til neste.

## break avslutter løkka

`break` passer når du har funnet det du lette etter. Her leter programmet etter det første tallet over 50 som kan deles på 7.

### JavaScript

```js
// Finner det første tallet over 50 i 7-gangen
for (let i = 51; i <= 100; i++) {
    if (i % 7 === 0) {
        console.log(`Fant ${i}`);
        break;
    }
}
```

### Python

```python
# Finner det første tallet over 50 i 7-gangen
for i in range(51, 101):
    if i % 7 == 0:
        print(f"Fant {i}")
        break
```

### Utskrift

```text
Fant 56
```

`%` gir resten etter en divisjon. Er resten 0, går divisjonen opp. Uten `break` ville programmet også skrevet ut 63, 70, 77, 84, 91 og 98.

## continue hopper til neste runde

`continue` passer når noen av verdiene skal hoppes over. Her hoppes negative tall over, fordi de er feilmålinger.

### JavaScript

```js
// Summerer målingene, men hopper over feilmålinger
let measurements = [12, -1, 15, -1, 9];
let total = 0;
for (let i = 0; i < measurements.length; i++) {
    if (measurements[i] < 0) {
        continue;
    }
    total += measurements[i];
}
console.log(total);
```

### Python

```python
# Summerer målingene, men hopper over feilmålinger
measurements = [12, -1, 15, -1, 9]
total = 0
for measurement in measurements:
    if measurement < 0:
        continue
    total += measurement
print(total)
```

### Utskrift

```text
36
```

## Vanlig feil: continue i en while-løkke

I en `while`-løkke må du selv endre telleren. Står `continue` før den linjen, blir telleren aldri endret, og løkka stopper aldri. Endre telleren før `continue`, eller bruk en `for`-løkke.

## Bruk dem når koden blir enklere

Mange `break` og `continue` gjør det vanskelig å se når løkka stopper. Ofte er en god betingelse lettere å lese.

- Kan grunnen til å stoppe stå i betingelsen i en `while`-løkke, er det som regel best.
- Kan `continue` byttes ut med en enkel `if` rundt koden, er det ofte like tydelig.
- I en nøstet løkke gjelder `break` og `continue` bare den løkka de står i.
