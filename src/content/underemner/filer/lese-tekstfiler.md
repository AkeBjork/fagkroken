---
quiz:
    - type: flervalg
      tekst: 'Hvorfor bruker vi `with open(…)`?'
      valg: [Filen blir lukket av seg selv, Filen blir lest raskere, Filen blir slettet etterpå, Filen kan ikke leses uten]
      riktig: 1
      hint: Hva må gjøres når du er ferdig med en fil?
      forklaring: Når innrykket er slutt, lukkes filen, også hvis det skjer en feil.
    - type: flervalg
      tekst: 'Det står `blÃ¥bÃ¦r` i utskriften i stedet for «blåbær». Hva mangler?'
      valg: ['`encoding="utf-8"`', '`import csv`', '`strip()`', '`int()`']
      riktig: 1
      hint: Det er æ, ø og å som blir feil.
      forklaring: Uten riktig tegnkoding blir noen bokstaver tolket feil.
    - type: flervalg
      tekst: 'Hva gjør `line.strip()`?'
      valg: [Fjerner linjeskift og mellomrom i begge ender, Deler linjen i ord, Gjør om til et tall, Sletter linjen i filen]
      riktig: 1
      hint: Hver linje i filen slutter med et usynlig tegn.
      forklaring: Linjeskiftet følger med når en linje leses. `strip()` fjerner det.
---

Et program kan hente data fra en fil. Da kan dataene endres uten at du rører koden.

## Lese hele filen

Lag filen `handleliste.txt` i samme mappe som programmet:

```text
melk
brød
blåbær
```

```python
# Leser hele filen som én tekst
from pathlib import Path

FILE = Path(__file__).resolve().parent / "handleliste.txt"

with open(FILE, encoding="utf-8") as file:
    fileText = file.read()
print(fileText)
```

- `Path(__file__).resolve().parent` er mappen der programmet ligger. Da finner Python alltid filen. Se [Filstier med Path](../../filer/filstier/).
- `encoding="utf-8"` gjør at æ, ø og å blir riktige.
- `with` lukker filen når du er ferdig.

## Lese linje for linje

```python
# Legger hver linje i en liste
from pathlib import Path

FILE = Path(__file__).resolve().parent / "handleliste.txt"

groceries = []
with open(FILE, encoding="utf-8") as file:
    for line in file:
        groceries.append(line.strip())
print(groceries)
```

```text
['melk', 'brød', 'blåbær']
```

Hver linje slutter med et usynlig linjeskift. `strip()` fjerner det.

## Tall i en fil

Alt som leses fra en fil, er tekst. Gjør om til tall før du regner. Filen `poeng.txt` ser slik ut:

```text
12
30
8
```

```python
# Legger sammen tallene i filen
from pathlib import Path

FILE = Path(__file__).resolve().parent / "poeng.txt"

total = 0
with open(FILE, encoding="utf-8") as file:
    for line in file:
        total += int(line)
print(total)
```

```text
50
```

`int()` tåler linjeskiftet i slutten av linjen.

## Flere verdier på samme linje

`split` deler en linje i en liste. Filen `spillere.txt`:

```text
Ugle 12
Rev 30
```

```python
# Deler hver linje i navn og poeng
from pathlib import Path

FILE = Path(__file__).resolve().parent / "spillere.txt"

scores = {}
with open(FILE, encoding="utf-8") as file:
    for line in file:
        name, score = line.split()
        scores[name] = int(score)
print(scores["Rev"])
```

```text
30
```

Har filen kolonner med komma eller semikolon mellom, er det bedre å bruke [CSV](../../filer/lese-csv/).

## Når noe går galt

```python
# Gir en forklarende melding hvis filen mangler
from pathlib import Path

FILE = Path(__file__).resolve().parent / "finnes_ikke.txt"

try:
    with open(FILE, encoding="utf-8") as file:
        fileText = file.read()
except FileNotFoundError:
    print(f"Fant ikke {FILE.name}. Ligger den ved siden av programmet?")
```

```text
Fant ikke finnes_ikke.txt. Ligger den ved siden av programmet?
```

`try` skal bare ha de linjene som kan feile.
