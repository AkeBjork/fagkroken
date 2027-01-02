---
quiz:
    - type: skriv
      tekst: 'Hva er det binære tallet 1010 i titallsystemet?'
      svar: ['10', ti]
      hint: Plassene er verdt 8, 4, 2 og 1.
      forklaring: 8 + 2 = 10.
    - type: skriv
      tekst: 'Skriv tallet 5 binært.'
      svar: ['101', '0101', '0000 0101', '00000101']
      hint: Hvilke av 4, 2 og 1 trenger du?
      forklaring: 4 + 1 = 5, så sifrene blir 1, 0, 1.
    - type: flervalg
      tekst: Hvor mange ulike verdier kan én byte ha?
      valg: ['256', '255', '8', '128']
      riktig: 1
      hint: En byte er 8 biter. Tell også med verdien 0.
      forklaring: 2 opphøyd i 8 er 256. Verdiene går fra 0 til 255.
    - type: flervalg
      tekst: Hva skjer med antallet muligheter når du legger til én bit?
      valg: [Det dobles, Det øker med 1, Det øker med 10, Det er uendret]
      riktig: 1
      hint: Den nye biten kan være 0 eller 1 for hver av de gamle mulighetene.
      forklaring: 1 bit gir 2 muligheter, 2 biter gir 4, 3 biter gir 8, og så videre.
---

Datamaskinen lagrer alt som 0 og 1. Tallsystemet med bare to sifre kalles totallsystemet, og tallene kalles binære tall.

- En **bit** er ett siffer, 0 eller 1.
- En **byte** er 8 biter.

Grunnen er transistorene i maskinen. De er brytere som enten er av (0) eller på (1).

## Plassen bestemmer verdien

I titallsystemet er plassene verdt 1, 10, 100 og 1000. I totallsystemet er de verdt 1, 2, 4, 8 og så videre. Verdien dobles for hver plass mot venstre.

| Verdi | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Siffer | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |

0010 1011 er 32 + 8 + 2 + 1 = 43.

Mellomrommet i midten er bare der for å gjøre tallet lettere å lese. Et lite 2-tall etter tallet viser at det er binært: 101₂ er fem, mens 101 er hundre og én.

## Fra binært til titall

1. Skriv 1, 2, 4, 8 … over sifrene, fra høyre mot venstre.
2. Legg sammen verdiene der det står 1.

1101 er 8 + 4 + 1 = 13.

## Fra titall til binært

Finn den største plassverdien som får plass, trekk den fra, og fortsett med resten. Her er 77:

| Regnestykke | Siffer |
|---|---|
| 77 - 64 = 13 | 1 på 64-plassen |
| 13 - 8 = 5 | 1 på 8-plassen |
| 5 - 4 = 1 | 1 på 4-plassen |
| 1 - 1 = 0 | 1 på 1-plassen |

Alle de andre plassene får 0. Svaret er 0100 1101. Sjekk ved å regne tilbake: 64 + 8 + 4 + 1 = 77.

## Hvor mange muligheter?

Hver ekstra bit dobler antallet muligheter.

| Antall biter | Muligheter | Største tall |
|---|---|---|
| 1 | 2 | 1 |
| 4 | 16 | 15 |
| 8 (én byte) | 256 | 255 |
| 16 | 65 536 | 65 535 |

Det største tallet er én mindre enn antallet muligheter, fordi 0 også er en mulighet.

## Kilo, mega og giga

En kilobyte (kB) er 1000 byte, en megabyte (MB) er en million, og en gigabyte (GB) er en milliard. Datamaskiner regner også i 1024, som er 2 opphøyd i 10. Da heter enheten kibibyte (KiB). Derfor kan en ny disk se mindre ut enn det som står på esken.

## Tekst er også tall

Et tegnsett bestemmer hvilket tall hvert tegn har. Bokstaven A er 65, altså 0100 0001.

- **ASCII** har 128 tegn og mangler æ, ø og å.
- **UTF-8** kan lagre alle tegn i alle språk. Engelske bokstaver bruker 1 byte, æ, ø og å bruker 2, og mange emojier bruker 4.

Ser du «Ã¥» i stedet for «å», er teksten lest med feil tegnsett. Derfor har nettsidene linjen `<meta charset="UTF-8">`.

## La JavaScript kontrollere svaret

```js
// Gjør om mellom titall og binære tall
console.log((77).toString(2));
console.log(parseInt("1001101", 2));
```

```text
1001101
77
```
