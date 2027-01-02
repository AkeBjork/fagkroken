---
quiz:
    - type: skriv
      tekst: Hvilken verdi har det heksadesimale sifferet C i titallsystemet?
      svar: ['12', tolv]
      hint: A er 10. Tell videre.
      forklaring: A er 10, B er 11 og C er 12.
    - type: skriv
      tekst: Hva er det heksadesimale tallet 1F i titallsystemet?
      svar: ['31']
      hint: Plassene er verdt 16 og 1.
      forklaring: 1 · 16 + 15 = 31.
    - type: flervalg
      tekst: Hvor mange biter tilsvarer ett heksadesimalt siffer?
      valg: ['4', '2', '8', '16']
      riktig: 1
      hint: Hvor mange biter trengs for å få 16 muligheter?
      forklaring: 2 opphøyd i 4 er 16, så fire biter passer nøyaktig med ett siffer.
    - type: flervalg
      tekst: Hvorfor bruker vi heksadesimale tall?
      valg: [De er en kort måte å skrive binære tall på, Datamaskinen regner raskere med dem, De tar mindre plass i minnet, De er mer nøyaktige]
      riktig: 1
      hint: Sammenlign 1111 0001 med F1.
      forklaring: Maskinen bruker uansett 0 og 1. Den korte skrivemåten er for oss mennesker.
---

Binære tall blir fort lange. Heksadesimale tall, ofte kalt hex, er en kortere måte å skrive dem på. De har 16 sifre.

## Sifrene

Etter 9 fortsetter vi med bokstaver.

| Hex | 0-9 | A | B | C | D | E | F |
|---|---|---|---|---|---|---|---|
| Titall | 0-9 | 10 | 11 | 12 | 13 | 14 | 15 |

## Plassverdiene

Plassene er verdt 1, 16, 256 og så videre. Verdien ganges med 16 for hver plass mot venstre.

2A er 2 · 16 + 10 = 42.

## Fire biter er ett siffer

Fire biter har 16 muligheter, akkurat som ett heksadesimalt siffer. Derfor er det lett å gjøre om mellom binært og hex.

| Hex | Binært | Hex | Binært |
|---|---|---|---|
| 0 | 0000 | 8 | 1000 |
| 1 | 0001 | 9 | 1001 |
| 2 | 0010 | A | 1010 |
| 3 | 0011 | B | 1011 |
| 4 | 0100 | C | 1100 |
| 5 | 0101 | D | 1101 |
| 6 | 0110 | E | 1110 |
| 7 | 0111 | F | 1111 |

**Fra binært til hex:** del tallet i grupper på fire fra høyre, og slå opp hver gruppe. 1011 0110 blir B6.

**Fra hex til binært:** skriv fire biter for hvert siffer. 3E blir 0011 1110.

En byte er alltid to heksadesimale sifre, fra 00 til FF (255).

## Fra titall til hex

Del på 16, og ta vare på resten. Les restene nedenfra og opp. Her er 190:

| Regnestykke | Rest | Hex |
|---|---|---|
| 190 : 16 = 11 | 14 | E |
| 11 : 16 = 0 | 11 | B |

Svaret er BE. Sjekk: 11 · 16 + 14 = 190.

## Hvor møter du hex?

- **Farger i CSS:** `#FF8800`. Les mer i [Farger](../../representasjon/farger/).
- **Adresser i minnet og MAC-adresser:** for eksempel `00:1A:2B:3C:4D:5E`.
- **IPv6-adresser**.

## La JavaScript kontrollere svaret

Tall som starter med `0x`, er heksadesimale.

```js
// Gjør om mellom titall og heksadesimale tall
console.log(0x2A);
console.log((190).toString(16));
console.log(parseInt("BE", 16));
```

```text
42
be
190
```

Store og små bokstaver betyr det samme i hex.
