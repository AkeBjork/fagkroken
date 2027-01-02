---
quiz:
    - type: flervalg
      tekst: Hva er en trådskisse?
      valg: [En enkel skisse som viser hvor delene på siden skal ligge, Det ferdige designet med farger og bilder, En liste over feil i koden, Et kart over kablene i et nettverk]
      riktig: 1
      hint: Den lages før du velger farger.
      forklaring: Trådskissen viser plassering med bokser og enkle ord. Utseendet kommer senere.
    - type: flervalg
      tekst: Hvorfor er det lurt å bestemme målgruppen først?
      valg: ['Den avgjør hva siden skal inneholde, og hvordan den bør se ut', 'Da trengs ingen skisse', 'Da blir koden kortere', 'Loven krever et bestemt antall brukere']
      riktig: 1
      hint: Lager du den samme siden for besteforeldre og for femåringer?
      forklaring: Innhold, språk og utseende må passe til dem som skal bruke siden.
    - type: flervalg
      tekst: Når er det billigst å oppdage at menyen er forvirrende?
      valg: [Når siden bare er en skisse, Når siden er ferdig kodet, Etter at siden er publisert, Det koster alltid det samme]
      riktig: 1
      hint: Hva er raskest å endre?
      forklaring: En skisse kan endres på et minutt. En ferdig side må kodes om.
---

God planlegging gjør at du koder mindre og får en bedre side. Start med hvem siden er for, og hva de skal finne.

## Fire spørsmål

| Spørsmål | Eksempel for et turlag |
|---|---|
| Hvem er målgruppen? | nye medlemmer i alle aldre |
| Hva skal de finne eller gjøre? | se turer og melde seg på |
| Hvilke sider trengs? | Hjem, Turer, Om oss, Kilder |
| Hva er viktigst på hver side? | neste tur øverst på Hjem |

## Nettstedskart

Et nettstedskart viser sidene og hvordan de henger sammen. Brukeren bør nå alle sider fra menyen, og det skal alltid være en vei hjem.

```text
Hjem
    Turer
        Sommer
        Vinter
    Om oss
    Kilder
```

## Trådskisse

En trådskisse viser hvor delene skal ligge, bare med bokser og enkle ord. Lag én for mobil og én for PC. Papir og blyant er nok.

<div class="diagram"><svg viewBox="0 0 340 290" width="340" height="290" role="img" aria-labelledby="skisse-tittel skisse-tekst"><title id="skisse-tittel">Trådskisse for mobil og PC</title><desc id="skisse-tekst">På mobil ligger topp, meny, bilde, tekst og bunn under hverandre. På PC ligger bildet og teksten ved siden av hverandre.</desc><g class="form"><rect x="1" y="26" width="110" height="26"/><rect x="1" y="58" width="110" height="26"/><rect x="1" y="90" width="110" height="70"/><rect x="1" y="166" width="110" height="80"/><rect x="1" y="252" width="110" height="26"/><rect x="135" y="26" width="204" height="26"/><rect x="135" y="58" width="204" height="26"/><rect x="135" y="90" width="120" height="96"/><rect x="261" y="90" width="78" height="96"/><rect x="135" y="192" width="204" height="26"/></g><g text-anchor="middle" font-size="14"><text x="56" y="44">topp</text><text x="56" y="76">meny</text><text x="56" y="129">bilde</text><text x="56" y="210">tekst</text><text x="56" y="270">bunn</text><text x="237" y="44">topp</text><text x="237" y="76">meny</text><text x="195" y="142">bilde</text><text x="300" y="142">tekst</text><text x="237" y="210">bunn</text></g><g><text x="1" y="16">Mobil</text><text x="135" y="16">PC</text></g></svg></div>

Ta vare på skissen, også når planen endres underveis. Da kan du vise hva du endret, og forklare hvorfor.

## Holdepunkter for god design

- **Vis hvor brukeren er.** Marker siden i menyen, og ha en tydelig overskrift.
- **Vær konsekvent.** Meny, farger og knapper skal være like på alle sidene.
- **Bruk kjente ord.** «Kontakt» er bedre enn «Snakk med universet».
- **Få farger og fonter.** To eller tre farger og én eller to fonter er nok.
- **Gi plass.** Luft viser hva som hører sammen.
- **Framhev det viktigste.** Framheves alt, framheves ingenting.

## Test på andre

La en annen prøve skissen eller siden. Gi en oppgave, for eksempel «finn ut når neste tur er», og se hva som skjer uten å hjelpe. Der personen stopper opp, er det noe som bør endres.

## Rekkefølgen

1. Målgruppe og innhold
2. Nettstedskart og trådskisse
3. HTML med riktig innhold
4. CSS for mobil, så for PC
5. JavaScript
6. Test, og endre det som ikke virker
