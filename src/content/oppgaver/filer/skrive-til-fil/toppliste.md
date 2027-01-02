---
tittel: En toppliste som huskes
niva: utfordring
rekkefolge: 3
---

a) Lag en funksjon som leser en toppliste fra en CSV-fil. Finnes ikke filen, skal den returnere en tom liste.

b) Lag en funksjon som legger til et resultat, sorterer listen og lagrer bare de tre beste.

c) Test med Ugle 120, Rev 300, Mår 80 og Falk 210.

## Hint

La hvert resultat være en tuppel med navn og poeng. Sorter med en funksjon som henter poengene.

## Løsning

```python
# Lagrer de tre beste resultatene i en fil
import csv
from pathlib import Path

FILE = Path(__file__).resolve().parent / "toppliste.csv"

def getScore(result):
    return result[1]

def readResults():
    results = []
    if FILE.exists():
        with open(FILE, encoding="utf-8") as file:
            for row in csv.reader(file):
                results.append((row[0], int(row[1])))
    return results

def addResult(name, score):
    results = readResults()
    results.append((name, score))
    results.sort(key=getScore, reverse=True)
    with open(FILE, "w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file)
        for result in results[:3]:
            writer.writerow(result)

for name, score in [("Ugle", 120), ("Rev", 300), ("Mår", 80), ("Falk", 210)]:
    addResult(name, score)
for name, score in readResults():
    print(f"{name}: {score}")
```

```text
Rev: 300
Falk: 210
Ugle: 120
```
