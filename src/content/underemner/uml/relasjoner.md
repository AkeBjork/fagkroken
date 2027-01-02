---
quiz:
    - type: flervalg
      tekst: Hvilken relasjon vises med en fylt diamant?
      valg: [Komposisjon, Aggregering, Arv, Assosiasjon]
      riktig: 1
      hint: Delene finnes ikke uten helheten.
      forklaring: Fylt diamant er komposisjon. Hul diamant er aggregering.
    - type: flervalg
      tekst: En skole har elever. Skolen legges ned. Hvilken relasjon passer?
      valg: ['Aggregering, fordi elevene finnes fortsatt', 'Komposisjon, fordi elevene forsvinner', 'Arv, fordi en elev er en skole', 'Ingen relasjon']
      riktig: 1
      hint: Hva skjer med delene når helheten er borte?
      forklaring: Elevene kan begynne på en annen skole. De er deler, men finnes også uten helheten.
    - type: flervalg
      tekst: 'Hva betyr `1..*` ved den ene enden av en linje?'
      valg: [Én eller flere, Nøyaktig én, Null eller én, Høyst ti]
      riktig: 1
      hint: Stjernen betyr «mange».
      forklaring: Det må være minst én, og det kan være så mange det vil.
    - type: flervalg
      tekst: Hvor står trekanten når `Cat` arver fra `Animal`?
      valg: ['Ved `Animal`', 'Ved `Cat`', I begge ender, Midt på linjen]
      riktig: 1
      hint: Pilen går fra subklassen.
      forklaring: Den hule trekanten står ved superklassen.
---

Relasjoner viser hvordan klassene henger sammen. Hver relasjon har sin egen strek eller sitt eget symbol.

## De fire vanligste

<div class="diagram"><svg viewBox="0 0 340 150" width="340" height="150" role="img" aria-labelledby="uml-symboler-tittel uml-symboler-tekst" font-size="15"><title id="uml-symboler-tittel">Symbolene for relasjoner</title><desc id="uml-symboler-tekst">Arv har en hul trekant. Komposisjon har en fylt diamant. Aggregering har en hul diamant. Assosiasjon er en vanlig strek.</desc><text x="1" y="25">arv</text><path class="pil" d="M130 20H305"/><path class="pil" d="M320 20l-15 -9v18z"/><text x="1" y="61">komposisjon</text><path class="pil" d="M130 56H296"/><path class="spiss" d="M320 56l-12 -8l-12 8l12 8z"/><text x="1" y="97">aggregering</text><path class="pil" d="M130 92H296"/><path class="pil" d="M320 92l-12 -8l-12 8l12 8z"/><text x="1" y="133">assosiasjon</text><path class="pil" d="M130 128H320"/></svg></div>

| Relasjon | Spør | Eksempel |
|---|---|---|
| arv | er den ene en type av den andre? | katt og dyr |
| komposisjon | forsvinner delene sammen med helheten? | hus og rom |
| aggregering | finnes delene også uten helheten? | lag og spiller |
| assosiasjon | kjenner de bare til hverandre? | låner og bok |

Diamanten står alltid ved helheten. Trekanten står alltid ved superklassen.

## Arv

<div class="diagram"><svg viewBox="0 0 340 250" width="340" height="250" role="img" aria-labelledby="uml-arv-tittel uml-arv-tekst" font-size="15"><title id="uml-arv-tittel">Arv i et klassediagram</title><desc id="uml-arv-tekst">ElectricBike og CargoBike arver fra Bike. Den hule trekanten står ved Bike.</desc><path class="form" d="M75 1h190v109h-190zM75 29h190M75 80h190"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Bike</text><text class="kode" x="83" y="49">+ brand: str</text><text class="kode" x="83" y="70">+ gears: int</text><text class="kode" x="83" y="100">+ describe(): str</text><path class="pil" d="M170.0 110l9 15h-18z"/><path class="pil" d="M170.0 125V140M81.0 160V140H259.0V160"/><path class="form" d="M1 160h160v88h-160zM1 188h160M1 218h160"/><text class="kode" x="81.0" y="180" text-anchor="middle" font-weight="700">ElectricBike</text><text class="kode" x="9" y="208">+ battery: int</text><text class="kode" x="9" y="238">+ charge(): void</text><path class="form" d="M179 160h160v72h-160zM179 188h160M179 218h160"/><text class="kode" x="259.0" y="180" text-anchor="middle" font-weight="700">CargoBike</text><text class="kode" x="187" y="208">+ maxLoad: int</text></svg></div>

Subklassene viser bare det som er nytt eller endret. Alt annet har de fra superklassen. Linjene går oppover og knekker i rette vinkler.

## Komposisjon: lages inni

<div class="diagram"><svg viewBox="0 0 340 232" width="340" height="232" role="img" aria-labelledby="uml-komp-tittel uml-komp-tekst" font-size="15"><title id="uml-komp-tittel">Komposisjon</title><desc id="uml-komp-tekst">House har en fylt diamant og er knyttet til Room. Ved House står det 1, og ved Room står det 1 til mange.</desc><path class="form" d="M40 1h260v88h-260zM40 29h260M40 59h260"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">House</text><text class="kode" x="48" y="49">+ rooms: Room [1..*]</text><text class="kode" x="48" y="79">+ addRoom(name: str): void</text><path class="form" d="M90 159h160v72h-160zM90 187h160M90 217h160"/><text class="kode" x="170.0" y="179" text-anchor="middle" font-weight="700">Room</text><text class="kode" x="98" y="207">+ name: str</text><path class="spiss" d="M170 89l8 12l-8 12l-8 -12z"/><path class="pil" d="M170 113V159"/><text x="186" y="107">1</text><text x="186" y="151">1..*</text></svg></div>

Huset lager rommene selv. Ingen andre bruker dem, og de forsvinner sammen med huset.

```python
# Huset lager rommene sine selv
class Room:
    def __init__(self, name: str) -> None:
        self.name = name


class House:
    def __init__(self) -> None:
        self.rooms = [Room("gang")]

    def addRoom(self, name: str) -> None:
        self.rooms.append(Room(name))


house = House()
house.addRoom("stue")
print(len(house.rooms))
```

```text
2
```

## Aggregering: kommer utenfra

<div class="diagram"><svg viewBox="0 0 340 232" width="340" height="232" role="img" aria-labelledby="uml-agg-tittel uml-agg-tekst" font-size="15"><title id="uml-agg-tittel">Aggregering</title><desc id="uml-agg-tekst">Team har en hul diamant og er knyttet til Player. Ved Team står det 0 til 1, og ved Player står det 0 til mange.</desc><path class="form" d="M20 1h300v88h-300zM20 29h300M20 59h300"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Team</text><text class="kode" x="28" y="49">+ players: Player [0..*]</text><text class="kode" x="28" y="79">+ addPlayer(player: Player): void</text><path class="form" d="M90 159h160v72h-160zM90 187h160M90 217h160"/><text class="kode" x="170.0" y="179" text-anchor="middle" font-weight="700">Player</text><text class="kode" x="98" y="207">+ name: str</text><path class="pil" d="M170 89l8 12l-8 12l-8 -12z"/><path class="pil" d="M170 113V159"/><text x="186" y="107">0..1</text><text x="186" y="151">0..*</text></svg></div>

Spilleren finnes før laget, og blir med videre hvis laget legges ned.

```python
# Spilleren lages utenfor og legges til i laget
class Player:
    def __init__(self, name: str) -> None:
        self.name = name


class Team:
    def __init__(self) -> None:
        self.players = []

    def addPlayer(self, player: Player) -> None:
        self.players.append(player)


player = Player("Ugle")
team = Team()
team.addPlayer(player)
del team
print(player.name)
```

```text
Ugle
```

## Assosiasjon: kjenner til

En låner har lånt en bok. Ingen av dem er en del av den andre. Det vises med en vanlig strek.

I koden ser assosiasjon og aggregering ofte like ut. Forskjellen er meningen: Er det en del av en helhet?

## Antall i endene

Tallene ved endene kalles multiplisitet.

| Skrives | Betyr |
|---|---|
| `1` | nøyaktig én |
| `0..1` | ingen eller én |
| `0..*` | ingen, én eller mange |
| `1..*` | minst én |

Les diagrammet for huset slik: Et hus har ett eller flere rom, og et rom hører til nøyaktig ett hus.

## Avhengighet

En stiplet pil betyr at en klasse bare bruker en annen et øyeblikk, for eksempel som parameter i en metode, uten å lagre den. Den er sjeldnere, men du bør kjenne igjen symbolet.
