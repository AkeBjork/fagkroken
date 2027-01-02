---
tittel: Hvilke planter trenger vann?
niva: grunnleggende
rekkefolge: 1
---

Tre planter har navn og antall dager siden sist de fikk vann: kaktus 12, bregne 4 og basilikum 2.

a) Lag en liste med ordbøker.

b) Skriv ut navnet på alle plantene.

c) Skriv ut hvilke som ikke har fått vann på 3 dager eller mer.

d) Bregnen får vann. Oppdater listen.

## Hint

Dagene for bregnen settes til 0. Hvilken plass har den i listen?

## Løsning

```python
# Holder oversikt over vanning
plants = [
    {"name": "kaktus", "days": 12},
    {"name": "bregne", "days": 4},
    {"name": "basilikum", "days": 2},
]
for plant in plants:
    print(plant["name"])
print("Trenger vann:")
for plant in plants:
    if plant["days"] >= 3:
        print(plant["name"])
plants[1]["days"] = 0
print(plants[1])
```

```text
kaktus
bregne
basilikum
Trenger vann:
kaktus
bregne
{'name': 'bregne', 'days': 0}
```
