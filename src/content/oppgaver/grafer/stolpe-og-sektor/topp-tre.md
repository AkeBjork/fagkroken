---
tittel: De tre største
niva: utfordring
rekkefolge: 3
---

En ordbok har antall besøkende på fem museer i tusen: `{"Sjøfart": 82, "Kunst": 140, "Teknisk": 118, "Natur": 97, "Musikk": 54}`.

a) Finn de tre største, uten å endre ordboken.

b) Vis dem i et liggende stolpediagram, med den største øverst.

c) Skriv tallet i enden av hver stolpe.

## Hint

`sorted(visitors, key=visitors.get, reverse=True)` gir navnene fra størst til minst. Ta med de tre første med `[:3]`.

`barh` tegner nedenfra og opp. `plt.text(x, y, tekst)` skriver tekst i diagrammet.

## Løsning

```python
# Viser de tre mest besøkte museene
import matplotlib.pyplot as plt

visitors = {"Sjøfart": 82, "Kunst": 140, "Teknisk": 118, "Natur": 97, "Musikk": 54}
topThree = sorted(visitors, key=visitors.get, reverse=True)[:3]
topThree.reverse()
topCounts = []
for name in topThree:
    topCounts.append(visitors[name])

plt.barh(topThree, topCounts)
for i in range(3):
    plt.text(topCounts[i] + 1, i, topCounts[i])
plt.title("De tre mest besøkte museene")
plt.xlabel("Besøkende (tusen)")
plt.show()
```
