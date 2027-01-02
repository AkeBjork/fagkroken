---
quiz:
    - type: flervalg
      tekst: Hva betyr komprimering uten tap?
      valg: [Den opprinnelige filen kan gjenskapes nøyaktig, Filen blir ikke mindre, Detaljer fjernes for godt, Filen kan bare åpnes én gang]
      riktig: 1
      hint: Hva er det som ikke går tapt?
      forklaring: Ingen informasjon forsvinner, så du får tilbake nøyaktig det samme.
    - type: flervalg
      tekst: Hvilken fil må komprimeres uten tap?
      valg: [Et program, Et feriebilde, En sang til mobilen, En video på nett]
      riktig: 1
      hint: Hvor vil det gå galt om én bit blir endret?
      forklaring: Endres noe i et program eller et dokument, kan det slutte å virke eller få en annen mening.
    - type: skriv
      tekst: 'Hva blir AAAABBBCC når det skrives som antall og bokstav?'
      svar: [4A3B2C, 4A 3B 2C]
      hint: Tell hvor mange det er av hver bokstav på rad.
      forklaring: Fire A-er, tre B-er og to C-er blir 4A3B2C.
    - type: flervalg
      tekst: Hvorfor bør du ikke lagre det samme bildet som JPEG mange ganger?
      valg: [Litt mer kvalitet forsvinner hver gang, Filen blir større hver gang, Fargene blir til svart-hvitt, JPEG kan bare lagres to ganger]
      riktig: 1
      hint: JPEG fjerner detaljer når filen lagres.
      forklaring: Hver gang bildet lagres på nytt, fjernes nye detaljer. Behold originalen.
---

Komprimering gjør en fil mindre, så den tar mindre plass og går raskere å sende. Det finnes to typer.

## Uten tap og med tap

| | Uten tap | Med tap |
|---|---|---|
| Etterpå | nøyaktig lik originalen | detaljer er borte for godt |
| Filen blir | mindre | mye mindre |
| Passer til | tekst, programmer, logoer, skjermbilder | foto, musikk og video |
| Formater | PNG, FLAC, ZIP | JPEG, MP3, MP4 |

På engelsk heter det lossless (uten tap) og lossy (med tap).

## Slik virker det uten tap

Like verdier etter hverandre kan skrives kortere. En rad med piksler kan se slik ut, der H er hvit og S er svart:

```text
HHHHHHSSSHHHHHHHH
```

I stedet for 17 tegn kan vi lagre hvor mange det er av hver:

```text
6H3S8H
```

Ingenting er borte, og raden kan gjenskapes nøyaktig. Metoden kalles run-length encoding. ZIP og PNG bruker mer avanserte metoder, men idéen er den samme: finn mønstre, og skriv dem kortere.

Har dataene ingen mønstre, blir filen ikke mindre. HSHSHS blir 1H1S1H1S1H1S, og det er lengre.

## Slik virker det med tap

Først fjernes det vi legger lite merke til. I et foto kan små fargeforskjeller gjøres like. I musikk kan lyder vi ikke hører, tas bort. Etterpå blir mønstrene lengre, og resten kan komprimeres godt.

Kvaliteten kan velges. Høy komprimering gir en liten fil, men bildet kan få firkantede felter og uklare kanter.

## Filstørrelse og bildestørrelse

Komprimering endrer hvor mange byte filen tar, ikke hvor mange piksler bildet har. Et bilde på 1920 × 1080 har like mange piksler som PNG og JPEG.

## Velg riktig

1. Må alt være nøyaktig likt etterpå? Velg uten tap.
2. Er det foto, lyd eller video som skal sendes eller vises på nett? Med tap er som regel best.
3. Skal filen redigeres mer? Behold en original uten tap.
