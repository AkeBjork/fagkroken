---
tittel: 'Oppgave 3: Besøk i biblioteket'
niva: middels
rekkefolge: 3
---

Filen `bibliotek.csv` viser antall besøk i tusen ved fem filialer:

```text
filial,2022,2023,2024,2025
Sentrum,120,128,131,140
Havna,45,43,40,36
Dalen,30,36,41,48
Øvre,22,22,23,23
Skogen,16,15,18,20
```

a) Skriv ut en tabell med filial, besøk i 2022 og i 2025, og endringen i prosent med én desimal.

b) Sorter tabellen etter endringen, med den største først.

c) Vis utviklingen for de tre med størst endring i et linjediagram.

d) Nevn én ting tallene **ikke** kan fortelle.

## Hint

Endring i prosent er (ny - gammel) / gammel · 100.

Lagre hver filial som en ordbok eller et objekt. Sorter med en funksjon som henter endringen.

`f"{text:<10}"` fyller ut med mellomrom til 10 tegn, og `f"{number:>8.1f}"` høyrejusterer med én desimal.

## Løsning

```python
# Leser besøkstall, sorterer etter endring og viser de tre øverste
import csv
from pathlib import Path
import matplotlib.pyplot as plt

FILE = Path(__file__).resolve().parent / "bibliotek.csv"


class Branch:
    def __init__(self, name: str, visits: list) -> None:
        self.name = name
        self.visits = visits

    def getChange(self) -> float:
        return (self.visits[-1] - self.visits[0]) / self.visits[0] * 100


def getBranchChange(branch: Branch) -> float:
    return branch.getChange()


branches = []
with open(FILE, encoding="utf-8-sig") as file:
    reader = csv.reader(file)
    years = next(reader)[1:]
    for row in reader:
        visits = []
        for text in row[1:]:
            visits.append(int(text))
        branches.append(Branch(row[0], visits))

branches.sort(key=getBranchChange, reverse=True)

print(f"{'Filial':<10}{'2022':>6}{'2025':>6}{'Endring':>10}")
for branch in branches:
    print(f"{branch.name:<10}{branch.visits[0]:>6}{branch.visits[-1]:>6}{branch.getChange():>8.1f} %")

for branch in branches[:3]:
    plt.plot(years, branch.visits, marker="o", label=branch.name)
plt.title("Besøk ved de tre filialene med størst vekst")
plt.xlabel("År")
plt.ylabel("Besøk (tusen)")
plt.ylim(bottom=0)
plt.legend()
plt.show()
```

```text
Filial      2022  2025   Endring
Dalen         30    48    60.0 %
Skogen        16    20    25.0 %
Sentrum      120   140    16.7 %
Øvre          22    23     4.5 %
Havna         45    36   -20.0 %
```

d) For eksempel hvorfor Havna har færre besøk. Det kan være ombygging, kortere åpningstid eller at flere låner digitalt. Tallene viser heller ikke hvor mange ulike personer som kom.
