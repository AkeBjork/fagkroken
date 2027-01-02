---
quiz:
    - type: flervalg
      tekst: 'Hvor må `plt.savefig(…)` stå?'
      valg: ['Før `plt.show()`', 'Etter `plt.show()`', 'Øverst i filen', 'Det spiller ingen rolle']
      riktig: 1
      hint: Hva skjer med figuren når vinduet lukkes?
      forklaring: Etter `plt.show()` er figuren tømt, og da blir bildet hvitt.
    - type: flervalg
      tekst: Et stolpediagram har en y-akse som starter på 95. Hva er problemet?
      valg: [Små forskjeller ser store ut, Stolpene blir for korte, Diagrammet kan ikke lagres, Fargene forsvinner]
      riktig: 1
      hint: Sammenlign en stolpe på 96 med en på 98.
      forklaring: Stolpen på 98 ser tre ganger så høy ut, selv om forskjellen er liten.
    - type: flervalg
      tekst: 'Hva gjør `linestyle="--"`?'
      valg: [Lager en stiplet linje, Sletter linjen, Gjør linjen tykkere, Lager to linjer]
      riktig: 1
      hint: Tegnene ligner på det du får.
      forklaring: 'De vanligste stilene er `"-"` (hel), `"--"` (stiplet) og `":"` (prikket).'
---

Et godt diagram er lett å lese og gir et riktig bilde av tallene. Farger, akser og rutenett kan endres.

## Utseendet på linjer

```python
# Farge, strek, tykkelse og punkter
import matplotlib.pyplot as plt

weeks = [1, 2, 3, 4, 5]
distances = [4, 6, 5, 8, 10]

plt.plot(weeks, distances, color="darkgreen", linestyle="--", linewidth=2, marker="o")
plt.title("Løpte kilometer")
plt.xlabel("Uke")
plt.ylabel("Kilometer")
plt.grid()
plt.ylim(0, 12)
plt.xticks(weeks)
plt.show()
```

![Grønn, stiplet linje med punkter og rutenett. Distansen øker fra 4 til 10 kilometer på fem uker.](/eksempler/grafer-tilpasset.png)

| Kode | Gjør |
|---|---|
| `color="darkgreen"` | farge, med navn eller kode som `"#1d2f5f"` |
| `linestyle="--"` | stiplet strek |
| `linewidth=2` | tykkelsen på streken |
| `plt.grid()` | rutenett |
| `plt.ylim(0, 12)` | hvor y-aksen starter og slutter |
| `plt.xticks(weeks)` | hvilke tall som vises på x-aksen |

## Størrelse

`plt.figure(figsize=(8, 4))` gir et bredere diagram. Den må stå før du tegner.

## Lagre som bilde

```python
# Lagrer diagrammet ved siden av programmet
from pathlib import Path
import matplotlib.pyplot as plt

FOLDER = Path(__file__).resolve().parent

plt.bar(["A", "B", "C"], [3, 7, 5])
plt.title("Antall svar")
plt.savefig(FOLDER / "svar.png", dpi=200)
plt.show()
```

`plt.savefig` må stå før `plt.show()`. `dpi` bestemmer hvor skarpt bildet blir. Les mer om `Path` i [Filstier med Path](../../filer/filstier/).

## Flere diagrammer i samme figur

`plt.subplot(rader, kolonner, nummer)` velger hvilken rute du tegner i.

```python
# To diagrammer ved siden av hverandre
import matplotlib.pyplot as plt

plt.figure(figsize=(8, 4))
plt.subplot(1, 2, 1)
plt.bar(["A", "B"], [3, 7])
plt.title("Før")
plt.subplot(1, 2, 2)
plt.bar(["A", "B"], [6, 8])
plt.title("Etter")
plt.tight_layout()
plt.show()
```

`plt.tight_layout()` passer på at tekstene ikke overlapper. Har du to diagrammer som skal sammenlignes, bør de ha samme y-akse.

## Diagrammer som lurer leseren

- Y-aksen starter ikke på 0 i et stolpediagram.
- Aksene mangler tekst eller enhet.
- Bare den perioden som passer budskapet, er tatt med.
- To diagrammer har ulike akser.

Sjekk dette både når du lager og når du leser diagrammer.
