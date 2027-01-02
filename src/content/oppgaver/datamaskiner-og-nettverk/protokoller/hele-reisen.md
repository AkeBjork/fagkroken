---
tittel: Hele reisen
niva: utfordring
rekkefolge: 3
---

Du skriver adressen til en nettbutikk i nettleseren og trykker Enter.

a) Forklar hele veien til siden vises. Bruk ordene DNS, IP-adresse, pakke, TCP, HTTPS, klient og server.

b) Hvilket lag hører DNS, TCP, IP og wifi til?

c) Noen på det samme åpne nettet prøver å lese det du sender. Hva kan de se, og hva kan de ikke se?

## Hint

Skriv først stegene som en nummerert liste. Sett så inn ordene der de passer.

## Løsning

a) Nettleseren er klienten. Den spør DNS om IP-adressen til nettbutikken. Så lager den en forbindelse med serveren med TCP og avtaler kryptering (HTTPS). Deretter sender den en forespørsel etter siden. Serveren svarer med filene delt opp i pakker. IP sørger for at pakkene finner fram, og TCP sørger for at alle er med og i riktig rekkefølge. Nettleseren setter dem sammen og viser siden.

b) DNS hører til applikasjonslaget, TCP til transportlaget, IP til internettlaget og wifi til nettverkslaget.

c) De kan som regel se hvilke servere du snakker med og hvor mye data som sendes. De kan ikke lese innholdet, for eksempel passordet, kortnummeret eller hva du kjøper.
