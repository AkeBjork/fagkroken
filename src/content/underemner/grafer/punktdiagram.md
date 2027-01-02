---
quiz:
    - type: flervalg
      tekst: Hva viser et punktdiagram best?
      valg: ['Om det er en sammenheng mellom to størrelser', 'Andeler av en helhet', 'Utviklingen til én verdi over tid', 'Navnene på kategoriene']
      riktig: 1
      hint: Hvert punkt har to målinger.
      forklaring: Ligger punktene langs en linje, er det ofte en sammenheng.
    - type: flervalg
      tekst: 'Hvilken funksjon lager et punktdiagram?'
      valg: ['`plt.scatter`', '`plt.plot`', '`plt.bar`', '`plt.pie`']
      riktig: 1
      hint: Det engelske ordet betyr å spre.
      forklaring: '`plt.scatter(x, y)` tegner bare punktene, uten linjer mellom.'
    - type: flervalg
      tekst: Issalg og antall drukningsulykker øker samtidig. Hva kan du si?
      valg: ['At det er en sammenheng, men ikke at is er årsaken', 'At is fører til ulykker', 'At ulykker fører til issalg', 'At tallene må være feil']
      riktig: 1
      hint: Hva skjer når det er varmt?
      forklaring: Varmt vær gir mer av begge deler. En sammenheng er ikke det samme som en årsak.
---

Et punktdiagram viser målinger med to tall hver. Det er godt egnet til å se om to ting henger sammen.

## Lage et punktdiagram

```python
# Høyde og skostørrelse for ti tenkte personer
import matplotlib.pyplot as plt

heights = [158, 162, 165, 168, 170, 173, 176, 180, 184, 190]
shoeSizes = [36, 37, 39, 38, 40, 41, 42, 42, 44, 46]

plt.scatter(heights, shoeSizes)
plt.title("Høyde og skostørrelse")
plt.xlabel("Høyde (cm)")
plt.ylabel("Skostørrelse")
plt.show()
```

![Punktdiagram med ti punkter som stiger mot høyre. Høye personer har større sko.](/eksempler/grafer-punkt.png)

Hvert punkt er én person. Her stiger punktene mot høyre: Jo høyere personen er, jo større er skoene.

## Hva ser du etter?

| Punktene | Betyr |
|---|---|
| stiger mot høyre | når den ene øker, øker den andre |
| synker mot høyre | når den ene øker, minker den andre |
| ligger spredt | ingen tydelig sammenheng |
| ett ligger langt unna | en målefeil eller noe uvanlig |

## Sammenheng er ikke årsak

At to ting følger hverandre, betyr ikke at den ene er grunnen til den andre. Salg av is og antall solbrente øker samtidig. Is gir ikke solbrenthet. Det er sola som står bak begge deler.

## To grupper i samme diagram

```python
# To grupper med hver sin form og farge
import matplotlib.pyplot as plt

plt.scatter([1, 2, 3, 4], [20, 32, 41, 55], marker="o", label="Med øving")
plt.scatter([1, 2, 3, 4], [18, 21, 24, 26], marker="^", label="Uten øving")
plt.title("Treff av 60 skudd")
plt.xlabel("Uke")
plt.ylabel("Treff")
plt.legend()
plt.show()
```

`marker` velger formen på punktene. Ulike former gjør diagrammet lesbart også uten farger.

## Linje eller punkter?

- **Linjediagram:** én verdi som endrer seg, med en rekkefølge på x-aksen.
- **Punktdiagram:** mange enkeltmålinger, uten at den ene følger etter den andre.
- **Begge deler:** `plt.plot(x, y, marker="o")` gir et linjediagram med punkter.
