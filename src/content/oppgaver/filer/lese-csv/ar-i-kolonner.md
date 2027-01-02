---
tittel: Ett år per kolonne
niva: utfordring
rekkefolge: 3
---

Noen datasett har årene bortover. Filen `syklister.csv` viser antall syklister i tusen:

```text
by,type,2023,2024,2025
Nordby,elsykkel,10,16,25
Nordby,vanlig,40,38,35
Sørby,elsykkel,5,9,14
Sørby,vanlig,30,31,29
```

a) Hent årene fra overskriftsraden.

b) Legg sammen byene, så du får én liste for elsykkel og én for vanlig sykkel.

c) Vis de to listene i et linjediagram med forklaring.

d) La løsningen virke også hvis det kommer flere år og flere typer i filen.

## Hint

`headers[2:]` er alt fra og med kolonne 2.

Bruk en ordbok der typen er nøkkel og verdien er en liste med én sum per år.

## Løsning

```python
# Legger sammen byene og viser én linje per type
import csv
from pathlib import Path
import matplotlib.pyplot as plt

FILE = Path(__file__).resolve().parent / "syklister.csv"

years = []
totals = {}
with open(FILE, encoding="utf-8-sig") as file:
    reader = csv.reader(file)
    headers = next(reader)
    for columnName in headers[2:]:
        years.append(int(columnName))
    for row in reader:
        bikeType = row[1]
        if bikeType not in totals:
            totals[bikeType] = [0] * len(years)
        for i in range(len(years)):
            totals[bikeType][i] += int(row[i + 2])
print(totals)

for bikeType, counts in totals.items():
    plt.plot(years, counts, marker="o", label=bikeType)
plt.title("Syklister")
plt.ylabel("Antall (tusen)")
plt.xticks(years)
plt.legend()
plt.show()
```

```text
{'elsykkel': [15, 25, 39], 'vanlig': [70, 69, 64]}
```
