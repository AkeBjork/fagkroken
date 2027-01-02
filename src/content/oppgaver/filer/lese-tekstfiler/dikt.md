---
tittel: Les et dikt
niva: grunnleggende
rekkefolge: 1
---

Lag filen `dikt.txt`:

```text
Regnet trommer på taket
katten sover i gangen
ute går en paraply
```

a) Les filen, og skriv ut hver linje med linjenummer foran.

b) Skriv ut hvor mange linjer og hvor mange ord diktet har.

## Hint

`len(line.split())` gir antall ord på linjen.

## Løsning

```python
# Skriver ut diktet med linjenummer og teller ord
from pathlib import Path

FILE = Path(__file__).resolve().parent / "dikt.txt"

lineCount = 0
wordCount = 0
with open(FILE, encoding="utf-8") as file:
    for line in file:
        lineCount += 1
        wordCount += len(line.split())
        print(f"{lineCount}: {line.strip()}")
print(f"{lineCount} linjer og {wordCount} ord")
```

```text
1: Regnet trommer på taket
2: katten sover i gangen
3: ute går en paraply
3 linjer og 12 ord
```
