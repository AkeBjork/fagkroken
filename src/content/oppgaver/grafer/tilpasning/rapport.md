---
tittel: Et diagram til en rapport
niva: utfordring
rekkefolge: 3
---

To kaféer har hatt disse inntektene i tusen kroner fra januar til juni: Havna 40, 42, 50, 61, 75, 90 og Toppen 70, 68, 66, 60, 55, 52.

a) Tegn begge i samme diagram, med ulik strek og forklaring.

b) Marker punktet der Havna første gang har høyere inntekt enn Toppen, med en pil og teksten «Havna tar ledelsen».

c) Lagre diagrammet som et skarpt bilde ved siden av programmet.

## Hint

Finn måneden med en løkke som sammenligner listene.

`plt.annotate(tekst, xy=(x, y), xytext=(x2, y2), arrowprops={"arrowstyle": "->"})` lager en pil.

## Løsning

```python
# Sammenligner inntekten til to kafeer og markerer skiftet
from pathlib import Path
import matplotlib.pyplot as plt

FOLDER = Path(__file__).resolve().parent
months = ["jan", "feb", "mar", "apr", "mai", "jun"]
harbor = [40, 42, 50, 61, 75, 90]
hilltop = [70, 68, 66, 60, 55, 52]

index = 0
while harbor[index] <= hilltop[index]:
    index += 1
print(months[index])

plt.plot(months, harbor, marker="o", label="Havna")
plt.plot(months, hilltop, marker="s", linestyle="--", label="Toppen")
plt.annotate("Havna tar ledelsen", xy=(index, harbor[index]), xytext=(0.5, 85), arrowprops={"arrowstyle": "->"})
plt.title("Inntekt første halvår")
plt.ylabel("Tusen kroner")
plt.ylim(0, 100)
plt.legend(loc="lower center")
plt.savefig(FOLDER / "inntekt.png", dpi=200)
plt.show()
```

```text
apr
```
