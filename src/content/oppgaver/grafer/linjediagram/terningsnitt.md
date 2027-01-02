---
tittel: Gjennomsnittet som roer seg
niva: utfordring
rekkefolge: 3
---

Når du kaster en terning mange ganger, nærmer gjennomsnittet seg 3,5.

a) Kast en terning 500 ganger. Regn ut gjennomsnittet etter hvert kast, og lagre det i en liste.

b) Tegn utviklingen som en linje.

c) Legg til en stiplet, vannrett linje på 3,5.

d) Hva ser du hvis du kjører programmet flere ganger?

## Hint

Hold orden på summen av kastene. Snittet er summen delt på antall kast så langt.

`plt.axhline(3.5, linestyle="--")` tegner en vannrett linje.

## Løsning

```python
# Viser hvordan gjennomsnittet endrer seg
import random as rd
import matplotlib.pyplot as plt

total = 0
averages = []
for i in range(1, 501):
    total += rd.randint(1, 6)
    averages.append(total / i)

plt.plot(averages, label="Gjennomsnitt")
plt.axhline(3.5, color="black", linestyle="--", label="Forventet")
plt.title("Gjennomsnitt av terningkast")
plt.xlabel("Antall kast")
plt.ylabel("Gjennomsnitt")
plt.legend()
plt.show()
```

Starten er ulik hver gang og svinger mye. Etter mange kast ligger linjen alltid nær 3,5. Det kalles de store talls lov.
