---
tittel: Snu en ordbok
niva: utfordring
rekkefolge: 3
---

En ordbok forteller hvilken sal hver film går i: `{"Isfjell": 1, "Tåke": 2, "Storm": 1, "Kometen": 3}`.

a) Lag en ny ordbok der salen er nøkkel og verdien er en liste med filmene i salen.

b) Skriv ut programmet for hver sal.

c) Hvorfor må verdien være en liste?

## Hint

Første gang en sal dukker opp, må du lage en tom liste for den.

## Løsning

```python
# Samler filmene som går i samme sal
halls = {"Isfjell": 1, "Tåke": 2, "Storm": 1, "Kometen": 3}
program = {}
for movie, hall in halls.items():
    if hall not in program:
        program[hall] = []
    program[hall].append(movie)
for hall, movies in program.items():
    print(f"Sal {hall}: {', '.join(movies)}")
```

```text
Sal 1: Isfjell, Storm
Sal 2: Tåke
Sal 3: Kometen
```

Flere filmer kan gå i samme sal, men en nøkkel kan bare finnes én gang. Uten en liste ville «Storm» overskrevet «Isfjell».
