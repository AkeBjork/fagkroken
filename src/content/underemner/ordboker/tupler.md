---
quiz:
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              position = (4, 7)
              x, y = position
              print(y - x)
      svar: ['3']
      hint: Den første verdien går til `x` og den andre til `y`.
      forklaring: '`x` blir 4 og `y` blir 7.'
    - type: flervalg
      tekst: Hva er den viktigste forskjellen på en liste og en tuppel?
      valg: [En tuppel kan ikke endres etter at den er laget, En tuppel kan bare ha to verdier, En tuppel kan bare ha tall, En tuppel har ingen rekkefølge]
      riktig: 1
      hint: Hva skjer hvis du prøver `position[0] = 5`?
      forklaring: Du får en feilmelding. En tuppel er låst, mens en liste kan endres.
    - type: flervalg
      tekst: Hvordan lager du en tuppel med bare én verdi?
      valg: ['`(5,)`', '`(5)`', '`[5]`', '`{5}`']
      riktig: 1
      hint: Parentesene alene er ikke nok.
      forklaring: '`(5)` er bare tallet 5. Det er kommaet som lager en tuppel.'
---

En tuppel er en rekke verdier som ikke kan endres. Den passer til verdier som hører sammen, for eksempel en posisjon eller en farge.

## Lage og lese

```python
# En posisjon med x og y
position = (4, 7)
print(position[0])
print(len(position))
```

```text
4
2
```

Tupler bruker vanlige parenteser. Du leser dem på samme måte som lister, med plassnummer fra 0.

## En tuppel kan ikke endres

```python
# Å endre en tuppel gir TypeError
position = (4, 7)
try:
    position[0] = 5
except TypeError:
    print("En tuppel kan ikke endres")
```

```text
En tuppel kan ikke endres
```

Det er en fordel når verdiene skal være faste. Da kan ingen andre deler av programmet endre dem ved et uhell. Trenger du en ny posisjon, lager du en ny tuppel.

## Pakke ut

Du kan gi hver verdi et eget navn på én linje:

```python
# Pakker ut fargen i tre variabler
orange = (255, 140, 0)
red, green, blue = orange
print(green)
```

```text
140
```

Det må være like mange navn som verdier.

## Flere svar fra en funksjon

Når en funksjon returnerer to verdier med komma mellom, returnerer den en tuppel.

```python
# Finner den laveste og den høyeste temperaturen
def getRange(temperatures):
    return min(temperatures), max(temperatures)

lowest, highest = getRange([12, 7, 19])
print(lowest, highest)
```

```text
7 19
```

## Bytte to verdier

```python
# Bytter plass uten en ekstra variabel
first = "te"
second = "kaffe"
first, second = second, first
print(first)
```

```text
kaffe
```

## Tuppel som nøkkel

En tuppel kan være nøkkel i en ordbok. Det kan ikke en liste.

```python
# Hva som ligger i hver rute på et kart
treasureMap = {(0, 2): "skatt", (3, 1): "felle"}
print(treasureMap.get((3, 1), "tomt"))
print(treasureMap.get((1, 1), "tomt"))
```

```text
felle
tomt
```

## Liste, tuppel eller ordbok?

| Type | Skrives | Kan endres? | Bruk den til |
|---|---|---|---|
| liste | `[1, 2]` | ja | mange ting av samme slag |
| tuppel | `(1, 2)` | nei | faste verdier som hører sammen |
| ordbok | `{"a": 1}` | ja | slå opp på et navn |
