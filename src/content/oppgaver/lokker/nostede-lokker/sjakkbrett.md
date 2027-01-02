---
tittel: Sjakkbrett
niva: middels
rekkefolge: 2
---

Et sjakkbrett har annenhver rute mørk og lys. Lag et brett med 4 rader og 8 kolonner, der `#` er en mørk rute og `.` er en lys rute. Ruten øverst til venstre skal være lys.

```text
.#.#.#.#
#.#.#.#.
.#.#.#.#
#.#.#.#.
```

## Hint

La radene og kolonnene telle fra 0. Legg sammen radnummeret og kolonnenummeret for noen ruter. Hva har alle de lyse rutene til felles?

`%` gir resten etter en divisjon. `(row + column) % 2` er 0 når summen er et partall.

## Løsning

### JavaScript

```js
// Tegner et sjakkbrett med 4 rader og 8 kolonner
for (let row = 0; row < 4; row++) {
    let line = "";
    for (let column = 0; column < 8; column++) {
        if ((row + column) % 2 === 0) {
            line += ".";
        } else {
            line += "#";
        }
    }
    console.log(line);
}
```

### Python

```python
# Tegner et sjakkbrett med 4 rader og 8 kolonner
for row in range(4):
    line = ""
    for column in range(8):
        if (row + column) % 2 == 0:
            line += "."
        else:
            line += "#"
    print(line)
```

### Utskrift

```text
.#.#.#.#
#.#.#.#.
.#.#.#.#
#.#.#.#.
```

Går du én rute til siden eller én rute ned, øker summen med 1. Da bytter den mellom partall og oddetall, og ruten bytter farge.
