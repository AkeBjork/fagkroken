---
tittel: Skjermtid gjennom uka
niva: grunnleggende
rekkefolge: 1
---

a) Finn på skjermtiden for de sju dagene i en uke, i timer. Lag to lister.

b) Lag et linjediagram med punkter.

c) Legg til tittel og tekst på begge aksene.

## Hint

Dagene kan være tekst. Listene må være like lange.

## Løsning

```python
# Skjermtid for hver dag i uka
import matplotlib.pyplot as plt

days = ["ma", "ti", "on", "to", "fr", "lø", "sø"]
hours = [3, 2.5, 4, 3, 5, 6, 4.5]

plt.plot(days, hours, marker="o")
plt.title("Skjermtid i uke 12")
plt.xlabel("Dag")
plt.ylabel("Timer")
plt.show()
```
