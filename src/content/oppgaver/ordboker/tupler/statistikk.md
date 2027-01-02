---
tittel: Tre svar fra én funksjon
niva: middels
rekkefolge: 2
---

a) Lag en funksjon som får en liste med tall, og som returnerer det minste, det største og gjennomsnittet.

b) Test den med `[4, 8, 6, 2]`, og pakk ut svaret i tre variabler.

c) Hva slags datatype returnerer funksjonen?

## Hint

Skriv verdiene etter `return` med komma mellom.

Gjennomsnittet kan regnes ut med en løkke, og så deler du på `len`.

## Løsning

```python
# Returnerer minste, største og gjennomsnitt
def getStatistics(numbers):
    total = 0
    for number in numbers:
        total += number
    return min(numbers), max(numbers), total / len(numbers)

lowest, highest, average = getStatistics([4, 8, 6, 2])
print(f"Minst: {lowest}, størst: {highest}, snitt: {average}")
```

```text
Minst: 2, størst: 8, snitt: 5.0
```

Funksjonen returnerer en tuppel.
