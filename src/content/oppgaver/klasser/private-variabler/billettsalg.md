---
tittel: Billettsalg uten overbooking
niva: utfordring
rekkefolge: 3
---

En konsertsal har et fast antall plasser. Det må aldri selges flere billetter enn det er plasser.

a) Lag klassen `Concert` med navn og antall plasser. Antall solgte billetter er privat.

b) Lag metoder for å kjøpe og avbestille. Ugyldige antall skal gi `ValueError` med en forklarende melding.

c) Lag en metode som returnerer antall ledige plasser.

d) Lag et testprogram med gyldige og ugyldige verdier.

e) Forklar hvordan klassen viser innkapsling.

## Hint

Hva er ugyldig når noen kjøper, og hva er ugyldig når noen avbestiller?

## Løsning

```python
# Konsert der antall solgte billetter er beskyttet
class Concert:
    def __init__(self, name: str, seats: int) -> None:
        self.name = name
        self.seats = seats
        self.__sold = 0

    def getAvailable(self) -> int:
        return self.seats - self.__sold

    def buy(self, count: int) -> None:
        if count < 1:
            raise ValueError("Du må kjøpe minst én billett")
        if count > self.getAvailable():
            raise ValueError(f"Det er bare {self.getAvailable()} plasser igjen")
        self.__sold += count

    def cancel(self, count: int) -> None:
        if count < 1 or count > self.__sold:
            raise ValueError("Ugyldig antall billetter å avbestille")
        self.__sold -= count


if __name__ == "__main__":
    concert = Concert("Vårkonsert", 100)
    for count in [60, 50, -2]:
        try:
            concert.buy(count)
            print(f"Kjøpte {count}")
        except ValueError as error:
            print(error)
    concert.cancel(10)
    print("Ledige:", concert.getAvailable())
    try:
        concert.cancel(500)
    except ValueError as error:
        print(error)
```

```text
Kjøpte 60
Det er bare 40 plasser igjen
Du må kjøpe minst én billett
Ledige: 50
Ugyldig antall billetter å avbestille
```

Opplysningene og reglene for dem ligger samlet i klassen. Resten av programmet kan bare bruke metodene, og da kan ikke salen bli overbooket.
