---
quiz:
    - type: flervalg
      tekst: 'Hva skjer med innholdet når du åpner en fil med `"w"`?'
      valg: [Det gamle innholdet blir slettet, Det nye legges til nederst, Ingenting kan skrives, Filen blir kopiert]
      riktig: 1
      hint: W-en står for «write».
      forklaring: '`"w"` starter med en tom fil. Bruk `"a"` for å legge til.'
    - type: flervalg
      tekst: 'Hva må du skrive for å få linjeskift med `file.write`?'
      valg: ['`\n`', '`<br>`', '`print`', 'Ingenting']
      riktig: 1
      hint: '`write` gjør akkurat det du ber om.'
      forklaring: '`print` lager linjeskift av seg selv, men det gjør ikke `write`.'
---

**For spesielt interesserte (ikke eksamensrelevant).** Et program kan også lagre resultater i en fil, så de er der neste gang programmet startes.

## Skrive

```python
# Lager filen, eller skriver over den hvis den finnes
from pathlib import Path

FILE = Path(__file__).resolve().parent / "rekord.txt"

with open(FILE, "w", encoding="utf-8") as file:
    file.write("Ugle\n")
    file.write("310\n")

with open(FILE, encoding="utf-8") as file:
    print(file.read().strip())
```

```text
Ugle
310
```

`write` tar bare tekst. Et tall må gjøres om: `file.write(str(score))`. Linjeskift lager du selv med `\n`.

## To måter å åpne på

| Kode | Gjør |
|---|---|
| `"w"` | sletter det gamle og skriver nytt |
| `"a"` | legger til nederst |

Vær forsiktig med `"w"`. Det gamle innholdet er borte med en gang filen åpnes, og du får ingen advarsel.

## Lagre en rekord

```python
# Lagrer bare når rekorden er slått
from pathlib import Path

FILE = Path(__file__).resolve().parent / "rekord_tall.txt"

def readRecord():
    if not FILE.exists():
        return 0
    with open(FILE, encoding="utf-8") as file:
        return int(file.read())

def saveRecord(score):
    with open(FILE, "w", encoding="utf-8") as file:
        file.write(str(score))

for score in [120, 90, 200]:
    if score > readRecord():
        saveRecord(score)
print(readRecord())
```

```text
200
```

`FILE.exists()` sjekker om filen finnes. Det gjør den ikke første gang.

## Skrive CSV

```python
# Lagrer en tabell som kan åpnes i et regneark
import csv
from pathlib import Path

FILE = Path(__file__).resolve().parent / "resultater.csv"

with open(FILE, "w", encoding="utf-8", newline="") as file:
    writer = csv.writer(file, delimiter=";")
    writer.writerow(["navn", "poeng"])
    writer.writerow(["Ugle", 310])

with open(FILE, encoding="utf-8") as file:
    print(file.read().strip())
```

```text
navn;poeng
Ugle;310
```

`newline=""` hindrer tomme linjer mellom radene på Windows.

## Ikke lagre hemmeligheter

Alle som har tilgang til mappen, kan lese filen. Lagre aldri passord eller opplysninger om andre i en vanlig tekstfil.
