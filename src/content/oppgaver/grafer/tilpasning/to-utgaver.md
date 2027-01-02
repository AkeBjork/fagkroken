---
tittel: Ærlig og uærlig
niva: middels
rekkefolge: 2
---

Et firma solgte 980, 990, 1000 og 1010 sykler i fire år.

a) Lag to stolpediagrammer ved siden av hverandre. I det ene starter y-aksen på 0, i det andre på 970.

b) Gi dem overskriftene «Stabilt salg» og «Kraftig vekst».

c) Hvilken overskrift er mest ærlig?

## Hint

Bruk `plt.subplot(1, 2, 1)` og `plt.subplot(1, 2, 2)`. `plt.ylim` gjelder bare den ruten du er i.

## Løsning

```python
# Samme tall med to ulike y-akser
import matplotlib.pyplot as plt

years = ["2023", "2024", "2025", "2026"]
sales = [980, 990, 1000, 1010]

plt.figure(figsize=(8, 4))
plt.subplot(1, 2, 1)
plt.bar(years, sales)
plt.title("Stabilt salg")

plt.subplot(1, 2, 2)
plt.bar(years, sales)
plt.ylim(970, 1015)
plt.title("Kraftig vekst")

plt.tight_layout()
plt.show()
```

«Stabilt salg». Økningen er omtrent 3 prosent på tre år. Diagrammet til høyre får den til å se enorm ut.
