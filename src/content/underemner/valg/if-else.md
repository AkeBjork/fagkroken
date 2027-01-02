---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let score = 75;
              if (score > 50) {
                  console.log("Bra");
              } else if (score > 70) {
                  console.log("Veldig bra");
              } else {
                  console.log("Prøv igjen");
              }
      svar: [Bra]
      hint: Testene sjekkes ovenfra. Hva skjer når den første er sann?
      forklaring: 75 er større enn 50, så den første grenen kjøres og resten hoppes over. Den strengeste testen burde stått først.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              age = 15
              if age >= 18:
                  print("Myndig")
              print("Ferdig")
      svar: [Ferdig]
      hint: Hvilke linjer hører til `if`? Se på innrykket.
      forklaring: Betingelsen er usann, så linjen med innrykk hoppes over. Den siste linjen har ikke innrykk og kjøres alltid.
    - type: flervalg
      tekst: Når kjøres koden i `else`?
      valg:
          - Når ingen av betingelsene over er sanne
          - Alltid
          - Når den første betingelsen er sann
          - Når programmet har en feil
      riktig: 1
      hint: '`else` betyr «ellers».'
      forklaring: '`else` tar seg av alt som ikke passet i testene over.'
    - type: skriv
      fag: [it2]
      tekst: Hvilket nøkkelord brukes for å teste enda en betingelse når den første var usann?
      svar: [elif]
      hint: Det er en forkortelse for «else if».
      forklaring: '`elif` sjekkes bare når betingelsene over var usanne.'
---

Med en `if`-setning kan programmet velge hva det skal gjøre. Koden kjøres bare når en betingelse er sann.

## if og else

`else` tar seg av alle tilfellene der betingelsen er usann. Én av de to grenene kjøres alltid, aldri begge.

### JavaScript

Betingelsen står i parentes, og koden som hører til, står mellom krøllparenteser.

```js
// Sjekker om personen er myndig
let age = 17;
if (age >= 18) {
    console.log("Du er myndig.");
} else {
    console.log("Du er ikke myndig.");
}
```

### Python

Linjen slutter med kolon, og koden som hører til, har fire mellomrom innrykk.

```python
# Sjekker om personen er myndig
age = 17
if age >= 18:
    print("Du er myndig.")
else:
    print("Du er ikke myndig.")
```

### Utskrift

```text
Du er ikke myndig.
```

## Flere enn to muligheter

### JavaScript

Bruk `else if` når det er flere muligheter.

```js
// Velger melding ut fra temperaturen
let temperature = 12;
if (temperature > 25) {
    console.log("Det er varmt.");
} else if (temperature >= 10) {
    console.log("Det er mildt.");
} else {
    console.log("Det er kaldt.");
}
```

### Python

Bruk `elif` når det er flere muligheter.

```python
# Velger melding ut fra temperaturen
temperature = 12
if temperature > 25:
    print("Det er varmt.")
elif temperature >= 10:
    print("Det er mildt.")
else:
    print("Det er kaldt.")
```

### Utskrift

```text
Det er mildt.
```

Testene sjekkes ovenfra og ned. Den første som er sann, kjøres, og resten hoppes over. Derfor trenger den andre testen ikke å sjekke at temperaturen er 25 eller lavere. Det vet vi allerede.

## Rekkefølgen betyr noe

Står `temperature >= 10` øverst, blir den sann også for 30 grader. Da får du «Det er mildt» på en varm sommerdag. Sett den strengeste testen først, og test programmet med en verdi for hver gren, for eksempel 30, 12 og -5.

## Flere if etter hverandre

Separate `if`-setninger er noe annet enn en kjede. Da sjekkes alle, og flere kan kjøre.

| Du vil | Bruk |
|---|---|
| velge én av flere muligheter | en kjede med `if` og `else` |
| sjekke ting som er uavhengige av hverandre | separate `if` |

## Et valg inni et annet valg

Et valg kan stå inni et annet. Det indre sjekkes bare når det ytre er sant.

### JavaScript

```js
// Det indre valget sjekkes bare for dem som er myndige
let age = 19;
let hasLicense = false;
if (age >= 18) {
    if (hasLicense) {
        console.log("Du kan leie bil.");
    } else {
        console.log("Ta førerkort først.");
    }
}
```

### Python

Innrykket bestemmer hvilken `if` en `else` hører til.

```python
# Det indre valget sjekkes bare for dem som er myndige
age = 19
hasLicense = False
if age >= 18:
    if hasLicense:
        print("Du kan leie bil.")
    else:
        print("Ta førerkort først.")
```

### Utskrift

```text
Ta førerkort først.
```
