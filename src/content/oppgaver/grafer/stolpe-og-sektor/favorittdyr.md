---
tittel: Favorittdyr
niva: grunnleggende
rekkefolge: 1
---

I en undersøkelse svarte 12 hund, 9 katt, 4 hest og 5 fisk.

a) Vis resultatet i et stolpediagram.

b) Vis det samme i et sektordiagram med prosent.

c) Hvilket av dem gjør det lettest å se forskjell på hest og fisk?

## Hint

Bruk de samme to listene i begge diagrammene. Skriv `plt.show()` mellom dem.

## Løsning

```python
# Samme tall i to ulike diagrammer
import matplotlib.pyplot as plt

pets = ["hund", "katt", "hest", "fisk"]
counts = [12, 9, 4, 5]

plt.bar(pets, counts)
plt.title("Favorittdyr")
plt.ylabel("Antall svar")
plt.show()

plt.pie(counts, labels=pets, autopct="%.0f %%")
plt.title("Favorittdyr")
plt.show()
```

Stolpene. 4 og 5 er nesten like store sektorer, men høyden på to stolper er lett å sammenligne.
