---
tittel: Finn feilene i diagrammet
niva: utfordring
rekkefolge: 3
---

En medelev har skrevet dette for en klasse som heter `Movie`:

```text
movie
------------------------------
+ title
+ minutes: int
+ winner: None
------------------------------
+ __init__(title, minutes)
+ isLong(self): bool
+ addRating(rating: int): None
```

a) Finn minst fem feil.

b) Skriv diagrammet riktig. Filmen kan ha vunnet én pris, og prisen er en tekst.

## Hint

Gå gjennom sjekklisten i forklaringen punkt for punkt.

## Løsning

Klassenavnet skal ha stor forbokstav. `title` mangler type. `None` er ikke en type i UML: prisen er en tekst som kan mangle. `__init__` skal ikke være med. `self` skal ikke være med. Returtypen skal være `void`, ikke `None`.

<div class="diagram"><svg viewBox="0 0 340 153" width="340" height="153" role="img" aria-labelledby="uml-film-tittel uml-film-tekst" font-size="15"><title id="uml-film-tittel">Riktig klassediagram for Movie</title><desc id="uml-film-tekst">Attributtene er title av typen str, minutes av typen int og winner, som er null eller én str. Metodene er isLong, som returnerer bool, og addRating med rating av typen int, som returnerer void.</desc><path class="form" d="M40 1h260v151h-260zM40 29h260M40 101h260"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Movie</text><text class="kode" x="48" y="49">+ title: str</text><text class="kode" x="48" y="70">+ minutes: int</text><text class="kode" x="48" y="91">+ winner: str [0..1]</text><text class="kode" x="48" y="121">+ isLong(): bool</text><text class="kode" x="48" y="142">+ addRating(rating: int): void</text></svg></div>
