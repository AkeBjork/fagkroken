---
tittel: Din første klasse
niva: grunnleggende
rekkefolge: 1
---

a) Lag klassen `Dog` med attributtene navn og alder.

b) Lag en metode som skriver ut «Voff! sier» og navnet.

c) Lag to hunder, og kall metoden på begge.

d) Den ene har bursdag. Øk alderen med 1, og skriv den ut.

## Hint

Metoden trenger `self` som parameter for å få tak i navnet.

## Løsning

```python
# En klasse for hunder
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def bark(self):
        print(f"Voff! sier {self.name}")

firstDog = Dog("Luna", 3)
secondDog = Dog("Turbo", 7)
firstDog.bark()
secondDog.bark()
firstDog.age += 1
print(firstDog.age)
```

```text
Voff! sier Luna
Voff! sier Turbo
4
```
