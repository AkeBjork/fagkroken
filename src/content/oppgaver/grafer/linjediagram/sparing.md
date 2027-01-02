---
tittel: Hvem har spart mest?
niva: middels
rekkefolge: 2
---

Person A starter med 0 kr og sparer 300 kr i måneden. Person B starter med 2000 kr og sparer 100 kr i måneden.

a) Lag listene med en løkke for 0 til 12 måneder.

b) Tegn begge i samme diagram, med forklaring.

c) Når har de like mye? Les det av i diagrammet, og sjekk med regning.

## Hint

For hver måned er beløpet startbeløpet pluss måneden ganget med sparingen.

## Løsning

```python
# Sammenligner to måter å spare på
import matplotlib.pyplot as plt

months = []
firstSavings = []
secondSavings = []
for month in range(13):
    months.append(month)
    firstSavings.append(300 * month)
    secondSavings.append(2000 + 100 * month)

plt.plot(months, firstSavings, marker="o", label="Person A")
plt.plot(months, secondSavings, marker="s", linestyle="--", label="Person B")
plt.title("Sparing i ett år")
plt.xlabel("Måneder")
plt.ylabel("Kroner")
plt.legend()
plt.show()
```

Linjene krysser etter 10 måneder. Da har begge 3000 kr: 300 · 10 = 3000 og 2000 + 100 · 10 = 3000.
