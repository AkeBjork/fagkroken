---
quiz:
    - type: flervalg
      tekst: 'Hva skjer når `assert 2 + 2 == 5` kjøres?'
      valg: [Programmet stopper med `AssertionError`, 'Det skrives ut `False`', Ingenting, Regnestykket blir rettet]
      riktig: 1
      hint: '`assert` krever at påstanden er sann.'
      forklaring: Er påstanden usann, stopper programmet. Er den sann, skjer det ingenting.
    - type: flervalg
      tekst: En metode godtar at alderen blir -5, og programmet fortsetter. Hva er dette?
      valg: ['En logisk feil, fordi programmet virker, men gir galt resultat', 'En syntaksfeil', 'Et unntak', 'Ingen feil']
      riktig: 1
      hint: Programmet krasjer ikke.
      forklaring: Logiske feil er vanskelige å oppdage fordi du ikke får noen feilmelding.
    - type: flervalg
      tekst: 'Hva gjør `raise ValueError("For stort")`?'
      valg: [Stopper metoden og sender en feil til koden som kalte den, Skriver ut teksten og fortsetter, Retter verdien, Sletter objektet]
      riktig: 1
      hint: '«Raise» betyr å heve eller reise.'
      forklaring: Feilen kan fanges med `try` og `except`. Blir den ikke fanget, stopper programmet.
    - type: flervalg
      tekst: 'En funksjon skal godta tall fra 1 til 10. Hvilke verdier er viktigst å teste?'
      valg: ['0, 1, 10 og 11', '4, 5 og 6', 'Bare 5', '100 og 1000']
      riktig: 1
      hint: Feil gjemmer seg ofte ved grensene.
      forklaring: Det er lett å skrive `<` i stedet for `<=`. Det merkes bare rett ved grensene.
---

Testing viser om programmet gjør det det skal. Feil som oppdages tidlig, er mye lettere å rette.

## Tre typer feil

| Type | Hva skjer? | Eksempel |
|---|---|---|
| syntaksfeil | programmet starter ikke | et kolon mangler |
| unntak (exception) | programmet stopper underveis | deling på null |
| logisk feil | programmet gir galt svar | pluss i stedet for minus |

Logiske feil er vanskeligst å finne, fordi du ikke får noen melding.

## Hva bør testes?

1. **Vanlige verdier:** Gir de riktig svar?
2. **Grensene:** Er grensen fra 1 til 10, tester du 0, 1, 10 og 11.
3. **Ugyldige verdier:** negative tall, tekst der det skal være tall, og ingenting.

Bestem hva du forventer før du kjører testen.

## assert

`assert` sjekker at noe er sant. Er det usant, stopper programmet med en melding.

```python
# Tester en funksjon med kjente svar
def getShipping(weight):
    if weight <= 2:
        return 59
    return 99

assert getShipping(1) == 59, "1 kg skal koste 59"
assert getShipping(2) == 59, "2 kg skal koste 59"
assert getShipping(2.1) == 99, "2,1 kg skal koste 99"
print("Alle testene gikk bra")
```

```text
Alle testene gikk bra
```

## Mange tester i en løkke

```python
# Hver test er en tuppel med verdi og forventet svar
def toFahrenheit(celsius):
    return celsius * 9 / 5 + 32

tests = [(0, 32), (100, 212), (-40, -40)]
for celsius, expected in tests:
    answer = toFahrenheit(celsius)
    if answer == expected:
        print(f"OK: {celsius}")
    else:
        print(f"FEIL: {celsius} ga {answer}, forventet {expected}")
```

```text
OK: 0
OK: 100
OK: -40
```

En ny test er bare én ny tuppel i listen.

## Stopp gale verdier med raise

Denne klassen har to logiske feil: Den godtar negative tall, og den kan bli mer enn full. Tekst gir et unntak.

```python
# Uten kontroll godtas alt
class Tank:
    def __init__(self, capacity: float) -> None:
        self.capacity = capacity
        self.amount = 0

    def increase(self, amount: float) -> None:
        self.amount += amount

tank = Tank(40)
tank.increase(-15)
print(tank.amount)
```

```text
-15
```

Med `raise` stopper metoden før noe blir endret:

```python
# Kontroll av type og verdi før tanken endres
class Tank:
    def __init__(self, capacity: float) -> None:
        self.capacity = capacity
        self.amount = 0

    def increase(self, amount: float) -> None:
        if not isinstance(amount, (int, float)):
            raise TypeError("Mengden må være et tall")
        if amount < 0:
            raise ValueError("Mengden kan ikke være negativ")
        if self.amount + amount > self.capacity:
            raise ValueError("Det er ikke plass til så mye")
        self.amount += amount


tank = Tank(40)
for amount in [30, -5, 20, "mye"]:
    try:
        tank.increase(amount)
        print(f"Fylte {amount}")
    except (ValueError, TypeError) as error:
        print(f"Stoppet: {error}")
print(tank.amount)
```

```text
Fylte 30
Stoppet: Mengden kan ikke være negativ
Stoppet: Det er ikke plass til så mye
Stoppet: Mengden må være et tall
30
```

- `ValueError`: typen er riktig, men verdien er gal.
- `TypeError`: typen er gal.

Den siste linjen viser at de gale verdiene ikke ødela noe. Et slikt program kalles et testprogram.

## Finn feilen

1. Les den nederste linjen i feilmeldingen først. Den sier hva som er galt.
2. Se på linjenummeret.
3. Skriv ut variablene før linjen: `print(f"{amount = }")` viser både navn og verdi.
4. Test én del om gangen.
5. Fjern utskriftene når feilen er rettet.

## Test på brukere

Kode kan være riktig og likevel vanskelig å bruke. La noen prøve programmet uten at du forklarer. Se hva de gjør, og skriv ned hvor de stopper opp.
