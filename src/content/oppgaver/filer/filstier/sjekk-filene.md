---
tittel: Sjekk at alle filene er med
niva: middels
rekkefolge: 2
---

Før du leverer et spill, vil du vite om noen filer mangler.

a) Lag en liste med filnavnene spillet trenger: `ball.png`, `hopp.wav` og `bane.csv`.

b) Lag en funksjon som returnerer en liste med dem som ikke finnes i mappen `src`.

c) Skriv ut en tydelig melding i begge tilfeller.

## Hint

`(SRC / filename).exists()` er `True` når filen finnes.

## Løsning

```python
# Finner filer som mangler i mappen src
from pathlib import Path

SRC = Path(__file__).resolve().parent / "src"
filenames = ["ball.png", "hopp.wav", "bane.csv"]

def getMissing(filenames):
    missing = []
    for filename in filenames:
        if not (SRC / filename).exists():
            missing.append(filename)
    return missing

missing = getMissing(filenames)
if len(missing) == 0:
    print("Alle filene er på plass")
else:
    print("Mangler:", ", ".join(missing))
```

```text
Mangler: ball.png, hopp.wav, bane.csv
```

Utskriften over er for en tom mappe.
