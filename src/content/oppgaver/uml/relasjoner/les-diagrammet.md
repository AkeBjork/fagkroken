---
tittel: Les diagrammet
niva: middels
rekkefolge: 2
---

<div class="diagram"><svg viewBox="0 0 340 253" width="340" height="253" role="img" aria-labelledby="uml-kino-tittel uml-kino-tekst" font-size="15"><title id="uml-kino-tittel">Kino og saler</title><desc id="uml-kino-tekst">Cinema har en fylt diamant og er knyttet til Hall. Ved Cinema står det 1, og ved Hall står det 1 til mange.</desc><path class="form" d="M40 1h260v109h-260zM40 29h260M40 80h260"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Cinema</text><text class="kode" x="48" y="49">+ name: str</text><text class="kode" x="48" y="70">+ halls: Hall [1..*]</text><text class="kode" x="48" y="100">+ addHall(seats: int): void</text><path class="form" d="M90 180h160v72h-160zM90 208h160M90 238h160"/><text class="kode" x="170.0" y="200" text-anchor="middle" font-weight="700">Hall</text><text class="kode" x="98" y="228">+ seats: int</text><path class="spiss" d="M170 110l8 12l-8 12l-8 -12z"/><path class="pil" d="M170 134V180"/><text x="186" y="128">1</text><text x="186" y="172">1..*</text></svg></div>

a) Hva heter relasjonen, og hva betyr symbolet?

b) Forklar tallene i hver ende med en hel setning.

c) Hva skjer med salene når en kino slettes?

d) Skriv klassene i Python.

## Hint

Hvem lager salene når relasjonen er komposisjon?

## Løsning

a) Komposisjon. Den fylte diamanten står ved helheten, som er kinoen.

b) En kino har én eller flere saler, og en sal hører til nøyaktig én kino.

c) De forsvinner sammen med kinoen.

```python
# Kinoen lager salene sine selv
class Hall:
    def __init__(self, seats: int) -> None:
        self.seats = seats


class Cinema:
    def __init__(self, name: str, seats: int) -> None:
        self.name = name
        self.halls = [Hall(seats)]

    def addHall(self, seats: int) -> None:
        self.halls.append(Hall(seats))


cinema = Cinema("Stjernen", 80)
cinema.addHall(40)
print(len(cinema.halls))
```

```text
2
```

Konstruktøren lager den første salen, fordi en kino må ha minst én.
