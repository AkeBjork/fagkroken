---
tittel: Poeng per lag
niva: utfordring
rekkefolge: 3
---

En turnering har disse resultatene:

| Lag | Øvelse | Poeng |
|---|---|---|
| Rød | stafett | 8 |
| Blå | stafett | 10 |
| Rød | quiz | 9 |
| Blå | quiz | 5 |
| Grønn | quiz | 10 |

a) Lag en liste med ordbøker.

b) Legg sammen poengene for hvert lag i en ny ordbok.

c) Skriv ut lagene fra flest til færrest poeng.

## Hint

Bruk `get(team, 0)` når du legger sammen.

`sorted(totals, key=totals.get, reverse=True)` gir nøklene sortert etter verdiene.

## Løsning

```python
# Legger sammen poeng for hvert lag og sorterer
results = [
    {"team": "Rød", "event": "stafett", "score": 8},
    {"team": "Blå", "event": "stafett", "score": 10},
    {"team": "Rød", "event": "quiz", "score": 9},
    {"team": "Blå", "event": "quiz", "score": 5},
    {"team": "Grønn", "event": "quiz", "score": 10},
]
totals = {}
for result in results:
    team = result["team"]
    totals[team] = totals.get(team, 0) + result["score"]
for team in sorted(totals, key=totals.get, reverse=True):
    print(f"{team}: {totals[team]}")
```

```text
Rød: 17
Blå: 15
Grønn: 10
```
