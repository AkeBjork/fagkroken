---
tittel: Et villedende diagram
niva: utfordring
rekkefolge: 3
---

En nettside har overskriften «Ny studie: Kaffe gjør deg bedre i sjakk». Den viser et punktdiagram der de som drikker mest kaffe, har høyest poengsum i sjakk.

a) Lag egne tall for ti personer som gir et slikt diagram, og tegn det.

b) Foreslå to andre forklaringer på sammenhengen.

c) Hvordan kunne man undersøkt om kaffe virkelig er årsaken?

## Hint

Hvem drikker mye kaffe, og hvor lenge har de spilt sjakk?

## Løsning

```python
# Oppdiktede tall som viser en sammenheng
import matplotlib.pyplot as plt

cups = [0, 0, 1, 1, 2, 2, 3, 4, 4, 5]
scores = [820, 950, 1000, 1180, 1150, 1310, 1400, 1380, 1560, 1600]

plt.scatter(cups, scores)
plt.title("Kaffe og poeng i sjakk")
plt.xlabel("Kopper per dag")
plt.ylabel("Poeng")
plt.show()
```

b) Voksne drikker mer kaffe enn barn, og de kan ha spilt lenger. De som spiller mye, sitter kanskje ofte på kafé. Da er det alderen eller øvingen som forklarer resultatet.

c) Del personer i to tilfeldige grupper, gi den ene kaffe og den andre koffeinfri, og la begge spille. Da er gruppene ellers like.
