---
tittel: Gjør diagrammet lesbart
niva: grunnleggende
rekkefolge: 1
---

Dette diagrammet sier lite:

```python
# Et diagram uten forklaring
import matplotlib.pyplot as plt

plt.plot([1, 2, 3, 4], [12, 18, 17, 25])
plt.show()
```

Tallene er antall medlemmer i en klubb i fire år på rad.

a) Legg til tittel og tekst på aksene.

b) Vis bare hele år på x-aksen.

c) La y-aksen starte på 0, og legg til rutenett.

## Hint

`plt.xticks` bestemmer hvilke tall som vises.

## Løsning

```python
# Samme tall, men lett å forstå
import matplotlib.pyplot as plt

years = [1, 2, 3, 4]
members = [12, 18, 17, 25]

plt.plot(years, members, marker="o")
plt.title("Medlemmer i klubben")
plt.xlabel("År")
plt.ylabel("Antall medlemmer")
plt.xticks(years)
plt.ylim(0, 30)
plt.grid()
plt.show()
```
