---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              function double(number) {
                  return number * 2;
              }
              console.log(double(3) + 1);
      svar: ['7']
      hint: Bytt ut kallet med svaret funksjonen gir.
      forklaring: '`double(3)` gir 6, og 6 + 1 er 7.'
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              def double(number):
                  print(number * 2)

              answer = double(3)
              print(answer)
      svar: ["6\nNone"]
      hint: Funksjonen skriver ut, men gir den noe tilbake?
      forklaring: Funksjonen mangler `return`, så `answer` blir `None`. 6 kommer fra utskriften inne i funksjonen.
    - type: flervalg
      tekst: Hva skjer med koden som står etter `return` i samme gren?
      valg: [Den kjøres aldri, Den kjøres først, Den kjøres to ganger, Den kjøres etter at programmet er ferdig]
      riktig: 1
      hint: '`return` avslutter funksjonen.'
      forklaring: Når `return` kjøres, går programmet straks tilbake til kallet.
    - type: flervalg
      tekst: Hvorfor er det ofte bedre å returnere et svar enn å skrive det ut inne i funksjonen?
      valg:
          - Svaret kan brukes videre i programmet
          - Det er ikke lov å skrive ut i en funksjon
          - Programmet bruker mindre strøm
          - Da trengs ingen parametere
      riktig: 1
      hint: Hva hvis du vil regne videre med svaret?
      forklaring: En returverdi kan lagres, regnes med, testes eller skrives ut. En utskrift kan bare leses.
---

Med `return` gir funksjonen et svar tilbake. Kallet blir byttet ut med svaret, og du kan bruke det videre.

## Gi et svar tilbake

### JavaScript

```js
// Gir arealet av et rektangel
function getArea(width, height) {
    return width * height;
}

let area = getArea(4, 3);
console.log(area);
console.log(getArea(2, 5) + getArea(1, 1));
```

### Python

```python
# Gir arealet av et rektangel
def getArea(width, height):
    return width * height

area = getArea(4, 3)
print(area)
print(getArea(2, 5) + getArea(1, 1))
```

### Utskrift

```text
12
11
```

Den siste linjen blir 10 + 1. Hvert kall erstattes av svaret sitt.

## return er ikke det samme som utskrift

En utskrift viser noe til den som ser på. `return` gir en verdi til programmet. Uten `return` har funksjonen ikke noe svar å gi.

### JavaScript

Da blir svaret `undefined`.

### Python

Da blir svaret `None`, som betyr «ingen verdi».

## return avslutter funksjonen

Når `return` kjøres, er funksjonen ferdig. Resten av koden i den hoppes over.

### JavaScript

```js
// Sjekker om et tall er et partall
function isEven(number) {
    if (number % 2 === 0) {
        return true;
    }
    return false;
}

console.log(isEven(8));
console.log(isEven(5));
```

```text
true
false
```

`return number % 2 === 0;` gjør det samme på én linje, fordi sammenligningen allerede er sann eller usann.

### Python

```python
# Sjekker om et tall er et partall
def isEven(number):
    if number % 2 == 0:
        return True
    return False

print(isEven(8))
print(isEven(5))
```

```text
True
False
```

`return number % 2 == 0` gjør det samme på én linje, fordi sammenligningen allerede er sann eller usann.

## Gi flere verdier tilbake

### JavaScript

Samle verdiene i en array.

```js
// Gir både den laveste og den høyeste verdien
function getRange(numbers) {
    return [Math.min(...numbers), Math.max(...numbers)];
}

let limits = getRange([7, 2, 9]);
console.log(`Fra ${limits[0]} til ${limits[1]}`);
```

### Python

Skriv komma mellom verdiene, og pakk dem ut i hver sin variabel.

```python
# Gir både den laveste og den høyeste verdien
def getRange(numbers):
    return min(numbers), max(numbers)

lowest, highest = getRange([7, 2, 9])
print(f"Fra {lowest} til {highest}")
```

### Utskrift

```text
Fra 2 til 9
```

## Test funksjonen

En funksjon som returnerer et svar, er lett å teste. Velg verdier der du vet svaret, og ta med grensetilfeller som 0 og tomme lister.

### JavaScript

`console.assert(getArea(4, 3) === 12)` skriver en feilmelding i konsollen når svaret er feil.

### Python

`assert getArea(4, 3) == 12` stopper programmet når svaret er feil, og gjør ingenting når det er riktig.

### JavaScript

## Pilfunksjoner

En pilfunksjon er en kortere måte å skrive en funksjon på. Du møter den ofte når en funksjon sendes inn til en annen funksjon.

```js
// Samme funksjon skrevet som pilfunksjon
let getArea = (width, height) => width * height;
console.log(getArea(4, 3));
```

```text
12
```
