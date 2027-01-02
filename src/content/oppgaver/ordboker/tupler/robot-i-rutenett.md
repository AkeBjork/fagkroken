---
tittel: Robot i et rutenett
niva: utfordring
rekkefolge: 3
---

En robot starter i `(0, 0)` og følger instruksene `"NNØSØN"`. N er opp (y øker), S er ned, Ø er til høyre (x øker) og V er til venstre.

a) Lag en ordbok der bokstaven er nøkkel, og verdien er en tuppel med endringen i x og y.

b) Flytt roboten gjennom alle instruksene, og skriv ut hvor den ender.

c) Hvor mange ulike ruter har den vært i? Ta med starten.

d) Hvorfor passer tupler godt her?

## Hint

Legg posisjonen i en liste hvis den ikke er der fra før.

## Løsning

```python
# Flytter en robot etter instrukser
directions = {"N": (0, 1), "S": (0, -1), "Ø": (1, 0), "V": (-1, 0)}
position = (0, 0)
visited = [position]
for letter in "NNØSØN":
    x, y = position
    dx, dy = directions[letter]
    position = (x + dx, y + dy)
    if position not in visited:
        visited.append(position)
print(position)
print(len(visited))
```

```text
(2, 2)
7
```

x og y hører alltid sammen, og ingen av dem skal endres alene. Hver posisjon blir et nytt, fast par som er lett å sammenligne. Med ordboken slipper du mange `if`-setninger.
