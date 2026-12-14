---
kvalitetssikret: false
quiz:
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              number = 10
              while number > 3:
                  number -= 3
              print(number)
      svar: ['1']
      hint: Trekk fra 3 hver runde, og sjekk betingelsen i linje 2 før neste runde.
      forklaring: Tallet blir 7, så 4 og så 1. Når tallet er 1, er betingelsen usann, og løkka stopper.
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let number = 1;
              while (number < 20) {
                  number *= 3;
              }
              console.log(`Tallet ble ${number}`);
      svar: ['Tallet ble 27']
      hint: Gang med 3 hver runde, og sjekk betingelsen i linje 2 før neste runde. Husk teksten foran tallet.
      forklaring: Tallet blir 3, 9 og 27. Først når det er 27, er betingelsen usann. Programmet skriver ut hele teksten med tallet.
    - type: flervalg
      tekst: Betingelsen i en while-løkke er sann fra start, men ingenting inne i løkka endrer den. Hva skjer?
      valg:
          - Løkka kjører én gang og stopper
          - Løkka stopper aldri
          - Løkka hoppes over
          - Programmet gir en feilmelding med en gang
      riktig: 2
      hint: Løkka sjekker betingelsen før hver runde. Kan den noen gang bli usann?
      forklaring: Betingelsen forblir sann, så løkka gjentas i det uendelige. Derfor må noe inne i løkka endre verdien som sjekkes.
    - type: skriv
      tekst: Hvilket nøkkelord starter en løkke som gjentas så lenge en betingelse er sann?
      svar: ['while']
      hint: Nøkkelordet er engelsk og betyr «så lenge».
      forklaring: '`while` gjentar koden så lenge betingelsen er sann, både i JavaScript og Python.'
---

*Plassholdertekst for å teste strukturen. Den byttes ut i iterasjon 5.*

En `while`-løkke gjentar kode så lenge en betingelse er sann. Her dobles `totalAmount` helt til verdien er over 100.

## JavaScript

```js
// Dobler beløpet til det er over 100
let totalAmount = 1;
while (totalAmount <= 100) {
    totalAmount *= 2;
}
console.log(`Beløpet ble ${totalAmount}`);
```

## Python

```python
# Dobler beløpet til det er over 100
totalAmount = 1
while totalAmount <= 100:
    totalAmount *= 2
print(f"Beløpet ble {totalAmount}")
```

Utskrift:

```text
Beløpet ble 128
```
