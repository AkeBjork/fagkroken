---
tittel: Nedbør som diagram
niva: middels
rekkefolge: 2
---

Filen `nedbor.csv` bruker semikolon og desimalkomma:

```text
måned;nedbør
jan;54,2
feb;40,1
mar;47,8
apr;41,0
mai;53,6
jun;65,3
```

a) Les filen, og lag to lister.

b) Skriv ut måneden med mest nedbør.

c) Vis nedbøren i et stolpediagram med tittel og enhet.

## Hint

Bytt komma med punktum før du bruker `float()`.

`rainfall.index(max(rainfall))` gir plassen til den største verdien.

## Løsning

```python
# Leser nedbør og viser den i et stolpediagram
import csv
from pathlib import Path
import matplotlib.pyplot as plt

FILE = Path(__file__).resolve().parent / "nedbor.csv"

months = []
rainfall = []
with open(FILE, encoding="utf-8-sig") as file:
    reader = csv.reader(file, delimiter=";")
    next(reader)
    for row in reader:
        months.append(row[0])
        rainfall.append(float(row[1].replace(",", ".")))

print("Mest nedbør:", months[rainfall.index(max(rainfall))])

plt.bar(months, rainfall)
plt.title("Nedbør første halvår")
plt.ylabel("Millimeter")
plt.show()
```

```text
Mest nedbør: jun
```
