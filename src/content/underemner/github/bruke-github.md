---
quiz:
    - type: flervalg
      tekst: Hva er forskjellen på Git og GitHub?
      valg: [Git er programmet på maskinen og GitHub er en tjeneste på nettet, Det er to navn på det samme, GitHub er en nyere versjon av Git, Git er bare for Mac]
      riktig: 1
      hint: Den ene virker uten nett.
      forklaring: Git lagrer historikken lokalt. GitHub er et sted å dele den.
    - type: flervalg
      tekst: Hva er en pull request?
      valg: ['En forespørsel om å få endringene dine inn i hovedversjonen', 'En måte å slette et repo på', 'En nedlasting av Git', 'En feilmelding']
      riktig: 1
      hint: Andre skal få se på koden først.
      forklaring: Andre kan lese, kommentere og godkjenne før endringen slås sammen.
    - type: flervalg
      tekst: 'Du har lastet opp et passord til et offentlig repo. Hva må du gjøre først?'
      valg: [Bytte passordet, Slette filen i en ny commit, Endre navnet på repoet, Ingenting]
      riktig: 1
      hint: Hva ligger i historikken?
      forklaring: Den gamle versjonen finnes fortsatt i historikken, og noen kan allerede ha kopiert den.
---

GitHub er en tjeneste der du kan lagre, vise fram og samarbeide om kode. Den bygger på Git. Les først [Git](../../systemutvikling/git/) hvis ordene commit og repo er nye.

## Må du ha en bruker?

Nei. Du kan lese og laste ned fra åpne repoer uten. For å lage egne må du ha en bruker, og det er frivillig. Mange i arbeidslivet bruker GitHub hver dag.

Lager du en bruker:

- Velg et brukernavn du kan vise fram om fem år. Det trenger ikke være navnet ditt.
- Slå på totrinnsbekreftelse.
- Skjul e-posten din under «Settings» → «Emails».

## Offentlig eller privat

| | Hvem ser det? | Passer til |
|---|---|---|
| Privat | du og dem du inviterer | skolearbeid |
| Offentlig | hele verden | noe du vil vise fram |

Velg privat når du er i tvil. Ligger en innlevering åpent, kan andre kopiere den.

## Det første repoet

1. Trykk «New repository», gi det et navn og velg «Private».
2. Åpne prosjektmappen i VS Code, og trykk på grenikonet til venstre.
3. Velg «Initialize Repository».
4. Skriv en melding, og trykk «Commit».
5. Trykk «Publish Branch», og logg inn.

## Jobbe sammen

Hver av dere lager en egen gren (branch), så dere ikke ødelegger for hverandre.

1. **Pull:** hent det siste fra GitHub.
2. **Branch:** lag en gren for oppgaven, for eksempel `meny`.
3. **Commit:** lagre små steg med gode meldinger.
4. **Push:** send grenen til GitHub.
5. **Pull request:** be de andre om å se på endringen.
6. **Merge:** slå den sammen med hovedversjonen.

Har to endret samme linje, blir det en konflikt. Git viser begge versjonene, og dere velger.

## README og lisens

- `README.md` er forsiden til prosjektet: hva det er, og hvordan det kjøres.
- En lisens forteller hva andre har lov til. Uten lisens er det ikke lov å bruke koden, selv om alle kan se den.

## Dette skal aldri på GitHub

- passord, koder og hemmelige nøkler
- opplysninger om andre
- bilder og tekster du ikke har lov til å dele.

Skriv navnene på slike filer i `.gitignore`, så hopper Git over dem. Har noe hemmelig først kommet ut, må du bytte det. Å slette filen hjelper ikke, for den gamle versjonen ligger i historikken.
