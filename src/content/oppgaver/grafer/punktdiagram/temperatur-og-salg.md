---
tittel: Temperatur og salg
niva: grunnleggende
rekkefolge: 1
---

En kiosk har notert temperaturen og antall solgte is på åtte dager:

| Grader | Solgte is |
|---|---|
| 14 | 12 |
| 16 | 15 |
| 18 | 25 |
| 19 | 22 |
| 22 | 38 |
| 24 | 41 |
| 26 | 55 |
| 29 | 62 |

a) Lag et punktdiagram med tittel og tekst på aksene.

b) Beskriv sammenhengen med én setning.

## Hint

Temperaturen passer på x-aksen, fordi det er den som kan påvirke salget.

## Løsning

```python
# Sammenhengen mellom temperatur og issalg
import matplotlib.pyplot as plt

temperatures = [14, 16, 18, 19, 22, 24, 26, 29]
sales = [12, 15, 25, 22, 38, 41, 55, 62]

plt.scatter(temperatures, sales)
plt.title("Issalg og temperatur")
plt.xlabel("Grader")
plt.ylabel("Antall solgte is")
plt.show()
```

Jo varmere det er, jo flere is blir solgt.
