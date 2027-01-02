---
quiz:
    - type: flervalg
      tekst: Hva er en server?
      valg: [En maskin med serveroperativsystem som leverer tjenester til andre, En ekstra stor skjerm, Et program som lager virus, En kabel mellom to maskiner]
      riktig: 1
      hint: Navnet kommer av det engelske ordet for å betjene.
      forklaring: Serveren svarer på forespørsler fra klientene, for eksempel etter en nettside.
    - type: flervalg
      tekst: Hva er «skyen»?
      valg: [Datasentre som vi bruker over internett, Satellitter i bane rundt jorda, Et trådløst nett hjemme, Minnet i mobilen]
      riktig: 1
      hint: Filene dine i skyen ligger på en helt vanlig maskin et sted.
      forklaring: Skyen er store datasentre med mange servere. Ordet skjuler at det er fysiske maskiner.
    - type: flervalg
      tekst: Hvorfor deles data opp i pakker?
      valg: ['Da kan mange dele nettet, og bare det som mangler, må sendes på nytt', 'Da blir dataene hemmelige', 'Da trengs ingen adresse', 'Da bruker maskinen mindre RAM']
      riktig: 1
      hint: Tenk på hva som skjer hvis noe forsvinner underveis i en stor fil.
      forklaring: Små pakker fra mange brukere kan dele de samme linjene, og én tapt pakke er lett å erstatte.
    - type: flervalg
      tekst: Hva er forskjellen på et nettverk og internett?
      valg: [Internett er mange nettverk som er koblet sammen, Et nettverk er alltid trådløst, Internett er bare nettsider, Det er ingen forskjell]
      riktig: 1
      hint: Skolen har et eget nettverk. Hva er det koblet til?
      forklaring: Et nettverk er to eller flere maskiner som er koblet sammen. Internett kobler slike nettverk sammen over hele verden.
---

Et nettverk er to eller flere maskiner som er koblet sammen, så de kan sende data til hverandre. Internett er mange nettverk koblet sammen.

## Klient og server

- **Klienten** spør etter noe. Nettleseren på mobilen din er en klient.
- **Serveren** (tjeneren på norsk) svarer. Det er en maskin med et serveroperativsystem som leverer tjenester, for eksempel nettsider.

Når du åpner en nettside, sender klienten en forespørsel, og serveren sender siden tilbake.

Skyen er store datasentre med mange servere. Lagrer du i skyen, ligger filen på en maskin som noen andre eier og passer på.

## Data reiser i pakker

Det som sendes, deles opp i små pakker. Hver pakke har avsender, mottaker og nummer. Pakkene kan ta ulike veier og komme fram i feil rekkefølge. Mottakeren setter dem sammen igjen etter nummeret.

En ruter sender pakkene videre mellom nettverk, omtrent som et sorteringssenter for post.

## Adresser

Alle maskiner på internett bruker IP-adresser, slik at pakkene finner fram.

| | IPv4 | IPv6 |
|---|---|---|
| Størrelse | 32 bit | 128 bit |
| Antall adresser | ca. 4,3 milliarder | så mange at de i praksis ikke tar slutt |
| Eksempel | `192.168.1.1` | `2001:db8::8a2e:370:7334` |

Hver del i en IPv4-adresse er et tall fra 0 til 255, altså én byte. Det finnes flere enheter enn IPv4-adresser, og derfor kom IPv6.

Maskinene hjemme deler ofte én adresse ut mot internett. Adressen viser da hvor ruteren er, ikke hvilken maskin du bruker.

Nettverkskortet har i tillegg en MAC-adresse, som bare brukes i det lokale nettverket. Den har ingenting med Mac-maskiner å gjøre.

## DNS: fra navn til adresse

Det er lettere å huske `example.com` enn et langt tall. DNS er en tjeneste som slår opp navnet og gir IP-adressen tilbake, omtrent som kontaktlisten på mobilen.

## Kabel eller trådløst?

| | Kabel (Ethernet) | Trådløst (wifi) |
|---|---|---|
| Fart | høy og jevn | varierer med avstand og vegger |
| Stabilitet | påvirkes lite av omgivelsene | kan forstyrres av andre nett og apparater |
| Sikkerhet | noen må ha tilgang til kabelen | signalet kan fanges opp utenfor rommet |
| Passer til | servere, stasjonære maskiner, spill | mobil, nettbrett og bærbare maskiner |

**Sikkerhetstips:** bruk et eget, langt passord på nettet hjemme, og vær forsiktig med å logge inn på viktige kontoer i åpne nett du ikke kjenner.

## Fra adresse til ferdig side

1. Du skriver `example.com` i nettleseren.
2. DNS gir IP-adressen til serveren.
3. Nettleseren sender en forespørsel etter siden.
4. Serveren svarer med filene, delt opp i pakker.
5. Nettleseren setter pakkene sammen og viser siden.

Reglene maskinene følger underveis, står i [Protokoller](../../datamaskiner-og-nettverk/protokoller/).
