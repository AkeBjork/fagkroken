---
tittel: Et rutenett av tegn
niva: grunnleggende
rekkefolge: 1
---

Lag et rutenett med 3 rader og 5 kolonner, der hver rute er tegnet `#`.

a) Lag en ytre løkke som går én runde per rad.

b) Lag en indre løkke som legger til ett tegn per kolonne.

c) Lagre antall rader og kolonner i variabler, så størrelsen er lett å endre.

```text
#####
#####
#####
```

## Hint

Lag en tom tekst i starten av hver runde i den ytre løkka. Skriv den ut når den indre løkka er ferdig.

## Løsning

### JavaScript

```js
// Skriver ut et rutenett av tegn
let rowCount = 3;
let columnCount = 5;
for (let row = 1; row <= rowCount; row++) {
    let line = "";
    for (let column = 1; column <= columnCount; column++) {
        line += "#";
    }
    console.log(line);
}
```

### Python

```python
# Skriver ut et rutenett av tegn
rowCount = 3
columnCount = 5
for row in range(rowCount):
    line = ""
    for column in range(columnCount):
        line += "#"
    print(line)
```

### Utskrift

```text
#####
#####
#####
```
