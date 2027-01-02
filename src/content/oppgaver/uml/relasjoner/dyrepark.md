---
tittel: Tegn en dyrepark
niva: utfordring
rekkefolge: 3
---

«En dyrepark har et navn og en eller flere innhegninger. Innhegningene finnes bare i denne parken. I en innhegning bor det null til mange dyr, og et dyr kan flyttes til en annen innhegning. Alle dyr har navn og kan lage lyd. En ugle og en ulv er dyr, og begge lager sin egen lyd.»

a) Finn klassene.

b) Finn relasjonene, og bestem antallet i hver ende.

c) Tegn diagrammet.

## Hint

«Finnes bare i denne parken» og «kan flyttes» forteller hvilke to relasjoner det er.

## Løsning

Klassene er `Zoo`, `Enclosure`, `Animal`, `Owl` og `Wolf`. Mellom parken og innhegningen er det komposisjon. Mellom innhegningen og dyret er det aggregering, fordi dyret kan flyttes. Ugla og ulven arver fra dyret.

<div class="diagram"><svg viewBox="0 0 340 498" width="340" height="498" role="img" aria-labelledby="uml-park-tittel uml-park-tekst" font-size="15"><title id="uml-park-tittel">Klassediagram for en dyrepark</title><desc id="uml-park-tekst">Zoo har komposisjon til Enclosure, 1 til 1 eller flere. Enclosure har aggregering til Animal, 0 eller 1 til 0 eller flere. Owl og Wolf arver fra Animal.</desc><path class="form" d="M35 1h270v93h-270zM35 29h270M35 80h270"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Zoo</text><text class="kode" x="43" y="49">+ name: str</text><text class="kode" x="43" y="70">+ enclosures: Enclosure [1..*]</text><path class="form" d="M35 154h270v72h-270zM35 182h270M35 212h270"/><text class="kode" x="170.0" y="174" text-anchor="middle" font-weight="700">Enclosure</text><text class="kode" x="43" y="202">+ animals: Animal [0..*]</text><path class="spiss" d="M170 94l8 12l-8 12l-8 -12z"/><path class="pil" d="M170 118V154M170 250V286"/><path class="pil" d="M170 226l8 12l-8 12l-8 -12z"/><text x="186" y="112">1</text><text x="186" y="148">1..*</text><text x="186" y="244">0..1</text><text x="186" y="280">0..*</text><path class="form" d="M80 286h180v88h-180zM80 314h180M80 344h180"/><text class="kode" x="170.0" y="306" text-anchor="middle" font-weight="700">Animal</text><text class="kode" x="88" y="334">+ name: str</text><text class="kode" x="88" y="364">+ speak(): str</text><path class="pil" d="M170.0 374l9 15h-18z"/><path class="pil" d="M170.0 389V404M81.0 424V404H259.0V424"/><path class="form" d="M1 424h160v72h-160zM1 452h160M1 466h160"/><text class="kode" x="81.0" y="444" text-anchor="middle" font-weight="700">Owl</text><text class="kode" x="9" y="486">+ speak(): str</text><path class="form" d="M179 424h160v72h-160zM179 452h160M179 466h160"/><text class="kode" x="259.0" y="444" text-anchor="middle" font-weight="700">Wolf</text><text class="kode" x="187" y="486">+ speak(): str</text></svg></div>
