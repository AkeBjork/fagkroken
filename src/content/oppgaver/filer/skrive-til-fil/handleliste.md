---
tittel: Lagre en handleliste
niva: grunnleggende
rekkefolge: 1
---

a) Lag en liste med tre varer, og lagre dem i en fil med én vare per linje.

b) Legg til en fjerde vare nederst, uten å slette de andre.

c) Les filen, og skriv ut innholdet.

## Hint

Bruk `"w"` i a og `"a"` i b.

## Løsning

```python
# Lagrer varer og legger til én til slutt
from pathlib import Path

FILE = Path(__file__).resolve().parent / "varer.txt"
groceries = ["melk", "brød", "ost"]

with open(FILE, "w", encoding="utf-8") as file:
    for item in groceries:
        file.write(item + "\n")

with open(FILE, "a", encoding="utf-8") as file:
    file.write("epler\n")

with open(FILE, encoding="utf-8") as file:
    for line in file:
        print(line.strip())
```

```text
melk
brød
ost
epler
```
