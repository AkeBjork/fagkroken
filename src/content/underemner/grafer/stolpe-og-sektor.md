---
quiz:
    - type: flervalg
      tekst: Du vil sammenligne antall bøker i fem sjangre. Hvilket diagram passer best?
      valg: [Stolpediagram, Linjediagram, Punktdiagram, Histogram]
      riktig: 1
      hint: Sjangrene er kategorier uten rekkefølge.
      forklaring: Stolper gjør det lett å sammenligne verdier i ulike kategorier.
    - type: flervalg
      tekst: Når kan du bruke et sektordiagram?
      valg: ['Når delene til sammen er hele mengden', 'Når du har negative tall', 'Når du vil vise utvikling over tid', 'Når du har 20 kategorier']
      riktig: 1
      hint: Hele sirkelen er 100 prosent.
      forklaring: Sektorene viser andeler. Med mange kategorier blir det vanskelig å lese.
    - type: flervalg
      tekst: Hva er forskjellen på et stolpediagram og et histogram?
      valg: ['Et histogram viser hvordan mange målinger fordeler seg i intervaller', 'Et histogram har alltid farger', 'Et stolpediagram viser bare prosent', 'Det er ingen forskjell']
      riktig: 1
      hint: I et histogram ligger stolpene inntil hverandre.
      forklaring: Histogrammet teller selv hvor mange målinger som havner i hvert intervall.
---

Stolpediagrammer sammenligner kategorier. Sektordiagrammer viser andeler. Histogrammer viser hvordan mange målinger fordeler seg.

## Stolpediagram

```python
# Antall utlån for hver sjanger
import matplotlib.pyplot as plt

genres = ["krim", "fantasy", "fakta", "tegneserier"]
loans = [42, 58, 23, 65]

plt.bar(genres, loans)
plt.title("Utlån i mars")
plt.ylabel("Antall bøker")
plt.show()
```

![Stolpediagram. Tegneserier har flest utlån med 65, og fakta har færrest med 23.](/eksempler/grafer-stolpe.png)

`plt.barh` gir liggende stolper. Det er fint når navnene er lange.

La y-aksen starte på 0. Ellers ser små forskjeller mye større ut enn de er.

## Sektordiagram

```python
# Slik kommer de ansatte i et firma seg på jobb
import matplotlib.pyplot as plt

transport = ["buss", "sykkel", "går", "bil"]
shares = [45, 25, 20, 10]

plt.pie(shares, labels=transport, autopct="%.0f %%")
plt.title("Slik reiser de ansatte")
plt.show()
```

![Sektordiagram. Buss 45 prosent, sykkel 25, går 20 og bil 10.](/eksempler/grafer-sektor.png)

- `labels` gir navn på sektorene.
- `autopct="%.0f %%"` skriver prosenten uten desimaler.

Matplotlib regner ut andelene selv. Tallene trenger ikke være prosent.

Øyet er dårlig til å sammenligne vinkler. Er delene nesten like store, eller har du mer enn fem-seks deler, er stolper bedre.

## Histogram

Har du mange målinger, kan du dele dem i intervaller og telle hvor mange som havner i hvert.

```python
# Fordelingen av 20 reisetider
import matplotlib.pyplot as plt

travelTimes = [5, 8, 12, 14, 15, 17, 18, 21, 22, 23, 24, 26, 28, 29, 31, 33, 35, 42, 47, 55]

plt.hist(travelTimes, bins=[0, 10, 20, 30, 40, 50, 60], edgecolor="black")
plt.title("Reisetid")
plt.xlabel("Minutter")
plt.ylabel("Antall personer")
plt.show()
```

`bins` er grensene mellom intervallene. `edgecolor` lager en strek rundt hver stolpe.

## Velg riktig diagram

| Du vil vise | Bruk |
|---|---|
| utvikling over tid | linjediagram |
| sammenheng mellom to målinger | punktdiagram |
| sammenligning av kategorier | stolpediagram |
| andeler av en helhet | sektordiagram |
| fordelingen av mange målinger | histogram |
