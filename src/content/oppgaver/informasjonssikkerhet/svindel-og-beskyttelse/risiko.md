---
tittel: Sikkerheten i en klubb
niva: utfordring
rekkefolge: 3
---

En idrettsklubb har en medlemsliste med navn, adresse og fødselsdato i et delt regneark. Alle trenerne bruker samme brukernavn og passord. Passordet har vært det samme i fire år.

a) Finn minst fire svakheter.

b) Hvilket av de tre målene (konfidensialitet, integritet, tilgjengelighet) kan bli brutt i hvert tilfelle?

c) Foreslå tiltak, og begrunn hvilket som bør gjøres først.

## Hint

Hva skjer når en trener slutter? Hva skjer hvis noen sletter en rad ved et uhell?

## Løsning

Eksempler på svakheter:

- **Felles passord:** Ingen kan se hvem som har gjort hva. Konfidensialitet og integritet.
- **Tidligere trenere har fortsatt tilgang**, fordi passordet aldri er byttet. Konfidensialitet.
- **Alle kan endre alt.** En rad kan bli slettet ved et uhell. Integritet.
- **Ingen sikkerhetskopi er nevnt.** Listen kan gå tapt. Tilgjengelighet.
- **Fødselsdato og adresse** trengs kanskje ikke for alle. Konfidensialitet.

Gi først hver trener egen konto med tofaktorinnlogging, og steng den gamle. Det fjerner tilgangen til dem som har sluttet, og gjør det mulig å se hvem som endrer noe. Gi så lesetilgang til dem som ikke trenger å endre, fjern opplysninger klubben ikke trenger, og ta sikkerhetskopi.
