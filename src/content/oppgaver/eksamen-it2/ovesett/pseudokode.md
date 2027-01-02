---
tittel: 'Oppgave 1: Følg pseudokoden'
niva: grunnleggende
rekkefolge: 1
---

```text
SET tall TO 20
SET teller TO 0
WHILE tall > 1
    IF tall er et partall THEN
        SET tall TO tall / 2
    ELSE
        SET tall TO tall + 1
    ENDIF
    SET teller TO teller + 1
ENDWHILE
PRINT teller
```

a) Lag en tabell som viser `tall` og `teller` etter hver runde.

b) Hva skrives ut?

c) Skriv programmet i Python, og sjekk svaret.

d) Hva skjer hvis `tall + 1` byttes med `tall - 1`? Blir programmet alltid ferdig?

## Hint

Start med 20. Er det et partall? Da blir det 10 etter første runde.

## Løsning

a)

| teller | tall |
|---|---|
| 1 | 10 |
| 2 | 5 |
| 3 | 6 |
| 4 | 3 |
| 5 | 4 |
| 6 | 2 |
| 7 | 1 |

b) 7

```python
# Teller rundene til tallet er 1
number = 20
counter = 0
while number > 1:
    if number % 2 == 0:
        number //= 2
    else:
        number += 1
    counter += 1
print(counter)
```

```text
7
```

d) Ja. Tallet blir da mindre i hver runde, så løkka tar alltid slutt. Fra 20 går det 10, 5, 4, 2, 1, altså 5 runder.
