---
tittel: Innenfor sirkelen?
niva: middels
rekkefolge: 2
---

a) Lag 1000 tilfeldige punkter der x og y er mellom -1 og 1.

b) Del dem i to grupper: de som er innenfor en sirkel med radius 1, og de som er utenfor.

c) Tegn gruppene med ulik farge og form.

d) Regn ut 4 ganger andelen som er innenfor. Hvilket kjent tall ligner det på?

## Hint

Et punkt er innenfor når `x ** 2 + y ** 2 <= 1`.

`plt.axis("equal")` gjør at sirkelen ikke blir flatklemt.

## Løsning

```python
# Finner en verdi for pi med tilfeldige punkter
import random as rd
import matplotlib.pyplot as plt

insideX = []
insideY = []
outsideX = []
outsideY = []
for i in range(1000):
    x = rd.uniform(-1, 1)
    y = rd.uniform(-1, 1)
    if x ** 2 + y ** 2 <= 1:
        insideX.append(x)
        insideY.append(y)
    else:
        outsideX.append(x)
        outsideY.append(y)

print(4 * len(insideX) / 1000)
plt.scatter(insideX, insideY, marker="o", label="Innenfor")
plt.scatter(outsideX, outsideY, marker="x", label="Utenfor")
plt.axis("equal")
plt.legend()
plt.show()
```

Svaret ligger nær pi, omtrent 3,14. Arealet av sirkelen er pi, og arealet av kvadratet er 4.
