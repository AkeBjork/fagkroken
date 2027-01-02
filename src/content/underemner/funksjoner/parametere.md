---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              function subtract(a, b) {
                  console.log(a - b);
              }
              subtract(3, 10);
      svar: ['-7']
      hint: Den første verdien går til `a`, den andre til `b`.
      forklaring: '`a` blir 3 og `b` blir 10, så svaret er 3 - 10 = -7.'
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              def greet(name, greeting="Hei"):
                  print(f"{greeting}, {name}!")

              greet("Mia")
      svar: ['Hei, Mia!']
      hint: Hva brukes når det andre argumentet mangler?
      forklaring: '`greeting` har standardverdien «Hei», og den brukes når kallet ikke gir noe annet.'
    - type: flervalg
      tekst: 'I kallet `greet("Mia")`, hva er `"Mia"`?'
      valg: [Et argument, En parameter, En returverdi, En funksjon]
      riktig: 1
      hint: Det ene ordet brukes i definisjonen, det andre i kallet.
      forklaring: Argumentet er verdien du sender inn. Parameteren er navnet som tar imot den.
    - type: flervalg
      tekst: Hvorfor er parametere nyttige?
      valg:
          - Den samme funksjonen kan brukes med ulike verdier
          - Programmet kjører raskere
          - Funksjonen trenger ikke noe navn
          - Koden kjøres av seg selv
      riktig: 1
      hint: Sammenlign en funksjon som alltid hilser på Mia, med en som kan hilse på hvem som helst.
      forklaring: Med parametere slipper du å lage en ny funksjon for hver verdi.
---

En parameter gjør at en funksjon kan ta imot en verdi. Da kan den samme funksjonen brukes i mange situasjoner.

## Sende inn en verdi

### JavaScript

```js
// Hilser på den som blir sendt inn
function greet(name) {
    console.log(`Hei, ${name}!`);
}

greet("Mia");
greet("Yusuf");
```

### Python

```python
# Hilser på den som blir sendt inn
def greet(name):
    print(f"Hei, {name}!")

greet("Mia")
greet("Yusuf")
```

### Utskrift

```text
Hei, Mia!
Hei, Yusuf!
```

## Parameter eller argument?

| Ord | Betyr | I eksempelet |
|---|---|---|
| parameter | navnet i definisjonen | `name` |
| argument | verdien i kallet | `"Mia"` |

Når funksjonen kalles, får parameteren verdien til argumentet. Parameteren finnes bare inne i funksjonen.

## Flere parametere

Med flere parametere bestemmer rekkefølgen hvilken verdi som havner hvor.

### JavaScript

```js
// Skriver ut prisen for et antall varer
function showPrice(item, count, price) {
    console.log(`${count} ${item}: ${count * price} kr`);
}

showPrice("boller", 3, 25);
```

### Python

```python
# Skriver ut prisen for et antall varer
def showPrice(item, count, price):
    print(f"{count} {item}: {count * price} kr")

showPrice("boller", 3, 25)
```

### Utskrift

```text
3 boller: 75 kr
```

## Når et argument mangler

### JavaScript

Parameteren blir `undefined`, og programmet fortsetter. Regner du med den, blir svaret `NaN`.

### Python

Programmet stopper med `TypeError`, og meldingen forteller hvilket argument som mangler.

### Standardverdier

Du kan gi parameteren en verdi som brukes når argumentet mangler. Slike parametere står sist.

### JavaScript

```js
// Prisen er 30 kr hvis ikke noe annet er sagt
function showTicket(name, price = 30) {
    console.log(`${name} betaler ${price} kr`);
}

showTicket("Mia");
showTicket("Yusuf", 60);
```

### Python

```python
# Prisen er 30 kr hvis ikke noe annet er sagt
def showTicket(name, price=30):
    print(f"{name} betaler {price} kr")

showTicket("Mia")
showTicket("Yusuf", 60)
```

### Utskrift

```text
Mia betaler 30 kr
Yusuf betaler 60 kr
```

## Lister som argument

En liste som sendes inn, blir ikke kopiert. Funksjonen arbeider med den samme lista som resten av programmet.

### JavaScript

```js
// Dobler alle tallene i arrayen som sendes inn
function doubleAll(numbers) {
    for (let i = 0; i < numbers.length; i++) {
        numbers[i] *= 2;
    }
}

let values = [1, 2, 3];
doubleAll(values);
console.log(values.join(", "));
```

### Python

```python
# Dobler alle tallene i lista som sendes inn
def doubleAll(numbers):
    for i in range(len(numbers)):
        numbers[i] *= 2

values = [1, 2, 3]
doubleAll(values)
print(*values, sep=", ")
```

### Utskrift

```text
2, 4, 6
```

Vil du beholde originalen, sender du inn en kopi.

### Python

## Type hints og docstring

Type hints viser hvilke typer funksjonen venter. En docstring forklarer hva den gjør. Python sjekker ikke typene når programmet kjører, men de hjelper deg, editoren og andre som leser koden.

```python
# Viser type hints og docstring
def showTemperature(city: str, temperature: float) -> None:
    """Skriver ut temperaturen i en by."""
    print(f"{city}: {temperature} grader")

showTemperature("Molde", 7.5)
```

```text
Molde: 7.5 grader
```

`-> None` betyr at funksjonen ikke gir noe svar tilbake.
