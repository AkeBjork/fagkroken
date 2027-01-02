---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let score = 5;
              score = 8;
              console.log(score);
      svar: ['8']
      hint: En variabel har bare én verdi om gangen.
      forklaring: Den nye verdien 8 erstatter 5.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              score = 5
              bonus = score
              score = 10
              print(bonus)
      svar: ['5']
      hint: Hva var verdien i `score` da `bonus` ble laget?
      forklaring: '`bonus` fikk verdien 5. Den endres ikke selv om `score` får en ny verdi senere.'
    - type: flervalg
      tekst: Hvilket navn er både lovlig og lett å forstå?
      valg: ['`playerCount`', '`player-count`', '`2players`', '`pc`']
      riktig: 1
      hint: Et navn kan ikke ha bindestrek eller starte med et tall. Det skal også si hva verdien er.
      forklaring: Bindestrek betyr minus, og et navn kan ikke starte med et tall. `pc` er lovlig, men sier ikke hva verdien er.
    - type: flervalg
      tekst: Hva betyr `=` i kode?
      valg:
          - Gi variabelen til venstre verdien til høyre
          - De to sidene er like
          - Sammenlign de to sidene
          - Skriv ut verdien
      riktig: 1
      hint: 'Les linjen `score = 8` som en ordre til datamaskinen.'
      forklaring: '`=` lagrer en verdi. Skal du sammenligne, bruker du en annen operator.'
---

En variabel er et navn på en verdi. Programmet kan lagre verdien, bruke den senere og bytte den ut med en ny.

## Lage og endre en variabel

Tegnet `=` betyr «får verdien». Det er en ordre, ikke en likning.

### JavaScript

`let` lager variabelen. Når den skal få en ny verdi, skriver du navnet uten `let`.

```js
// Lager en variabel og gir den en ny verdi
let score = 10;
console.log(score);
score = 25;
console.log(score);
```

### Python

Variabelen blir laget første gang den får en verdi.

```python
# Lager en variabel og gir den en ny verdi
score = 10
print(score)
score = 25
print(score)
```

### Utskrift

```text
10
25
```

Koden leses ovenfra og ned. En variabel må derfor lages før den brukes.

## Endre ut fra verdien den har

Ofte skal en variabel øke eller minke. Da bruker du `+=` eller `-=`.

### JavaScript

```js
// Poengene øker med 5 og minker med 2
let score = 10;
score += 5;
score -= 2;
console.log(score);
```

### Python

```python
# Poengene øker med 5 og minker med 2
score = 10
score += 5
score -= 2
print(score)
```

### Utskrift

```text
13
```

## Konstanter

En konstant er en verdi som ikke skal endres mens programmet kjører. Navnet skrives med store bokstaver, så alle ser at verdien skal være i fred.

### JavaScript

`const` lager en konstant. Prøver du å endre den, stopper programmet med en feil.

```js
// Merverdiavgiften er lik i hele programmet
const TAX_RATE = 0.25;
console.log(200 * TAX_RATE);
```

Du kan se `var` i eldre kode på nett. Bruk `let` og `const` i stedet.

### Python

Python hindrer deg ikke i å endre verdien. De store bokstavene er en avtale mellom dem som leser koden.

```python
# Merverdiavgiften er lik i hele programmet
TAX_RATE = 0.25
print(f"{200 * TAX_RATE:.0f}")
```

### Utskrift

```text
50
```

## Gode navn

| Regel | Bra | Ikke bra |
|---|---|---|
| Navnet sier hva verdien er | `playerCount` | `x1` |
| Ikke bindestrek eller mellomrom | `playerCount` | player-count |
| Ikke tall først | `player3` | 3player |
| Ikke æ, ø eller å | `aarstall` | årstall |

Store og små bokstaver er forskjellige, så `score` og `Score` er to ulike variabler. Skriv alle navnene i et prosjekt på samme måte, enten camelCase (`playerCount`) eller snake_case (player_count). æ, ø og å er greit i tekst som brukeren ser, og i kommentarer.
