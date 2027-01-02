---
quiz:
    - type: flervalg
      tekst: Du laster ned en installasjonsfil. Hvilken protokoll passer?
      valg: [TCP, UDP, DNS, MAC]
      riktig: 1
      hint: Kan vi vente på deler som mangler?
      forklaring: Alle delene av filen må være med, og vi kan vente. Derfor passer TCP.
    - type: flervalg
      tekst: Hvorfor passer UDP til en videosamtale?
      valg: [En forsinket bit er verre enn en bit som mangler, Ingen data kan forsvinne, Samtalen blir kryptert, Det trengs ingen adresse]
      riktig: 1
      hint: Kan vi vente på det den andre sa for tre sekunder siden?
      forklaring: I en samtale er det bedre å hoppe over et lite hakk enn å vente på det.
    - type: flervalg
      tekst: Hva forteller hengelåsen ved adressen?
      valg: [At forbindelsen er kryptert, At nettstedet er ærlig, At siden er offentlig godkjent, At siden ikke har reklame]
      riktig: 1
      hint: Kan en svindler også bruke HTTPS?
      forklaring: HTTPS beskytter det som sendes. Det sier ikke noe om hvem som eier siden.
    - type: flervalg
      tekst: Hva betyr statuskoden 404?
      valg: [Siden finnes ikke, Alt gikk bra, Serveren er slått av, Du må logge inn]
      riktig: 1
      hint: Du ser den når du skriver en adresse feil.
      forklaring: 404 betyr at serveren svarte, men ikke fant siden.
---

En protokoll er et sett med regler som maskinene følger når de sender data. Uten felles regler kan ikke en mobil og en server forstå hverandre.

## Fire lag

Protokollene er delt i lag, og hvert lag har sin egen jobb.

| Lag | Protokoller | Jobb |
|---|---|---|
| Applikasjonslaget | HTTP, HTTPS, DNS | det programmet trenger |
| Transportlaget | TCP, UDP | sende data mellom to programmer |
| Internettlaget | IP | finne veien til riktig maskin |
| Nettverkslaget | Ethernet, wifi | kabel og radiosignaler |

Lagene gjør at du kan bytte fra kabel til wifi uten at nettleseren må endres.

## TCP og UDP: kan vi vente?

Spør «kan vi vente?» når du skal velge.

- **Ja, vi kan vente:** TCP. Mottakeren bekrefter pakkene, og det som mangler, sendes på nytt. Alt kommer fram i riktig rekkefølge.
- **Nei, vi kan ikke vente:** UDP. Pakkene sendes uten bekreftelse. Noen kan forsvinne, men det går fort.

| Situasjon | Kan vi vente? | Velg |
|---|---|---|
| nettside, e-post, filer | ja, alt må være med | TCP |
| film og serier | ja, litt av filmen lastes inn på forhånd | TCP |
| videosamtale | nei, praten må gå direkte | UDP |
| nettspill | nei, gamle posisjoner er verdiløse | UDP |

TCP starter med et håndtrykk: klienten spør om den kan snakke, serveren svarer ja, og klienten bekrefter. UDP hopper over dette.

Nye nettlesere bruker også HTTP/3, som bygger på UDP og legger kontrollen av pakkene i et eget lag oppå. Spørsmålet «kan vi vente?» er likevel en god regel.

## HTTP: språket til nettsidene

Nettleseren ber om en side med HTTP:

```text
GET /index.html HTTP/1.1
Host: example.com
```

Serveren svarer med en statuskode og innholdet:

```text
HTTP/1.1 200 OK
Content-Type: text/html
```

| Kode | Betyr |
|---|---|
| 200 | alt gikk bra |
| 403 | du har ikke tilgang |
| 404 | siden finnes ikke |
| 500 | noe gikk galt på serveren |

Koder som starter med 4, betyr at noe er galt med forespørselen. Koder som starter med 5, betyr at feilen er på serveren.

## HTTPS: kryptert

HTTPS er HTTP med kryptering. Fanger noen opp pakkene, ser de bare uleselige data. Det er viktig når du logger inn eller betaler, og nesten alle nettsteder bruker det.

**Sikkerhetstips:** HTTPS betyr at forbindelsen er sikker, ikke at du kan stole på nettstedet. Falske sider kan også ha HTTPS. Les selve adressen nøye før du skriver inn noe.

## Porter

En maskin kan ha mange tjenester samtidig. Portnummeret forteller hvilken tjeneste pakken skal til. HTTP bruker vanligvis port 80, og HTTPS bruker port 443.
