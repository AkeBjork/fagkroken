---
tittel: Prøv snarveiene
niva: grunnleggende
rekkefolge: 1
---

Lag en fil med disse linjene, i feil rekkefølge og med et dårlig navn:

```text
print(ting)
ting = ting * 2
ting = 21
```

a) Flytt linjene til riktig rekkefølge bare med tastaturet.

b) Endre navnet `ting` til `number` på alle linjene samtidig.

c) Gi «Run Python File in Terminal» en egen tast, og kjør programmet.

## Hint

Flytt linjer med `Alt` + pil. Sett markøren på navnet og trykk `F2`.

## Løsning

Det ferdige programmet:

```python
# Dobler et tall
number = 21
number *= 2
print(number)
```

```text
42
```

Linjen `number = number * 2` er her skrevet kortere med `*=`.
