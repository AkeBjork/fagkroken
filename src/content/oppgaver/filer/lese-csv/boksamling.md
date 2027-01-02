---
tittel: En samling med bøker
niva: grunnleggende
rekkefolge: 1
---

Filen `boker.csv`:

```text
tittel,sider,lest
Fjorden,210,ja
Stormen,340,nei
Nordlys,150,ja
```

a) Les filen, og skriv ut alle titlene.

b) Regn ut hvor mange sider som er lest til sammen.

## Hint

Den siste kolonnen er tekst. Sammenlign med `"ja"`.

## Løsning

```python
# Teller sidene i bøkene som er lest
import csv
from pathlib import Path

FILE = Path(__file__).resolve().parent / "boker.csv"

readPages = 0
with open(FILE, encoding="utf-8-sig") as file:
    reader = csv.reader(file)
    next(reader)
    for row in reader:
        print(row[0])
        if row[2] == "ja":
            readPages += int(row[1])
print(f"Lest: {readPages} sider")
```

```text
Fjorden
Stormen
Nordlys
Lest: 360 sider
```
