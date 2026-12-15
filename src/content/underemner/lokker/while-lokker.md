---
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
      forklaring: '`while` gjentar koden så lenge betingelsen er sann.'
---

En `while`-løkke gjentar kode så lenge en betingelse er sann. Den passer når du ikke vet på forhånd hvor mange runder som trengs, for eksempel «spør til svaret er gyldig». Betingelsen sjekkes før hver runde. Er den usann allerede første gang, kjører løkka ikke i det hele tatt.

## Slik ser en while-løkke ut

En `while`-løkke trenger tre ting: en variabel som lages før løkka, en betingelse, og kode inne i løkka som endrer variabelen. Her er variabelen `counter`.

### JavaScript

```js
// Teller fra 0 til 2
let counter = 0;
while (counter < 3) {
    console.log(`Runde ${counter}`);
    counter++;
}
```

### Python

```python
# Teller fra 0 til 2
counter = 0
while counter < 3:
    print(f"Runde {counter}")
    counter += 1
```

### Utskrift

```text
Runde 0
Runde 1
Runde 2
```

## Når du ikke vet hvor mange runder

Et beløp på 1000 kr vokser med 10 % hvert år. Hvor mange år tar det før beløpet er minst 2000 kr? Det vet vi ikke på forhånd, så løkka går så lenge beløpet er under målet, og teller årene underveis.

### JavaScript

```js
// Teller årene til beløpet har nådd målet
let balance = 1000;
let goal = 2000;
let years = 0;
while (balance < goal) {
    balance *= 1.1;
    years++;
}
console.log(`Etter ${years} år er beløpet over ${goal} kr.`);
```

### Python

```python
# Teller årene til beløpet har nådd målet
balance = 1000
goal = 2000
years = 0
while balance < goal:
    balance *= 1.1
    years += 1
print(f"Etter {years} år er beløpet over {goal} kr.")
```

### Utskrift

```text
Etter 8 år er beløpet over 2000 kr.
```

## Vanlig feil: løkka stopper aldri

Blir betingelsen aldri usann, går løkka for alltid. Det kalles en uendelig løkke. Den vanligste grunnen er at variabelen i betingelsen ikke endres inne i løkka.

### JavaScript

```js
// Feil: counter endres aldri, så løkka stopper aldri
let counter = 0;
while (counter < 3) {
    console.log(`Runde ${counter}`);
}
```

Nettleseren henger når løkka ikke stopper. Lukk fanen, og svar ja hvis Chrome spør om siden skal avsluttes. Rett koden før du åpner siden igjen.

### Python

```python
# Feil: counter endres aldri, så løkka stopper aldri
counter = 0
while counter < 3:
    print(f"Runde {counter}")
```

Programmet skriver ut «Runde 0» igjen og igjen. Klikk i terminalen i VS Code og trykk `Ctrl + C` for å stoppe det. Henger alt, åpner `Ctrl + Shift + Esc` Oppgavebehandling i Windows, der du kan avslutte programmet. På Mac åpner `Cmd + Option + Esc` «Tving avslutning». Lær dette i god tid før eksamen, så du ikke mister tid.

## for eller while?

Alt en `for`-løkke gjør, kan også gjøres med en `while`-løkke. Er antallet runder kjent, er `for` enklere å lese.

I faget regnes det likevel som feil å bruke en `while`-løkke der en `for`-løkke passer, for eksempel når løkka bare teller fra 1 til 10. Det kan gi trekk på innleveringer, selv om koden virker.

| Oppgave | Løkke |
|---|---|
| Skriv ut tallene fra 1 til 10 | `for`: antallet er kjent |
| Gå gjennom hver bokstav i en tekst | `for`: én runde per bokstav |
| Spør til svaret er gyldig | `while`: vi vet ikke hvor mange forsøk som trengs |
| Trill terningen til du får 6 | `while`: vi vet ikke hvor mange kast som trengs |
