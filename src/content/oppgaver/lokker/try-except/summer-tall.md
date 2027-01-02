---
tittel: Sum og snitt av det brukeren skriver
niva: utfordring
rekkefolge: 3
inndata: ['4', åtte, '2,5', ferdig]
---

Lag et program som leser inn tall til brukeren skriver `ferdig`, og som så skriver ut summen og gjennomsnittet.

a) Les inn desimaltall, og godta både komma og punktum.

b) Skriver brukeren noe som verken er et tall eller `ferdig`, skal programmet si fra og fortsette.

c) Programmet skal ikke stoppe med en feil hvis brukeren skriver `ferdig` med en gang.

Slik kan det se ut når brukeren skriver `4`, `åtte`, `2,5` og `ferdig`:

```text
Tall: 4
Tall: åtte
Skriv et tall, eller «ferdig» for å avslutte.
Tall: 2,5
Tall: ferdig
Sum: 6.5
Snitt: 3.25
```

## Hint

Les inn teksten før `try`. Da kan du sjekke om den er `ferdig` før du prøver å gjøre den om til et tall.

Hva blir antallet i oppgave c? Hva skjer når du deler på det?

## Løsning

```python
# Sum og snitt av tallene brukeren skriver
total = 0
count = 0
isDone = False
while not isDone:
    text = input("Tall: ")
    if text.lower() == "ferdig":
        isDone = True
    else:
        try:
            total += float(text.replace(",", "."))
            count += 1
        except ValueError:
            print("Skriv et tall, eller «ferdig» for å avslutte.")
if count > 0:
    print(f"Sum: {total}")
    print(f"Snitt: {total / count}")
else:
    print("Du skrev ingen tall.")
```

```text
Tall: 4
Tall: åtte
Skriv et tall, eller «ferdig» for å avslutte.
Tall: 2,5
Tall: ferdig
Sum: 6.5
Snitt: 3.25
```

Feiler `float`, hoppes `count += 1` over. Derfor teller programmet bare svarene som er tall.
