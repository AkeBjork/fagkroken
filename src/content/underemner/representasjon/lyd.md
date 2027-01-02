---
quiz:
    - type: flervalg
      tekst: Hva er en sample?
      valg: [Én måling av lydbølgen, En sang, En høyttaler, Et filformat]
      riktig: 1
      hint: Det engelske ordet betyr «prøve».
      forklaring: Lyden måles mange tusen ganger i sekundet, og hver måling er en sample.
    - type: flervalg
      tekst: Hva betyr 44 100 Hz når det gjelder digital lyd?
      valg: ['44 100 målinger i sekundet', 'Lyden varer i 44 100 sekunder', 'Filen er 44 100 byte', 'Lyden er svært høy']
      riktig: 1
      hint: Hz betyr «ganger per sekund».
      forklaring: Samplingsfrekvensen sier hvor mange ganger i sekundet lyden måles.
    - type: flervalg
      tekst: Hva skjer når det er flere biter per måling?
      valg: [Hver måling blir mer nøyaktig, Lyden går fortere, Filen blir mindre, Det blir færre målinger]
      riktig: 1
      hint: Hvor mange ulike nivåer kan 8 biter og 16 biter vise?
      forklaring: 16 biter gir 65 536 nivåer, mot 256 med 8 biter. Filen blir også større.
    - type: flervalg
      tekst: Hvilket format er ukomprimert?
      valg: [WAV, MP3, FLAC, AAC]
      riktig: 1
      hint: Dette formatet gir de største filene.
      forklaring: WAV lagrer som regel alle målingene direkte. MP3 og AAC fjerner detaljer, og FLAC komprimerer uten tap.
---

Lyd er bølger i lufta. Datamaskinen kan ikke lagre bølgen direkte, så den måler den mange ganger i sekundet og lagrer målingene som tall.

## Måle bølgen

En mikrofon gjør lyden om til et elektrisk signal. Signalet måles med jevne mellomrom, og hver måling kalles en sample.

<div class="diagram"><svg viewBox="0 0 340 340" width="340" height="340" role="img" aria-labelledby="lyd-tittel lyd-tekst"><title id="lyd-tittel">Få og mange målinger av den samme lydbølgen</title><desc id="lyd-tekst">Øverst er bølgen målt få ganger, og linjen mellom målingene er kantet. Nederst er den målt mange ganger, og linjen følger bølgen godt.</desc><g fill="none"><path d="M10 80C37 5 63 5 90 80S143 155 170 80S223 5 250 80S303 155 330 80" stroke="var(--strek)" stroke-width="2"/><path d="M10 80L70 38L130 136L190 46L250 80L310 122" stroke="var(--penn)" stroke-width="2"/><path d="M10 240C37 165 63 165 90 240S143 315 170 240S223 165 250 240S303 315 330 240" stroke="var(--penn)" stroke-width="2"/></g><g fill="var(--penn)"><circle cx="10" cy="80" r="4"/><circle cx="70" cy="38" r="4"/><circle cx="130" cy="136" r="4"/><circle cx="190" cy="46" r="4"/><circle cx="250" cy="80" r="4"/><circle cx="310" cy="122" r="4"/><circle cx="10" cy="240" r="4"/><circle cx="30" cy="199" r="4"/><circle cx="50" cy="184" r="4"/><circle cx="70" cy="199" r="4"/><circle cx="90" cy="240" r="4"/><circle cx="110" cy="281" r="4"/><circle cx="130" cy="296" r="4"/><circle cx="150" cy="281" r="4"/><circle cx="170" cy="240" r="4"/><circle cx="190" cy="199" r="4"/><circle cx="210" cy="184" r="4"/><circle cx="230" cy="199" r="4"/><circle cx="250" cy="240" r="4"/><circle cx="270" cy="281" r="4"/><circle cx="290" cy="296" r="4"/><circle cx="310" cy="281" r="4"/><circle cx="330" cy="240" r="4"/></g><g><text x="10" y="165">få målinger</text><text x="10" y="330">mange målinger</text></g></svg></div>

Med få målinger forsvinner detaljer. Med mange følger tallene bølgen godt, men filen blir større.

## To ting bestemmer kvaliteten

- **Samplingsfrekvens:** hvor mange ganger i sekundet lyden måles. Musikk på CD bruker 44 100 Hz, altså 44 100 målinger i sekundet.
- **Bitdybde:** hvor mange biter hver måling får. Med 16 biter kan hver måling ha 65 536 ulike verdier.

Mennesker hører toner opp til omtrent 20 000 Hz. Det må måles minst dobbelt så ofte som den høyeste tonen for å få den med, og derfor holder det med litt over 40 000 målinger i sekundet.

## Hvor stor blir filen?

målinger per sekund · byte per måling · antall kanaler · sekunder

Stereo har to kanaler, én til hvert øre. Ett minutt i CD-kvalitet blir:

44 100 · 2 · 2 · 60 = 10 584 000 byte, omtrent 10,6 MB.

## Filtyper

| Format | Komprimering | Passer til |
|---|---|---|
| WAV | ingen | opptak og redigering |
| FLAC | uten tap | musikk der alt skal bevares |
| MP3 og AAC | med tap | strømming, mobil og nettsider |

MP3 fjerner deler av lyden som vi hører dårlig, for eksempel en svak lyd rett ved siden av en sterk. Filen blir ofte omtrent en tidel av WAV-filen.

## På nettsider

Lyd settes inn med `<audio controls src="src/lyd.mp3"></audio>`. Ta alltid med `controls`, så brukeren kan stoppe lyden. La aldri lyd starte av seg selv, og skriv ned det som blir sagt, for dem som ikke hører.
