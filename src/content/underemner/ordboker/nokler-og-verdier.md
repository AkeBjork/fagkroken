---
quiz:
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              stock = {"melk": 4, "brød": 2}
              stock["melk"] -= 1
              stock["ost"] = 5
              print(stock["melk"], len(stock))
      svar: [3 3]
      hint: '`len` teller hvor mange nøkler det er.'
      forklaring: Melk går fra 4 til 3, og ost er en ny nøkkel. Da er det tre nøkler.
    - type: flervalg
      tekst: 'Hva skjer når du skriver `stock["eple"]`, og nøkkelen ikke finnes?'
      valg: [Programmet stopper med `KeyError`, 'Du får `None`', Du får 0, Nøkkelen blir laget]
      riktig: 1
      hint: Hakeparenteser krever at nøkkelen finnes.
      forklaring: 'Bruk `stock.get("eple", 0)` hvis nøkkelen kan mangle.'
    - type: flervalg
      tekst: 'Hva går `for x in stock:` gjennom?'
      valg: [Nøklene, Verdiene, Parene, Plassnumrene]
      riktig: 1
      hint: For å få begge deler trengs `items()`.
      forklaring: En løkke over en ordbok gir nøklene. `values()` gir verdiene, og `items()` gir begge.
    - type: flervalg
      tekst: Hva kan ikke være en nøkkel?
      valg: [En liste, En tekst, Et tall, En tuppel]
      riktig: 1
      hint: En nøkkel må ikke kunne endres.
      forklaring: Lister kan endres, og kan derfor ikke brukes som nøkler.
---

En ordbok (`dict`) kobler nøkler til verdier. Du slår opp på nøkkelen og får verdien, slik du slår opp et ord i en vanlig ordbok.

## Lage og slå opp

```python
# Varelager: navn på varen er nøkkel, antallet er verdi
stock = {"melk": 4, "brød": 2}
print(stock["melk"])
```

```text
4
```

- Ordboken står i krøllparenteser.
- Mellom nøkkelen og verdien står det kolon.
- Hver nøkkel kan bare finnes én gang.

En liste bruker plassnummer. En ordbok bruker navn. Det gjør koden lettere å lese.

## Endre, legge til og slette

```python
# Endrer antallet, legger til en vare og sletter en vare
stock = {"melk": 4, "brød": 2}
stock["melk"] -= 1
stock["ost"] = 5
del stock["brød"]
print(stock)
```

```text
{'melk': 3, 'ost': 5}
```

Finnes nøkkelen, endres verdien. Finnes den ikke, blir den laget.

## Når nøkkelen kan mangle

Hakeparenteser gir `KeyError` når nøkkelen ikke finnes. Det er to måter å unngå det på:

```python
# Sjekker med in, og henter med en reserveverdi
stock = {"melk": 4}
if "ost" in stock:
    print(stock["ost"])
else:
    print("Ingen ost")
print(stock.get("ost", 0))
```

```text
Ingen ost
0
```

`get` har to argumenter: nøkkelen og verdien du vil ha hvis den mangler.

## Gå gjennom alle

```python
# items() gir nøkkel og verdi i hver runde
stock = {"melk": 4, "brød": 2}
for item, count in stock.items():
    print(f"{item}: {count} stk.")
```

```text
melk: 4 stk.
brød: 2 stk.
```

| Løkke | Gir |
|---|---|
| `for item in stock` | nøklene |
| `for count in stock.values()` | verdiene |
| `for item, count in stock.items()` | begge |

## Telle med en ordbok

Dette mønsteret er nyttig når du skal telle hvor mange det er av hver:

```python
# Teller hvor mange ganger hver bokstav er med
word = "banan"
counts = {}
for letter in word:
    counts[letter] = counts.get(letter, 0) + 1
print(counts)
```

```text
{'b': 1, 'a': 2, 'n': 2}
```

Første gang en bokstav dukker opp, gir `get` verdien 0, og så legges det til 1.

## Finne den største verdien

```python
# Finner varen det er flest av
stock = {"melk": 4, "brød": 2, "egg": 12}
most = ""
highest = 0
for item, count in stock.items():
    if count > highest:
        highest = count
        most = item
print(most)
```

```text
egg
```
