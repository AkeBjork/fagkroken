---
quiz:
    - type: flervalg
      tekst: Hva er forskjellen på `=` og `==`?
      valg:
          - '`=` gir en variabel en verdi, `==` sammenligner to verdier'
          - '`=` sammenligner, `==` gir en verdi'
          - De gjør det samme
          - '`==` brukes bare med tekst'
      riktig: 1
      hint: 'Tenk på hva som skjer i linjen `score = 10`.'
      forklaring: Ett likhetstegn lagrer en verdi. To likhetstegn stiller et spørsmål som er sant eller usant.
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              console.log(8 >= 8);
      svar: ['true']
      hint: '`>=` betyr «større enn eller lik».'
      forklaring: 8 er lik 8, så uttrykket er sant.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              print("Oslo" == "oslo")
      svar: ['False']
      hint: Er stor O og liten o samme tegn?
      forklaring: Store og små bokstaver er ulike tegn, så tekstene er ikke like.
    - type: flervalg
      fag: [it1]
      tekst: 'Hva gir `"5" === 5`?'
      valg: ['`false`', '`true`', En feilmelding, '`undefined`']
      riktig: 1
      hint: '`===` sjekker også datatypen.'
      forklaring: '`"5"` er tekst og `5` er et tall. De har ulik type, så svaret er `false`.'
---

En sammenligning er et spørsmål med svaret sant eller usant. Den brukes i valg og i løkker.

## Operatorene

### JavaScript

| Operator | Betyr |
|---|---|
| `===` | lik verdi og lik datatype |
| `!==` | ulik verdi eller datatype |
| `==` | lik verdi, typen gjøres om først |
| `!=` | ulik verdi, typen gjøres om først |
| `<` og `>` | mindre enn, større enn |
| `<=` og `>=` | mindre enn eller lik, større enn eller lik |

### Python

| Operator | Betyr |
|---|---|
| `==` | lik |
| `!=` | ikke lik |
| `<` og `>` | mindre enn, større enn |
| `<=` og `>=` | mindre enn eller lik, større enn eller lik |

### Huskeregel

Likhetstegnet står alltid sist, som når du sier det: «større enn eller lik».

## Svaret er en verdi

Svaret er en boolsk verdi. Den kan skrives ut eller lagres i en variabel.

### JavaScript

```js
// Lagrer svaret på en sammenligning
let score = 72;
let isPassed = score >= 50;
console.log(isPassed);
console.log(score === 100);
```

```text
true
false
```

### Python

```python
# Lagrer svaret på en sammenligning
score = 72
isPassed = score >= 50
print(isPassed)
print(score == 100)
```

```text
True
False
```

## Vanlig feil: ett likhetstegn

### JavaScript

`if (score = 100)` gir ingen feilmelding. Variabelen får verdien 100, og koden kjøres alltid. Bruk `===` når du sammenligner.

### Python

`if score = 100:` stopper med `SyntaxError`. Python foreslår selv at du kanskje mente `==`.

## Datatypen må stemme

### JavaScript

`==` gjør om datatypen før den sammenligner, mens `===` ikke gjør det.

```js
// Tekst og tall med samme siffer
console.log("5" == 5);
console.log("5" === 5);
```

```text
true
false
```

`===` gir færrest overraskelser, så den bør være førstevalget.

### Python

Tekst og tall er aldri like, og du får ingen feilmelding når du sammenligner dem.

```python
# Tekst og tall med samme siffer
print("5" == 5)
print(int("5") == 5)
```

```text
False
True
```

Derfor må svaret fra `input` gjøres om til et tall før du sammenligner det med et tall.

## Sammenligne tekst

To tekster er like bare når alle tegnene er like, også mellomrom og store bokstaver. Gjør om til små bokstaver når brukeren har skrevet teksten.

Tekster kan også sammenlignes med `<` og `>`. Det brukes til å sortere alfabetisk, men store bokstaver kommer før små, og æ, ø og å kan havne i feil rekkefølge.
