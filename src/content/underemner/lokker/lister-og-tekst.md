---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let names = ["Ada", "Bo", "Cleo"];
              for (let i = 1; i < names.length; i++) {
                  console.log(names[i]);
              }
      svar: ["Bo\nCleo"]
      hint: Se hva `i` starter på, og hvilken plass det er i lista.
      forklaring: '`i` starter på 1, så løkka hopper over plass 0, der «Ada» ligger.'
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              counter = 0
              for letter in "banan":
                  if letter == "a":
                      counter += 1
              print(counter)
      svar: ['2']
      hint: Løkka går gjennom én bokstav om gangen. Hvor mange av dem er «a»?
      forklaring: Ordet har «a» på to plasser, så telleren øker to ganger.
    - type: flervalg
      tekst: En liste har 6 elementer. Hva er indeksen til det siste?
      valg: ['5', '6', '7', '0']
      riktig: 1
      hint: Det første elementet har indeks 0.
      forklaring: Indeksene går fra 0 til 5. Den siste er alltid én mindre enn antallet.
    - type: skriv
      fag: [it2]
      tekst: Hvilken innebygd funksjon gir både indeksen og elementet i hver runde?
      svar: [enumerate, enumerate()]
      hint: Navnet er engelsk og betyr omtrent «å telle opp».
      forklaring: '`enumerate` gir to verdier per runde: indeksen og elementet.'
---

En løkke kan gå gjennom alle elementene i en liste, eller alle tegnene i en tekst, ett om gangen. Hvert element har et nummer, en indeks, og den første indeksen er 0.

## Gå gjennom en liste

### JavaScript

I JavaScript heter en liste en array. Telleren `i` er indeksen, og `length` er antallet elementer. Siden indeksen starter på 0, er den siste `length - 1`. Derfor brukes `<` og ikke `<=`.

```js
// Skriver ut hvert navn i lista
let names = ["Ada", "Bo", "Cleo"];
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}
```

### Python

`for ... in` gir ett element om gangen. Du trenger ingen indeks.

```python
# Skriver ut hvert navn i lista
names = ["Ada", "Bo", "Cleo"]
for name in names:
    print(name)
```

Et godt navnepar er flertall på lista og entall på elementet, som `names` og `name`.

### Utskrift

```text
Ada
Bo
Cleo
```

## Når du trenger både plassen og verdien

### JavaScript

Med en vanlig `for`-løkke har du allerede begge: `i` er plassen, og `names[i]` er verdien.

```js
// Nummererer navnene fra 1
let names = ["Ada", "Bo", "Cleo"];
for (let i = 0; i < names.length; i++) {
    console.log(`${i + 1}. ${names[i]}`);
}
```

### Python

`enumerate` gir indeksen og elementet samtidig.

```python
# Nummererer navnene fra 1
names = ["Ada", "Bo", "Cleo"]
for i, name in enumerate(names):
    print(f"{i + 1}. {name}")
```

### Utskrift

```text
1. Ada
2. Bo
3. Cleo
```

## Endre elementene i en liste

Skal verdiene i selve lista endres, trenger du indeksen. Her blir alle prisene 10 kr høyere.

### JavaScript

```js
// Øker alle prisene med 10 kr
let prices = [20, 35, 50];
for (let i = 0; i < prices.length; i++) {
    prices[i] += 10;
}
console.log(prices.join(", "));
```

`join(", ")` setter sammen elementene til én tekst, med komma og mellomrom mellom dem.

### Python

`range(len(prices))` gir alle indeksene i lista.

```python
# Øker alle prisene med 10 kr
prices = [20, 35, 50]
for i in range(len(prices)):
    prices[i] += 10
print(*prices, sep=", ")
```

Stjernen i `print` pakker ut lista, og `sep` bestemmer hva som står mellom elementene.

### Utskrift

```text
30, 45, 60
```

## Gå gjennom en tekst

En tekst kan behandles som en rekke med tegn.

### JavaScript

```js
// Teller hvor mange e-er det er i teksten
let text = "en rev er her";
let counter = 0;
for (let i = 0; i < text.length; i++) {
    if (text[i] === "e") {
        counter++;
    }
}
console.log(counter);
```

### Python

```python
# Teller hvor mange e-er det er i teksten
text = "en rev er her"
counter = 0
for letter in text:
    if letter == "e":
        counter += 1
print(counter)
```

### Utskrift

```text
4
```

Store og små bokstaver er ulike tegn. Skal «E» også telles, gjør du teksten om til små bokstaver før løkka.

### JavaScript

`text.toLowerCase()` gir teksten med små bokstaver. JavaScript har også `for...of`, som gir ett element om gangen uten indeks:

```js
// Skriver ut hvert navn uten å bruke indeks
let names = ["Ada", "Bo", "Cleo"];
for (let name of names) {
    console.log(name);
}
```

`for...of` er enklere å lese når du ikke trenger plassen. Husk `let` også her. Du må likevel kunne den vanlige formen med indeks.

### Python

`text.lower()` gir teksten med små bokstaver.
