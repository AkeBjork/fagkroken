---
tittel: Midt mellom to punkter
niva: grunnleggende
rekkefolge: 1
---

a) Lag en funksjon som tar imot to punkter (tupler) og returnerer punktet midt mellom dem.

b) Test med (0, 0) og (10, 4).

c) Start i (0, 0), og gå halvveis mot (100, 100) fem ganger. Skriv ut punktet hver gang. Kommer du fram?

## Hint

Midten er gjennomsnittet av x-verdiene og gjennomsnittet av y-verdiene.

## Løsning

```python
# Finner punktet midt mellom to punkter
def getMiddle(firstPoint, secondPoint):
    x = (firstPoint[0] + secondPoint[0]) / 2
    y = (firstPoint[1] + secondPoint[1]) / 2
    return (x, y)

print(getMiddle((0, 0), (10, 4)))

point = (0, 0)
for i in range(5):
    point = getMiddle(point, (100, 100))
    print(point)
```

```text
(5.0, 2.0)
(50.0, 50.0)
(75.0, 75.0)
(87.5, 87.5)
(93.75, 93.75)
(96.875, 96.875)
```

Du kommer nærmere hver gang, men aldri helt fram.
