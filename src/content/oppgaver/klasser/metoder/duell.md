---
tittel: To figurer i duell
niva: utfordring
rekkefolge: 3
---

To figurer slåss til en av dem har 0 liv. Hver figur har navn, liv og styrke.

a) Lag klassen `Fighter`. Metoden for angrep får den andre figuren som argument og trekker fra liv.

b) Livet skal aldri bli negativt.

c) Lag klassen `Battle` som får to figurer, og som lar dem slå annenhver gang til én har tapt.

d) Test med Troll (30 liv, 7 i styrke) og Nisse (25 liv, 9 i styrke). Trollet starter.

e) Hvordan kan du gjøre duellen mindre forutsigbar?

## Hint

Bytt om på hvem som angriper etter hver runde: `attacker, defender = defender, attacker`.

## Løsning

```python
# To figurer slår annenhver gang til én har 0 liv
class Fighter:
    def __init__(self, name: str, lives: int, strength: int) -> None:
        self.name = name
        self.lives = lives
        self.strength = strength

    def attack(self, other: "Fighter") -> None:
        other.lives -= self.strength
        if other.lives < 0:
            other.lives = 0

    def isAlive(self) -> bool:
        return self.lives > 0


class Battle:
    def __init__(self, first: Fighter, second: Fighter) -> None:
        self.attacker = first
        self.defender = second

    def startBattle(self) -> Fighter:
        while self.attacker.isAlive() and self.defender.isAlive():
            self.attacker.attack(self.defender)
            print(f"{self.attacker.name} slår. {self.defender.name} har {self.defender.lives} liv.")
            self.attacker, self.defender = self.defender, self.attacker
        if self.attacker.isAlive():
            return self.attacker
        return self.defender


if __name__ == "__main__":
    battle = Battle(Fighter("Troll", 30, 7), Fighter("Nisse", 25, 9))
    winner = battle.startBattle()
    print(f"{winner.name} vant!")
```

```text
Troll slår. Nisse har 18 liv.
Nisse slår. Troll har 21 liv.
Troll slår. Nisse har 11 liv.
Nisse slår. Troll har 12 liv.
Troll slår. Nisse har 4 liv.
Nisse slår. Troll har 3 liv.
Troll slår. Nisse har 0 liv.
Troll vant!
```

La skaden være tilfeldig, for eksempel `rd.randint(1, self.strength)`.
