---
quiz:
    - type: flervalg
      tekst: Hva er maskinlæring?
      valg: [At et program finner mønstre i data i stedet for å få alle reglene, At en maskin går på skole, At noen skriver alle reglene for hånd, At et program lærer bort noe]
      riktig: 1
      hint: Hva trenger programmet mye av?
      forklaring: Programmet trenes på mange eksempler og bruker mønstrene på nye data.
    - type: flervalg
      tekst: Hva menes med at en språkmodell hallusinerer?
      valg: ['Den gir et svar som høres riktig ut, men som er feil', Den nekter å svare, Den skriver for sakte, Den lager bilder]
      riktig: 1
      hint: Den er laget for å skrive sannsynlig tekst.
      forklaring: Modellen sjekker ikke om svaret er sant. Derfor må du kontrollere viktige opplysninger.
    - type: flervalg
      tekst: Et firma trener en KI på gamle ansettelser, der nesten alle var menn. Hva kan skje?
      valg: [Den kan foretrekke menn også i nye søknader, Den blir helt rettferdig, Den slutter å virke, Den velger tilfeldig]
      riktig: 1
      hint: Hva har den lært av?
      forklaring: Skjevheter i dataene blir med videre. Det kalles algoritmisk skjevhet, eller bias.
    - type: flervalg
      tekst: Hva bør du ikke skrive inn i en åpen KI-tjeneste?
      valg: [Personopplysninger om andre, Et spørsmål om Python, En oppdiktet fortelling, Et regnestykke]
      riktig: 1
      hint: Du vet ikke alltid hva som skjer med det du skriver.
      forklaring: Teksten kan bli lagret og brukt videre. Del derfor aldri opplysninger om andre, passord eller hemmeligheter.
---

Kunstig intelligens (KI) er programmer som løser oppgaver vi vanligvis forbinder med menneskelig tenkning, for eksempel å kjenne igjen bilder eller skrive tekst.

## Hvordan lærer en maskin?

I vanlig programmering skriver du reglene selv. I maskinlæring får programmet mange eksempler og finner mønstrene.

| | Vanlig program | Maskinlæring |
|---|---|---|
| Du gir | regler og data | data og riktige svar |
| Du får | svar | en modell som kan svare på nye data |
| Eksempel | regne ut moms | kjenne igjen en katt i et bilde |

1. **Samle data:** for eksempel tusenvis av bilder merket «katt» eller «ikke katt».
2. **Trene:** modellen justeres til svarene blir gode.
3. **Teste:** modellen prøves på bilder den ikke har sett før.
4. **Bruke:** modellen får nye bilder.

Et **nevralt nettverk** er en vanlig type modell. Det består av mange små beregninger i lag, og treningen endrer hvor mye hver av dem skal telle.

## Språkmodeller

En språkmodell er trent på enorme mengder tekst. Den lager svar ved å regne ut hvilke ord som sannsynligvis kommer videre. Derfor skriver den godt, men den vet ikke alltid om det er sant.

En **KI-agent** kan i tillegg gjøre ting på egen hånd, for eksempel bestille en reise eller kjøre kode. Da er det ekstra viktig å bestemme hva den får tilgang til.

## Muligheter

| Område | Eksempel |
|---|---|
| helse | finne tegn på sykdom i røntgenbilder |
| tilgjengelighet | beskrive bilder for blinde, lage undertekster |
| klima | styre strømforbruk og lage bedre værvarsler |
| arbeid | oversette, oppsummere og skrive kode |

## Utfordringer

- **Feil som høres riktige ut.** Modellen kan finne på kilder, tall og navn.
- **Skjeve data.** Er noen grupper lite med i dataene, virker modellen dårligere for dem.
- **Lite innsyn.** Det kan være vanskelig å forklare hvorfor modellen svarte som den gjorde.
- **Personvern.** Data om folk kan bli samlet inn og brukt til noe de ikke vet om.
- **Opphavsrett.** Modeller er ofte trent på det andre har laget.
- **Falske bilder og lyder.** Det blir vanskeligere å vite hva som er ekte.
- **Energi.** Trening og bruk krever mye strøm og kjøling.
- **Ansvar.** Hvem har skylden når en maskin tar feil?

## Når du bruker KI til koding

- Forstå koden før du bruker den. Kan du ikke forklare den, er den ikke din.
- Test den. KI-laget kode kan ha feil som ikke synes.
- Skriv i loggen hva du brukte KI til, og hva du endret selv.
- Skriv aldri inn passord, nøkler eller opplysninger om andre.
