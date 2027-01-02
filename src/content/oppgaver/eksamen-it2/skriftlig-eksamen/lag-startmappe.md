---
tittel: Lag din egen startmappe
niva: grunnleggende
rekkefolge: 1
---

Lag en mappe du kan starte fra på eksamen.

a) Lag en undermappe for hver type oppgave: klasser, datasett, spill.

b) Legg inn et lite program i hver av dem som virker, og som du forstår helt.

c) Programmet for datasett skal finne filen sin selv om mappen flyttes. Test det.

d) Slå av nettet, og kjør alle tre.

## Hint

Bruk programmer du selv har laget i løpet av året. Skriv korte kommentarer om hva som må byttes ut.

## Løsning

Et startprogram for datasett kan se slik ut:

```python
# Startprogram for datasett: bytt filnavn, skilletegn og kolonner
import csv
from pathlib import Path

FILE = Path(__file__).resolve().parent / "data.csv"

def readRows(filePath):
    rows = []
    with open(filePath, encoding="utf-8-sig") as file:
        reader = csv.reader(file, delimiter=",")
        headers = next(reader)
        for row in reader:
            rows.append(row)
    return headers, rows

if FILE.exists():
    headers, rows = readRows(FILE)
    print(headers)
    print(len(rows), "rader")
else:
    print("Fant ikke", FILE.name)
```

```text
Fant ikke data.csv
```

Flytt hele mappen til skrivebordet og kjør igjen. Da ser du om stien virker.
