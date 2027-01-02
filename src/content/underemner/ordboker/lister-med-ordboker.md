---
quiz:
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              books = [
                  {"title": "Fjorden", "pages": 210},
                  {"title": "Stormen", "pages": 340},
              ]
              print(books[1]["pages"])
      svar: ['340']
      hint: Plass 1 er den andre boken.
      forklaring: '`books[1]` er ordboken for «Stormen», og `["pages"]` slår opp i den.'
    - type: flervalg
      tekst: 'Hva er `book` i løkka `for book in books:` når `books` er en liste med ordbøker?'
      valg: [Én ordbok, Et plassnummer, En nøkkel, Hele listen]
      riktig: 1
      hint: Løkka gir ett element om gangen.
      forklaring: Hvert element i listen er en ordbok, så `book["title"]` virker.
    - type: flervalg
      tekst: Når er klasser bedre enn ordbøker?
      valg: [Når tingene også skal kunne gjøre noe, Når listen er kort, Når verdiene er tekst, Aldri]
      riktig: 1
      hint: Hva har et objekt som en ordbok ikke har?
      forklaring: En klasse samler både opplysninger og metoder, og alle objektene får de samme attributtene.
---

Når du har flere opplysninger om mange ting, kan du legge ordbøker i en liste. Hver ordbok er som en rad i en tabell, og nøklene er overskriftene.

## Lage og lese

```python
# Hver bok er en ordbok i listen
books = [
    {"title": "Fjorden", "pages": 210},
    {"title": "Stormen", "pages": 340},
    {"title": "Nordlys", "pages": 150},
]
print(books[0]["title"])
print(len(books))
```

```text
Fjorden
3
```

Les fra venstre: listen, den første boken, tittelen på den.

## Gå gjennom

```python
# Skriver ut bøkene i kolonner
books = [
    {"title": "Fjorden", "pages": 210},
    {"title": "Nordlys", "pages": 150},
]
for book in books:
    print(f"{book['title']:<12}{book['pages']:>5}")
```

```text
Fjorden       210
Nordlys       150
```

`:<12` setter av 12 plasser og venstrejusterer. `:>5` høyrejusterer på 5 plasser. Bruk enkle hermetegn rundt nøkkelen inne i en f-streng med doble.

## Finne og velge ut

```python
# Lager en ny liste med de korte bøkene
books = [
    {"title": "Fjorden", "pages": 210},
    {"title": "Stormen", "pages": 340},
    {"title": "Nordlys", "pages": 150},
]
shortBooks = []
for book in books:
    if book["pages"] < 300:
        shortBooks.append(book["title"])
print(shortBooks)
```

```text
['Fjorden', 'Nordlys']
```

## Sortere

`sort` trenger å vite hva den skal sortere etter. Du gir den en funksjon som henter verdien.

```python
# Sorterer etter antall sider, flest først
def getPages(book):
    return book["pages"]

books = [
    {"title": "Fjorden", "pages": 210},
    {"title": "Stormen", "pages": 340},
    {"title": "Nordlys", "pages": 150},
]
books.sort(key=getPages, reverse=True)
for book in books:
    print(book["title"])
```

```text
Stormen
Fjorden
Nordlys
```

Skriv `getPages` uten parenteser. `sort` kaller funksjonen selv. En kortere skrivemåte er `key=lambda book: book["pages"]`.

## Ordbok med ordbøker

Skal du ofte finne én bestemt ting, kan hele samlingen være en ordbok. Da slipper du å lete gjennom en liste.

```python
# Slår opp boken på nummeret
books = {
    "A12": {"title": "Fjorden", "pages": 210},
    "B07": {"title": "Nordlys", "pages": 150},
}
print(books["B07"]["title"])
```

```text
Nordlys
```

## Ordbok eller klasse?

Ordbøker er raske å lage og passer til data du leser inn. Skal tingene også kunne gjøre noe, er en [klasse](../../klasser/klasser-og-objekter/) bedre. Da får du også en feilmelding hvis en opplysning mangler.
