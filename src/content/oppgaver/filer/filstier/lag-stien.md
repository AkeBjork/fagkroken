---
tittel: Lag riktig sti
niva: grunnleggende
rekkefolge: 1
---

Et prosjekt ser slik ut:

```text
quiz/
    quiz.py
    data/
        sporsmal.csv
    lyd/
        riktig.wav
```

Koden står i `quiz.py`.

a) Lag en konstant for prosjektmappen.

b) Lag stien til `sporsmal.csv` og til `riktig.wav`.

c) Skriv ut navnet på filene og mappen de ligger i.

## Hint

Du kan bruke `/` flere ganger på samme linje. `parent.name` er navnet på mappen.

## Løsning

```python
# Stier til to filer i hver sin mappe
from pathlib import Path

FOLDER = Path(__file__).resolve().parent
QUESTION_FILE = FOLDER / "data" / "sporsmal.csv"
SOUND_FILE = FOLDER / "lyd" / "riktig.wav"

for path in [QUESTION_FILE, SOUND_FILE]:
    print(path.name, "ligger i", path.parent.name)
```

```text
sporsmal.csv ligger i data
riktig.wav ligger i lyd
```
