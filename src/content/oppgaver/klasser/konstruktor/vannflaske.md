---
tittel: Standardverdier i en vannflaske
niva: middels
rekkefolge: 2
---

En vannflaske har en farge og en størrelse i desiliter. Den er tom når den lages.

a) Lag klassen `Bottle` med type hints. Størrelsen skal være 5 hvis ikke noe annet er sagt.

b) Lag én flaske med standardstørrelse og én på 10 desiliter.

c) Skriv ut alle attributtene til begge.

d) Hvorfor trenger ikke innholdet å være en parameter?

## Hint

Parameteren med standardverdi må stå sist.

## Løsning

```python
# En flaske er tom når den lages
class Bottle:
    def __init__(self, bottleColor: str, size: int = 5) -> None:
        self.bottleColor = bottleColor
        self.size = size
        self.waterAmount = 0

bottles = [Bottle("blå"), Bottle("grønn", 10)]
for bottle in bottles:
    print(bottle.bottleColor, bottle.size, bottle.waterAmount)
```

```text
blå 5 0
grønn 10 0
```

Alle flasker starter tomme. Da er det ingenting å velge, og verdien settes direkte.
