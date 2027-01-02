---
quiz:
    - type: flervalg
      tekst: Når passer et linjediagram?
      valg: ['Når du vil vise utvikling over tid', 'Når du vil vise andeler av en helhet', 'Når du har én verdi', 'Når kategoriene ikke har noen rekkefølge']
      riktig: 1
      hint: Hva forteller streken mellom to punkter?
      forklaring: Linjen viser at verdien endrer seg fra det ene punktet til det neste, for eksempel fra måned til måned.
    - type: flervalg
      tekst: 'Hva gjør `plt.show()`?'
      valg: [Viser diagrammet, Lagrer diagrammet, Sletter diagrammet, Installerer matplotlib]
      riktig: 1
      hint: Hva skjer hvis du glemmer den?
      forklaring: Alt foran den linjen bygger opp diagrammet. Uten `plt.show()` ser du ingenting.
    - type: flervalg
      tekst: 'Du får feilen «x and y must have same first dimension». Hva er galt?'
      valg: [Listene er ikke like lange, Listene er sortert, Diagrammet mangler tittel, Fargen finnes ikke]
      riktig: 1
      hint: Hvert punkt trenger både en x-verdi og en y-verdi.
      forklaring: Det må være like mange tall i begge listene.
---

Med biblioteket matplotlib kan Python tegne diagrammer. Et linjediagram viser hvordan noe utvikler seg.

## Installer matplotlib

Skriv dette i terminalen i VS Code:

```text
python -m pip install matplotlib
```

Virker ikke `python`, kan du prøve `py` på Windows eller `python3` på Mac. Det gjøres bare én gang.

## Det første diagrammet

```python
# Temperaturen i løpet av et halvt år
import matplotlib.pyplot as plt

months = ["jan", "feb", "mar", "apr", "mai", "jun"]
temperatures = [-4, -3, 1, 6, 12, 16]

plt.plot(months, temperatures, marker="o")
plt.title("Gjennomsnittstemperatur")
plt.xlabel("Måned")
plt.ylabel("Grader")
plt.show()
```

![Linjediagram med punkter. Temperaturen stiger fra minus 4 grader i januar til 16 grader i juni.](/eksempler/grafer-linje.png)

| Kode | Gjør |
|---|---|
| `plt.plot(x, y)` | trekker en linje mellom punktene |
| `marker="o"` | viser punktene |
| `plt.title(…)` | tittel |
| `plt.xlabel(…)`, `plt.ylabel(…)` | tekst på aksene |
| `plt.show()` | viser diagrammet |

Den første listen er verdiene på x-aksen, og den andre er verdiene på y-aksen. De må være like lange.

Ta alltid med tittel og tekst på aksene. Skriv også enheten, så leseren vet hva tallene betyr.

## Flere linjer

Kall `plt.plot` én gang for hver linje. `label` gir linjen et navn, og `plt.legend()` viser navnene.

```python
# To byer i samme diagram
import matplotlib.pyplot as plt

months = ["jan", "feb", "mar", "apr", "mai", "jun"]
coast = [2, 2, 4, 7, 11, 13]
inland = [-8, -6, 0, 6, 12, 16]

plt.plot(months, coast, marker="o", label="Kysten")
plt.plot(months, inland, marker="s", linestyle="--", label="Innlandet")
plt.title("Temperatur på to steder")
plt.ylabel("Grader")
plt.legend()
plt.show()
```

![Linjediagram med to linjer. Innlandet er kaldest i januar og varmest i juni.](/eksempler/grafer-to-linjer.png)

Bruk ulike punkter eller stiplet strek i tillegg til farge. Da kan alle se forskjell på linjene.

## Tegne en funksjon

En graf av en matematisk funksjon er også et linjediagram, med mange punkter tett sammen.

```python
# Tegner f(x) = x² - 4 fra -5 til 5
import matplotlib.pyplot as plt

def getY(x):
    return x ** 2 - 4

xValues = []
yValues = []
for i in range(101):
    xValue = -5 + i * 0.1
    xValues.append(xValue)
    yValues.append(getY(xValue))

plt.plot(xValues, yValues)
plt.title("f(x) = x² - 4")
plt.grid()
plt.show()
```

Flere punkter gir en jevnere kurve. Prøv med bare 11 punkter for å se forskjellen.
