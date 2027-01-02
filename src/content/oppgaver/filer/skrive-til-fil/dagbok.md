---
tittel: Logg med dato
niva: middels
rekkefolge: 2
inndata: [Ryddet på rommet]
---

Lag et program som skriver en linje i en logg hver gang det kjøres.

a) Be brukeren om en kort tekst.

b) Legg til en linje med dagens dato og teksten.

c) Skriv ut hvor mange linjer loggen har nå.

## Hint

`from datetime import date` gir deg `date.today()`. Inne i en f-streng blir datoen til tekst.

Hvilken måte å åpne filen på tar vare på de gamle linjene?

## Løsning

```python
# Legger til en linje i loggen for hver kjøring
from datetime import date
from pathlib import Path

FILE = Path(__file__).resolve().parent / "logg.txt"

text = input("Hva gjorde du i dag? ")
with open(FILE, "a", encoding="utf-8") as file:
    file.write(f"{date.today()}: {text}\n")

lineCount = 0
with open(FILE, encoding="utf-8") as file:
    for line in file:
        lineCount += 1
print(f"Loggen har {lineCount} linjer")
```
