---
tittel: Oversikt over en mappe
niva: utfordring
rekkefolge: 3
---

a) Lag et program som går gjennom alle filene i mappen der programmet ligger.

b) Tell hvor mange det er av hver filendelse, og vis resultatet sortert etter endelsen.

c) Skriv ut navnet på den største filen.

## Hint

`FOLDER.iterdir()` gir alt som ligger i mappen. `path.is_file()` er `True` for filer og `False` for mapper.

`path.stat().st_size` er størrelsen i byte.

## Løsning

```python
# Teller filtyper og finner den største filen i mappen
from pathlib import Path

FOLDER = Path(__file__).resolve().parent

counts = {}
largestPath = Path(__file__)
for path in FOLDER.iterdir():
    if path.is_file():
        counts[path.suffix] = counts.get(path.suffix, 0) + 1
        if path.stat().st_size > largestPath.stat().st_size:
            largestPath = path

for suffix in sorted(counts):
    print(f"{suffix}: {counts[suffix]}")
print(f"Størst: {largestPath.name} ({largestPath.stat().st_size} byte)")
```

Programmet leser bare navn og størrelser. Det endrer eller sletter ingenting.
