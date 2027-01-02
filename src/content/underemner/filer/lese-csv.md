---
quiz:
    - type: flervalg
      tekst: Hva er en CSV-fil?
      valg: [En tekstfil med én rad per linje og et skilletegn mellom verdiene, En type bilde, Et Python-program, En kryptert fil]
      riktig: 1
      hint: Forkortelsen står for «comma-separated values».
      forklaring: Den er som en enkel tabell, og kan åpnes i både en teksteditor og et regneark.
    - type: flervalg
      tekst: 'Hva gjør `next(reader)` rett etter at leseren er laget?'
      valg: [Leser overskriftsraden, Går til neste fil, Hopper til siste rad, Starter på nytt]
      riktig: 1
      hint: Hva står på den første linjen i filen?
      forklaring: Da er overskriftene tatt ut, og løkka får bare dataene.
    - type: flervalg
      tekst: 'En rad er `["2024", "153"]`. Hvordan får du tallet 153?'
      valg: ['`int(row[1])`', '`row[1]`', '`row[153]`', '`int(row)`']
      riktig: 1
      hint: Alt som leses fra en fil, er tekst.
      forklaring: '`row[1]` er teksten `"153"`. `int()` gjør den om til et tall.'
    - type: flervalg
      tekst: 'Filen har semikolon mellom verdiene. Hva må du legge til?'
      valg: ['`delimiter=";"`', '`encoding=";"`', '`split=";"`', 'Ingenting']
      riktig: 1
      hint: Det engelske ordet for skilletegn.
      forklaring: Komma er standard. Norske filer bruker ofte semikolon.
---

En CSV-fil er en tabell lagret som tekst. Mange datasett på nettet kan lastes ned som CSV.

## Slik ser filen ut

Filen `besokende.csv`:

```text
år;sommer;vinter
2024;1200;450
2025;1350;430
2026;1500;510
```

Den første raden er overskrifter. Verdiene er skilt med semikolon her. Det kan også være komma, så åpne alltid filen og se etter først.

## Lese med csv

```python
# Skriver ut hver rad som en liste
import csv
from pathlib import Path

FILE = Path(__file__).resolve().parent / "besokende.csv"

with open(FILE, encoding="utf-8-sig") as file:
    reader = csv.reader(file, delimiter=";")
    headers = next(reader)
    print(headers)
    for row in reader:
        print(row)
```

```text
['år', 'sommer', 'vinter']
['2024', '1200', '450']
['2025', '1350', '430']
['2026', '1500', '510']
```

- `csv.reader` deler hver linje opp i en liste.
- `delimiter` er skilletegnet. Uten det brukes komma.
- `next(reader)` leser overskriftsraden.
- `utf-8-sig` virker både på vanlige filer og på filer fra Excel, som kan ha et usynlig tegn først.

## Lag lister av kolonnene

Alle verdiene er tekst. Gjør om til tall når du leser dem.

```python
# Én liste per kolonne, klar til et diagram
import csv
from pathlib import Path

FILE = Path(__file__).resolve().parent / "besokende.csv"

years = []
summerVisits = []
with open(FILE, encoding="utf-8-sig") as file:
    reader = csv.reader(file, delimiter=";")
    next(reader)
    for row in reader:
        years.append(int(row[0]))
        summerVisits.append(int(row[1]))
print(years)
print(summerVisits)
```

```text
[2024, 2025, 2026]
[1200, 1350, 1500]
```

Nå kan listene brukes i et [linjediagram](../../grafer/linjediagram/): `plt.plot(years, summerVisits, marker="o")`.

## Tall med komma

Norske filer skriver ofte `2,5`. `float` krever punktum, så du må bytte tegnet først:

```python
# Bytter desimalkomma med punktum
text = "2,5"
print(float(text.replace(",", ".")))
```

```text
2.5
```

Store tall kan ha mellomrom, for eksempel `12 000`. Fjern det med `text.replace(" ", "")`.

## Velge ut rader

Filen `dyr.csv`, denne gangen med komma:

```text
navn,art,vekt
Luna,hund,24
Pus,katt,4
Turbo,hund,9
```

```python
# Lager objekter av bare hundene
import csv
from pathlib import Path

FILE = Path(__file__).resolve().parent / "dyr.csv"

class Dog:
    def __init__(self, name: str, weight: float) -> None:
        self.name = name
        self.weight = weight

dogs = []
with open(FILE, encoding="utf-8-sig") as file:
    reader = csv.reader(file)
    next(reader)
    for row in reader:
        if row[1] == "hund":
            dogs.append(Dog(row[0], float(row[2])))
for dog in dogs:
    print(dog.name, dog.weight)
```

```text
Luna 24.0
Turbo 9.0
```

## Før du starter

1. Åpne filen i VS Code. Hva er skilletegnet?
2. Er det en overskriftsrad, eller flere?
3. Hvilke kolonner trenger du? Tell fra 0.
4. Er tallene skrevet med komma, mellomrom eller enhet?
5. Mangler det verdier noen steder?
