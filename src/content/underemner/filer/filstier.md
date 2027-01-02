---
quiz:
    - type: flervalg
      tekst: 'Hva er `Path(__file__).resolve().parent`?'
      valg: [Mappen der programmet ligger, Mappen der Python er installert, Skrivebordet, Navnet på programmet]
      riktig: 1
      hint: '`__file__` er selve programfilen, og «parent» betyr forelder.'
      forklaring: Mappen over filen er «forelderen» til filen.
    - type: flervalg
      tekst: 'Programmet virker når du kjører det, men ikke på maskinen til læreren. Stien er `"C:/Users/meg/data.csv"`. Hva er galt?'
      valg: [Stien finnes bare på din maskin, Filen er for stor, Læreren mangler Python, CSV-filer kan ikke deles]
      riktig: 1
      hint: Hva heter brukeren på den andre maskinen?
      forklaring: Bruk en sti som starter i mappen til programmet, og legg filen der.
    - type: flervalg
      tekst: 'Hva gjør `/` i `FOLDER / "data.csv"` når `FOLDER` er en `Path`?'
      valg: [Setter sammen mappe og filnavn, Deler to tall, Går én mappe opp, Lager en ny fil]
      riktig: 1
      hint: Ser det ut som en sti?
      forklaring: '`Path` bruker skråstrek til å bygge stier. Det virker likt på Windows og Mac.'
---

En filsti forteller hvor en fil ligger. Med `Path` finner programmet filene sine på alle maskiner.

## Problemet

`open("data.csv")` leter i den mappen programmet ble **startet fra**. Det er ikke alltid mappen der programmet ligger. Derfor kan det virke den ene dagen og gi `FileNotFoundError` den neste.

## Løsningen

```python
# Lager stien ut fra hvor programmet ligger
from pathlib import Path

FOLDER = Path(__file__).resolve().parent
FILE = FOLDER / "data.csv"
print(FILE.name)
```

```text
data.csv
```

- `__file__` er programmet selv.
- `resolve()` gir hele stien.
- `parent` er mappen filen ligger i.
- `/` setter sammen mappe og filnavn.

## Egen mappe til filene

Legg bilder, lyder og data i en egen mappe, for eksempel `src`:

```text
mitt_prosjekt/
    spill.py
    src/
        ball.png
        data.csv
```

```python
# SRC er mappen src ved siden av programmet
from pathlib import Path

SRC = Path(__file__).resolve().parent / "src"
print((SRC / "ball.png").name)
print(SRC.name)
```

```text
ball.png
src
```

Da kan hele prosjektmappen flyttes eller leveres som en zip-fil, og alt virker fortsatt.

## Nyttige ting Path kan gjøre

| Kode | Gir |
|---|---|
| `FILE.name` | filnavnet |
| `FILE.stem` | filnavnet uten endelse |
| `FILE.suffix` | endelsen, for eksempel `.csv` |
| `FILE.exists()` | `True` hvis filen finnes |
| `FOLDER.glob("*.csv")` | alle CSV-filer i mappen |

## Ikke bruk hele stien

`"C:/Users/…"` finnes bare på din maskin. Den kan også vise navnet ditt til den som leser koden.

Skriver du likevel en Windows-sti, må du bruke `/`. Tegnet `\` har en egen betydning i tekst, for eksempel i `\n`.

## Finner ikke filen?

1. Skriv ut stien: `print(FILE)`. Ligger filen der?
2. Sjekk `FILE.exists()`.
3. Er endelsen riktig? Windows kan skjule den, så `data.csv` egentlig heter `data.csv.txt`.
4. Har du åpnet hele mappen i VS Code, og er filen lagret?
