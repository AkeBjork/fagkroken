---
quiz:
    - type: flervalg
      tekst: Hva er de tre radene i en klasse, ovenfra og ned?
      valg: ['Navn, attributter, metoder', 'Attributter, navn, metoder', 'Navn, metoder, attributter', 'Metoder, attributter, objekter']
      riktig: 1
      hint: Hva klassen heter, kommer først.
      forklaring: 'Øverst står navnet, så attributtene, og nederst metodene.'
    - type: flervalg
      tekst: 'Metoden `charge()` tar imot et tall og returnerer ingenting. Hvordan skrives den i UML?'
      valg: ['`+ charge(percent: int): void`', '`+ charge(self, percent)`', '`def charge(percent)`', '`+ charge: int`']
      riktig: 1
      hint: '`self` hører til Python, ikke til UML.'
      forklaring: '`void` betyr at metoden ikke returnerer noe. Typen på parameteren står etter kolon.'
    - type: flervalg
      tekst: Hva betyr minustegnet foran et attributt?
      valg: [At det er privat, At verdien er negativ, At det skal slettes, At det er arvet]
      riktig: 1
      hint: '`+` betyr at alle kan bruke det.'
      forklaring: Et privat attributt skal bare brukes inne i klassen.
    - type: flervalg
      tekst: 'Attributtet `winner` har ingen verdi før spillet er ferdig. Hvordan vises det?'
      valg: ['`+ winner: Player [0..1]`', '`+ winner: None`', '`+ winner: Player [0..*]`', '`- winner`']
      riktig: 1
      hint: Det er enten ingen eller én.
      forklaring: '`[0..1]` betyr null eller én. `None` er Python og hører ikke til i UML.'
---

Et klassediagram viser klassene i et program: hva de heter, hva de vet, og hva de kan gjøre. Det følger reglene i UML, som er et felles språk for slike tegninger.

## Tre rader

<div class="diagram"><svg viewBox="0 0 340 132" width="340" height="132" role="img" aria-labelledby="uml-tank-tittel uml-tank-tekst" font-size="15"><title id="uml-tank-tittel">Klassediagram for Tank</title><desc id="uml-tank-tekst">Attributtene er capacity av typen float og amount, som er privat. Metodene er increase, som returnerer void, og isFull, som returnerer bool.</desc><path class="form" d="M40 1h260v130h-260zM40 29h260M40 80h260"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Tank</text><text class="kode" x="48" y="49">+ capacity: float</text><text class="kode" x="48" y="70">- amount: float</text><text class="kode" x="48" y="100">+ increase(amount: float): void</text><text class="kode" x="48" y="121">+ isFull(): bool</text></svg></div>

| Rad | Inneholder |
|---|---|
| øverst | navnet på klassen, midtstilt og i fet skrift |
| midten | attributtene |
| nederst | metodene |

Alle tre radene skal være med, også når en av dem er tom.

Diagrammet hører til denne koden:

```python
# Samme klasse som i diagrammet
class Tank:
    def __init__(self, capacity: float) -> None:
        self.capacity = capacity
        self.__amount = 0.0

    def increase(self, amount: float) -> None:
        self.__amount += amount

    def isFull(self) -> bool:
        return self.__amount == self.capacity
```

## Attributter

Et attributt skrives med synlighet, navn og type: `+ capacity: float`.

| Tegn | Betyr | I Python |
|---|---|---|
| `+` | offentlig, alle kan bruke det | `capacity` |
| `-` | privat, bare for klassen | `__capacity` |
| `#` | beskyttet, for klassen og subklassene | `_capacity` |

## Metoder

En metode skrives med synlighet, navn, parametere med type og returtype: `+ isFull(): bool`.

- Skriv `void` når metoden ikke returnerer noe. `None` er Python.
- `self` tas ikke med.
- `__init__` tas ikke med. Andre spesielle metoder du har laget, for eksempel `__str__`, tas med.

Navnene skal være de samme som i koden.

## Lister og verdier som kan mangle

| Skrives | Betyr |
|---|---|
| `+ songs: Song [0..*]` | en liste med null til mange sanger |
| `+ winner: Player [0..1]` | ingen eller én spiller |
| `+ songs: list` | en liste, uten å si hva den inneholder |

Du kan også møte `Song[]` eller `[Song]` for en liste med sanger.

## Ulike skrivemåter

Klassediagrammer skrives litt forskjellig. Noen utelater `+`, og noen skriver `String` i stedet for `str`. Når du lager ditt eget, velger du én skrivemåte og holder deg til den. Skriv gjerne en setning om hvilke regler du følger, for eksempel: «UML, uten `__init__`.»

## Tegn det selv

draw.io er et gratis tegneprogram med ferdige klassebokser for UML. Bruk lys modus når du tegner, og lever diagrammet som et bilde med hvit bakgrunn.

Lag gjerne diagrammet før du skriver koden. Det er raskere å flytte en boks enn å skrive om et program.

## Sjekkliste

1. Har alle klassene tre rader?
2. Har alle attributter og parametere en type?
3. Har alle metoder en returtype, eventuelt `void`?
4. Er navnene like i diagrammet og koden?
5. Er `self` og `__init__` utelatt?
