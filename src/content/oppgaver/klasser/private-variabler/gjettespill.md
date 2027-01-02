---
tittel: Et hemmelig tall
niva: middels
rekkefolge: 2
---

a) Lag klassen `SecretNumber` som får et tall fra 1 til 100 og lagrer det privat. Den skal også telle antall forsøk privat.

b) Lag en metode som får et gjett og returnerer «For lavt», «For høyt» eller «Riktig».

c) Lag en metode som returnerer antall forsøk. Hvorfor skal det ikke finnes en metode som setter antall forsøk?

d) Test med tallet 42 og gjettene 50, 25 og 42.

## Hint

Forsøkene telles inne i metoden som sjekker gjettet.

## Løsning

```python
# Tallet og antall forsøk er private
class SecretNumber:
    def __init__(self, number: int) -> None:
        self.__number = number
        self.__attempts = 0

    def checkGuess(self, guess: int) -> str:
        self.__attempts += 1
        if guess < self.__number:
            return "For lavt"
        if guess > self.__number:
            return "For høyt"
        return "Riktig"

    def getAttempts(self) -> int:
        return self.__attempts

secretNumber = SecretNumber(42)
for guess in [50, 25, 42]:
    print(guess, secretNumber.checkGuess(guess))
print("Forsøk:", secretNumber.getAttempts())
```

```text
50 For høyt
25 For lavt
42 Riktig
Forsøk: 3
```

Antall forsøk skal bare endres når noen gjetter. Med en set-metode kunne resten av programmet jukset.
