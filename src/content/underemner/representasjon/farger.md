---
quiz:
    - type: flervalg
      tekst: 'Hvilken farge er `#00FF00`?'
      valg: [Grønn, Rød, Blå, Gul]
      riktig: 1
      hint: Rekkefølgen er rød, grønn, blå.
      forklaring: De to midterste sifrene er grønn, og FF er full styrke.
    - type: flervalg
      tekst: 'Hvilken farge får du med full rød og full grønn, `#FFFF00`?'
      valg: [Gul, Brun, Lilla, Svart]
      riktig: 1
      hint: Lys blandes på en annen måte enn maling.
      forklaring: Rødt og grønt lys blir til gult.
    - type: flervalg
      tekst: 'Hva kjennetegner gråtoner som `#808080`?'
      valg: ['Det er like mye av rød, grønn og blå', 'Det er bare blått', 'Alle sifrene er null', 'Det er mest rødt']
      riktig: 1
      hint: Sammenlign de tre parene.
      forklaring: Like mye av alle tre gir grått. Lave verdier gir mørk grå, høye gir lys grå.
    - type: flervalg
      tekst: Hvor mange byte trengs for én vanlig RGB-farge?
      valg: ['3', '1', '6', '24']
      riktig: 1
      hint: Hver av de tre fargene går fra 0 til 255.
      forklaring: Én byte til hver av rød, grønn og blå, altså 24 biter til sammen.
---

Skjermen lager farger ved å blande rødt, grønt og blått lys. Hver piksel har tre tall som sier hvor mye det skal være av hver.

## RGB

Hvert av tallene går fra 0 (ingenting) til 255 (full styrke). Det er én byte per farge, og tre byte til sammen.

<div class="diagram"><svg viewBox="0 0 340 230" width="340" height="230" role="img" aria-labelledby="farge-tittel farge-tekst"><title id="farge-tittel">Seks RGB-farger</title><desc id="farge-tekst">255, 0, 0 er rød. 0, 255, 0 er grønn. 0, 0, 255 er blå. 255, 255, 0 er gul. 0, 0, 0 er svart. 255, 255, 255 er hvit.</desc><g stroke="currentColor"><rect x="1" y="1" width="100" height="56" fill="#f00"/><rect x="119" y="1" width="100" height="56" fill="#0f0"/><rect x="237" y="1" width="100" height="56" fill="#00f"/><rect x="1" y="120" width="100" height="56" fill="#ff0"/><rect x="119" y="120" width="100" height="56" fill="#000"/><rect x="237" y="120" width="100" height="56" fill="#fff"/></g><g text-anchor="middle"><text x="51" y="78">rød</text><text x="51" y="98">255, 0, 0</text><text x="169" y="78">grønn</text><text x="169" y="98">0, 255, 0</text><text x="287" y="78">blå</text><text x="287" y="98">0, 0, 255</text><text x="51" y="197">gul</text><text x="51" y="217">255, 255, 0</text><text x="169" y="197">svart</text><text x="169" y="217">0, 0, 0</text><text x="287" y="197">hvit</text><text x="287" y="217">255, 255, 255</text></g></svg></div>

Lys blandes ikke som maling. Jo mer lys, jo lysere farge, og full styrke på alle tre gir hvitt.

Det finnes 256 · 256 · 256 = 16 777 216 ulike farger.

## Fargekoder i hex

I CSS skrives farger ofte som `#RRGGBB`, med to heksadesimale sifre for hver av rød, grønn og blå.

`#FF8000` leses slik:

| Del | Hex | Titall |
|---|---|---|
| rød | FF | 255 |
| grønn | 80 | 128 |
| blå | 00 | 0 |

Det er mye rødt, litt grønt og ikke noe blått, altså oransje.

Er du usikker på hex, kan du lese [Heksadesimale tall](../../representasjon/heksadesimalt/).

## Gjett fargen

1. Hvilket par er størst? Det er hovedfargen.
2. Er alle parene like? Da er det en gråtone.
3. Er tallene høye, er fargen lys. Er de lave, er den mørk.

## Samme farge, flere skrivemåter

| Skrivemåte | Rød |
|---|---|
| navn | `red` |
| hex | `#FF0000` |
| rgb | `rgb(255, 0, 0)` |
| hsl (fargetone, metning, lyshet) | `hsl(0, 100%, 50%)` |

Med hsl er det lett å lage en lysere eller mørkere utgave: endre bare det siste tallet.

## Gjennomsiktighet

En fjerde byte kan fortelle hvor gjennomsiktig fargen er. Den kalles alfa. `#FF000080` er halvt gjennomsiktig rød, fordi 80 i hex er 128, omtrent halvparten av 255.

## Farger skal kunne leses

Tekst må skille seg tydelig fra bakgrunnen. Kravet til vanlig tekst er et kontrastforhold på minst 4,5 : 1. Farge skal heller aldri være den eneste måten å vise informasjon på, for noen ser ikke forskjell på for eksempel rødt og grønt.
