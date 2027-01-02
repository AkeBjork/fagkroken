---
quiz:
    - type: flervalg
      tekst: Hva er et pseudotilfeldig tall?
      valg:
          - Et tall som er regnet ut, men som ser tilfeldig ut
          - Et tall fra en ekte terning
          - Et tall som aldri gjentar seg
          - Et tall brukeren har valgt
      riktig: 1
      hint: «Pseudo» betyr omtrent «liksom».
      forklaring: Datamaskinen følger en oppskrift og regner ut tall som ser tilfeldige ut.
    - type: flervalg
      tekst: To programmer bruker samme oppskrift og samme startverdi (seed). Hva skjer?
      valg:
          - De får de samme tallene i samme rekkefølge
          - De får alltid ulike tall
          - Det ene programmet stopper
          - Tallene blir ekte tilfeldige
      riktig: 1
      hint: En utregning med samme tall gir samme svar hver gang.
      forklaring: Startverdien bestemmer hele rekken, så lik startverdi gir lik rekke.
    - type: flervalg
      tekst: Når er det viktig at tallene er vanskelige å forutsi?
      valg: [Når du lager passord og nøkler, Når en fiende i et spill skal gå til høyre, Når du velger farge på en knapp, Når du øver på løkker]
      riktig: 1
      hint: Når kan noen tjene på å gjette det neste tallet?
      forklaring: Kan en angriper forutsi tallene, kan passordet eller nøkkelen gjettes.
---

En datamaskin gjør akkurat det den får beskjed om. Hvordan kan den da lage noe tilfeldig?

## Tall som ser tilfeldige ut

Vanligvis blir tallene regnet ut med en oppskrift. De kalles pseudotilfeldige tall. «Pseudo» betyr omtrent «liksom».

Oppskriften starter med et tall som heter seed (startverdi). Hvert nye tall blir regnet ut fra det forrige. Her er en svært enkel variant:

### JavaScript

```js
// En enkel oppskrift på tall som ser tilfeldige ut
let number = 7;
for (let i = 0; i < 5; i++) {
    number = (number * 21 + 13) % 100;
    console.log(number);
}
```

### Python

```python
# En enkel oppskrift på tall som ser tilfeldige ut
number = 7
for i in range(5):
    number = (number * 21 + 13) % 100
    print(number)
```

### Utskrift

```text
60
73
46
79
72
```

Tallene ser tilfeldige ut, men kjører du programmet på nytt, blir de helt like. Ekte oppskrifter er mye bedre, men prinsippet er det samme.

## Hvor kommer startverdien fra?

Når startverdien er ny hver gang, blir også tallene nye. Datamaskinen kan hente den fra noe som alltid endrer seg, som klokka i maskinen, små variasjoner i maskinvaren eller når du trykker på tastene.

### JavaScript

Nettleseren velger startverdien for `Math.random()`. Du kan ikke bestemme den selv.

### Python

Du kan velge startverdien selv med `seed`. Da blir kastene de samme hver gang, og det er nyttig når du leter etter en feil.

```python
# Samme startverdi gir samme kast
import random as rd

rd.seed(42)
firstThrow = rd.randint(1, 6)
rd.seed(42)
secondThrow = rd.randint(1, 6)
print(firstThrow == secondThrow)
```

```text
True
```

## Ekte tilfeldighet

Noen maskiner måler noe i naturen som ikke kan forutsies, for eksempel støy i elektronikk. Det gir ekte tilfeldige tall, men er tregere og krever eget utstyr.

## Når betyr forskjellen noe?

| Bruk | Hva er godt nok? |
|---|---|
| Spill, øving og simulering | vanlige pseudotilfeldige tall |
| Passord, innlogging og kryptering | tall som er laget for sikkerhet |

### JavaScript

Til sikkerhet brukes `crypto.getRandomValues()` i stedet for `Math.random()`.

### Python

Til sikkerhet brukes biblioteket `secrets` i stedet for `random`.
