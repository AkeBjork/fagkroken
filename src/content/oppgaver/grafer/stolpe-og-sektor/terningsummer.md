---
tittel: Summen av to terninger
niva: middels
rekkefolge: 2
---

a) Kast to terninger 10 000 ganger, og tell hvor ofte hver sum fra 2 til 12 kommer.

b) Vis resultatet i et stolpediagram.

c) Hvorfor er 7 vanligst?

## Hint

Bruk en ordbok der nøklene er summene fra 2 til 12 og verdiene starter på 0.

`list(counts.keys())` gir en liste med nøklene.

## Løsning

```python
# Teller summen av to terninger
import random as rd
import matplotlib.pyplot as plt

counts = {}
for total in range(2, 13):
    counts[total] = 0

for i in range(10000):
    total = rd.randint(1, 6) + rd.randint(1, 6)
    counts[total] += 1

plt.bar(list(counts.keys()), list(counts.values()))
plt.title("10 000 kast med to terninger")
plt.xlabel("Sum")
plt.ylabel("Antall")
plt.show()
```

Det er seks måter å få 7 på (1+6, 2+5, 3+4, 4+3, 5+2 og 6+1), men bare én måte å få 2 eller 12 på.
