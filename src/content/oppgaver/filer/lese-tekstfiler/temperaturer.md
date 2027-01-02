---
tittel: Temperaturer med feil i filen
niva: middels
rekkefolge: 2
---

Filen `temperaturer.txt` har målinger fra en værstasjon. Noen er feil:

```text
12.5
14
feil
-3.5

9
```

a) Les filen, og legg de gyldige målingene i en liste.

b) Hopp over linjer som ikke er tall, og tell hvor mange det er.

c) Skriv ut antall målinger, den laveste og den høyeste.

## Hint

`float("feil")` gir `ValueError`. Fang feilen for hver linje.

## Løsning

```python
# Leser målinger og hopper over ugyldige linjer
from pathlib import Path

FILE = Path(__file__).resolve().parent / "temperaturer.txt"

temperatures = []
errorCount = 0
with open(FILE, encoding="utf-8") as file:
    for line in file:
        try:
            temperatures.append(float(line))
        except ValueError:
            errorCount += 1
print(f"{len(temperatures)} gyldige, {errorCount} ugyldige")
print(min(temperatures), max(temperatures))
```

```text
4 gyldige, 2 ugyldige
-3.5 14.0
```

Den tomme linjen er også ugyldig.
