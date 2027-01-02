---
quiz:
    - type: flervalg
      tekst: 'Du får en SMS: «Pakken din er stoppet. Betal 29 kr her». Hva bør du gjøre?'
      valg: ['Gå til nettsiden til firmaet på egen hånd og sjekke der', 'Trykke på lenken og se', 'Svare og spørre hvem det er', 'Betale, fordi beløpet er lite']
      riktig: 1
      hint: Hvem har laget lenken?
      forklaring: Lenken kan gå til en falsk side. Det lille beløpet er bare et påskudd for å få kortnummeret ditt.
    - type: flervalg
      tekst: Hvorfor hjelper tofaktorinnlogging?
      valg: ['Et stjålet passord er ikke nok til å logge inn', 'Passordet blir lengre', 'Ingen kan sende deg e-post', 'Maskinen får ikke virus']
      riktig: 1
      hint: Hva er den andre faktoren?
      forklaring: Den som har passordet, mangler fortsatt mobilen eller nøkkelen din.
    - type: flervalg
      tekst: Hva er forskjellen på hacking og pentesting?
      valg: [Ved pentesting har eieren gitt lov, Pentesting er alltid ulovlig, Hacking gjøres bare av firmaer, Det er ingen forskjell]
      riktig: 1
      hint: Hvem har bedt om testen?
      forklaring: Metodene kan være like. Det er avtalen med eieren som gjør pentesting lovlig.
    - type: flervalg
      tekst: Hva er det viktigste med et passord?
      valg: ['At det er langt og bare brukes ett sted', 'At det har et utropstegn til slutt', 'At det er lett for andre å huske', 'At det byttes hver dag']
      riktig: 1
      hint: Hva skjer hvis en av nettsidene blir hacket?
      forklaring: Brukes det samme passordet flere steder, åpner én lekkasje alle kontoene.
---

Informasjonssikkerhet handler om å beskytte data mot folk som vil stjele, endre eller ødelegge dem. De fleste angrep starter med å lure et menneske, ikke en maskin.

## Tre mål

| Mål | Betyr | Brudd |
|---|---|---|
| Konfidensialitet | bare de rette kan lese | passord kommer på avveie |
| Integritet | data er riktige og ikke endret | noen endrer en saldo |
| Tilgjengelighet | data er der når du trenger dem | serveren er nede |

## Svindel som prøver å lure deg

| Navn | Slik gjøres det |
|---|---|
| Phishing | falsk e-post som ser ekte ut |
| Smishing | det samme på SMS |
| Vishing | noen ringer og later som de er fra banken |
| Spear phishing | meldingen er laget for akkurat deg |
| Pharming | du skriver riktig adresse, men havner på en falsk side |

Målet er som regel passord, BankID eller kortnummer. Med dem kan noen ta over kontoen din eller bruke navnet ditt. Det kalles ID-tyveri.

## Slik kjenner du det igjen

- Det haster. «Kontoen stenges om en time».
- Du blir bedt om passord, kode eller betaling.
- Adressen ligner, men er ikke riktig. `posten.no.pakke-info.com` hører til `pakke-info.com`, ikke til `posten.no`.
- Det er for godt til å være sant.

God norsk er ikke lenger et tegn på at meldingen er ekte. Med KI kan alle skrive feilfritt.

**Er du i tvil?** Ikke trykk på lenken. Gå til nettsiden eller appen på egen hånd, eller ring nummeret du finner der.

## Beskytt deg selv

1. **Bruk tofaktorinnlogging** der det finnes, først på e-posten. Den som har e-posten din, kan nullstille alle de andre passordene.
2. **Bruk lange, ulike passord.** En passordhåndterer lager og husker dem for deg.
3. **Installer oppdateringer.** De tetter hull som angripere allerede kjenner til.
4. **Ta sikkerhetskopi** av det du ikke vil miste.
5. **Del aldri koder**, heller ikke med en som sier de er fra banken.

## Hvis det har gått galt

- Bytt passordet, og logg ut av alle enheter.
- Ring banken med en gang hvis du har gitt fra deg BankID eller kortnummer.
- Sett kredittsperre, så ingen kan ta opp lån i navnet ditt.
- Si fra til en voksen eller til den som har ansvar for systemet. Det er ikke flaut. Det viktigste er at det går fort.

## Hackere med og uten lov

Å bryte seg inn i et system uten lov er straffbart, også når ingenting blir ødelagt.

| Navn | Gjør |
|---|---|
| White hat | leter etter hull etter avtale med eieren (pentesting) |
| Gray hat | leter uten avtale, og sier fra etterpå |
| Black hat | bryter seg inn for å stjele eller ødelegge |

Vil du øve, må du bruke egne systemer eller øvingssider som er laget for det.

## Når du lager programmer

- Gi hver bruker og hvert program **minst mulig tilgang**.
- Sjekk det brukeren skriver inn. Se [Injection og eval](../../informasjonssikkerhet/injection-og-eval/).
- Legg aldri passord eller hemmelige nøkler i koden. Alle som får koden, får dem også.
- Lagre ikke mer om folk enn du trenger.
