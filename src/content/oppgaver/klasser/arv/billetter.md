---
tittel: Billetter med ulik pris
niva: middels
rekkefolge: 2
---

Et museum selger vanlige billetter til 150 kr. Studentbilletter har 40 % rabatt. Gruppebilletter gjelder et antall personer og koster 100 kr per person.

a) Lag superklassen `Ticket` og to subklasser. Alle skal ha en metode som returnerer prisen.

b) Lag en liste med én av hver, der gruppen er på 12 personer, og regn ut samlet pris.

c) Hvorfor slipper du `if`-setninger for å finne ut hvilken billett det er?

## Hint

Studentbilletten kan bruke `super().getPrice()` og gange med 0,6.

## Løsning

```python
# Tre typer billetter med samme metode
class Ticket:
    def getPrice(self) -> float:
        return 150


class StudentTicket(Ticket):
    def getPrice(self) -> float:
        return super().getPrice() * 0.6


class GroupTicket(Ticket):
    def __init__(self, people: int) -> None:
        self.people = people

    def getPrice(self) -> float:
        return 100 * self.people


tickets = [Ticket(), StudentTicket(), GroupTicket(12)]
total = 0
for ticket in tickets:
    total += ticket.getPrice()
print(f"{total:.0f} kr")
```

```text
1440 kr
```

Hvert objekt vet selv hvordan prisen regnes ut. Kommer det en ny type billett, lager du bare en ny subklasse. Løkka er den samme.
