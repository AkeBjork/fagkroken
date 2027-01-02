---
quiz:
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              numbers = [4, 7, 2, 9]
              result = numbers[0]
              for number in numbers:
                  if number < result:
                      result = number
              print(result)
      svar: ['2']
      hint: Følg `result` gjennom løkka.
      forklaring: Programmet finner det minste tallet i listen.
    - type: flervalg
      tekst: Et `Hotel` oppretter `Room`-objektene sine selv, og rommene har ingen mening uten hotellet. Hvilken relasjon er det?
      valg: [Komposisjon, Arv, Aggregering, Avhengighet]
      riktig: 1
      hint: Hva skjer med rommene når hotellet rives?
      forklaring: Delene lever og dør med helheten. Det tegnes med en fylt diamant.
    - type: flervalg
      tekst: En metode i subklassen har samme navn som i superklassen, men gjør noe annet. Hva kalles det når samme kall gir ulik oppførsel?
      valg: [Polymorfisme, Innkapsling, Rekursjon, Iterasjon]
      riktig: 1
      hint: Ordet betyr «mange former».
      forklaring: Koden som kaller metoden, trenger ikke å vite hvilken klasse objektet har.
    - type: flervalg
      tekst: Hva er et godt testtilfelle for en funksjon som godtar alder fra 0 til 120?
      valg: ['-1, 0, 120 og 121', '50', '20, 30 og 40', '1000']
      riktig: 1
      hint: Hvor gjemmer feilene seg oftest?
      forklaring: Grenseverdiene på begge sider avslører feil som `<` i stedet for `<=`.
---

Øvesettet ligner på skriftlig eksamen i form og nivå, men alle oppgavene er laget for Fagkroken. De ekte eksamenssettene finner du hos [Udir](https://sokeresultat.udir.no/eksamensoppgaver.html). Noen av dem krever et passord. Spør læreren.

## Slik bruker du det

1. Gjør oppgavene på neste side i rekkefølge, uten nett og uten KI.
2. Hold tiden: omtrent to timer og førti minutter til sammen.
3. Se på løsningsforslagene først når du er ferdig.
4. Skriv ned hva du brukte lengst tid på. Det er det du bør øve på.

| Oppgave | Tema | Tid |
|---|---|---|
| 1 | Pseudokode | 15 min |
| 2 | Klasser og test | 40 min |
| 3 | Datasett | 40 min |
| 4 | Simulering | 40 min |
| 5 | Drøfting | 25 min |

Flervalgsdelen er «Test deg selv».

## Vurder deg selv

Sensor ser på helheten, ikke på poeng. Spør deg selv:

- Virker programmet, og tåler det feil input?
- Er koden delt i klasser og metoder med hver sin oppgave?
- Kan en annen forstå koden uten å spørre meg?
- Har jeg begrunnet svarene der oppgaven ber om det?

Løsningsforslagene viser én god måte. Andre løsninger kan være like gode.
