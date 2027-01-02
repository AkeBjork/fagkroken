---
quiz:
    - type: flervalg
      tekst: Hva er indeksen til det første tegnet i en tekst?
      valg: ['0', '1', '-1', Lengden på teksten]
      riktig: 1
      hint: Datamaskinen starter ikke å telle der du er vant til.
      forklaring: Det første tegnet har indeks 0.
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let word = "skole";
              console.log(word[1] + word.length);
      svar: ['k5']
      hint: Finn tegnet med indeks 1, og tell tegnene i ordet.
      forklaring: Indeks 1 er «k», og ordet har 5 tegn. `+` skjøter dem sammen.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              word = "skole"
              print(word[0:3])
      svar: [sko]
      hint: Det siste tallet er ikke med.
      forklaring: Tegnene med indeks 0, 1 og 2 er med, altså «sko».
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              name = "kari"
              name.upper()
              print(name)
      svar: [kari]
      hint: Blir resultatet fra `upper` lagret noe sted?
      forklaring: '`upper` lager en ny tekst, men den blir ikke lagret. Den gamle er uendret.'
---

En tekst kalles en streng (string). Den er en rekke tegn mellom anførselstegn, og hvert tegn har en plass med et nummer.

## Hente tegn og lengde

Nummeret heter indeks og starter på 0. I «Python» har P indeks 0, og n har indeks 5.

### JavaScript

```js
// Første tegn, lengden og siste tegn
let word = "Python";
console.log(word[0]);
console.log(word.length);
console.log(word[word.length - 1]);
```

### Python

```python
# Første tegn, lengden og siste tegn
word = "Python"
print(word[0])
print(len(word))
print(word[-1])
```

`word[-1]` teller bakfra og gir det siste tegnet.

### Utskrift

```text
P
6
n
```

Lengden er 6, men den siste indeksen er 5. Den siste indeksen er alltid én mindre enn lengden.

## Sette verdier inn i en tekst

### JavaScript

Bruk backticks rundt teksten og `${ }` rundt verdien. Det kalles en template string. Backtick ligger ved siden av Backspace på de fleste norske tastaturer. Hold inne Shift, og trykk mellomrom etterpå.

```js
// Setter inn to verdier i en tekst
let name = "Ida";
let age = 17;
console.log(`${name} er ${age} år.`);
```

Du kan også skjøte med `+`, men da må du passe på mellomrommene selv.

### Python

Skriv `f` foran anførselstegnet og verdien i krøllparenteser. Det kalles en f-streng.

```python
# Setter inn to verdier i en tekst
name = "Ida"
age = 17
print(f"{name} er {age} år.")
```

### Utskrift

```text
Ida er 17 år.
```

## Nyttige metoder

En metode skrives etter et punktum og gjør noe med teksten.

### JavaScript

Med `quote = "Øving gjør mester"`:

| Kode | Resultat |
|---|---|
| `quote.toUpperCase()` | "ØVING GJØR MESTER" |
| `quote.toLowerCase()` | "øving gjør mester" |
| `quote.includes("gjør")` | `true` |
| `quote.indexOf("gjør")` | 6 (-1 hvis teksten ikke finnes) |
| `quote.slice(0, 5)` | "Øving" |
| `quote.replace("gjør", "lager")` | "Øving lager mester" |

### Python

Med `quote = "Øving gjør mester"`:

| Kode | Resultat |
|---|---|
| `quote.upper()` | "ØVING GJØR MESTER" |
| `quote.lower()` | "øving gjør mester" |
| `"gjør" in quote` | `True` |
| `quote.find("gjør")` | 6 (-1 hvis teksten ikke finnes) |
| `quote[0:5]` | "Øving" |
| `quote.replace("gjør", "lager")` | "Øving lager mester" |

### Start og slutt

Når du henter ut en del av en tekst, er startplassen med, men sluttplassen er ikke med.

## Metodene endrer ikke teksten

En metode lager en ny tekst. Vil du ta vare på den, må du lagre den.

### JavaScript

```js
// Resultatet må lagres
let name = "kari";
name.toUpperCase();
console.log(name);
name = name.toUpperCase();
console.log(name);
```

### Python

```python
# Resultatet må lagres
name = "kari"
name.upper()
print(name)
name = name.upper()
print(name)
```

### Utskrift

```text
kari
KARI
```

Store og små bokstaver regnes som ulike, så «Oslo» og «oslo» er ikke like. Gjør begge om til små bokstaver før du sammenligner det en bruker har skrevet.
