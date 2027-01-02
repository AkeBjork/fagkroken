---
tittel: Et program som sjekker bibliotekene
niva: middels
rekkefolge: 2
---

Lag et program som forteller hvilke biblioteker som er klare til bruk.

a) Lag en liste med `random`, `csv` og `finnesikke`.

b) Gå gjennom listen, og skriv ut om hvert av dem finnes.

c) Hvorfor er det nyttig å sjekke dette i god tid før en eksamen?

## Hint

`find_spec(navn)` fra `importlib.util` gir `None` når biblioteket ikke finnes.

## Løsning

```python
# Sjekker om biblioteker er installert
from importlib.util import find_spec

libraries = ["random", "csv", "finnesikke"]
for library in libraries:
    if find_spec(library) is None:
        print(library, "mangler")
    else:
        print(library, "er klar")
```

```text
random er klar
csv er klar
finnesikke mangler
```

c) Under eksamen kan det hende at du ikke har tilgang til nettet, og da kan du ikke installere noe.
