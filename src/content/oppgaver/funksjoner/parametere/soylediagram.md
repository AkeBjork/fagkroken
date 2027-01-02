---
tittel: Søylediagram av tekst
niva: utfordring
rekkefolge: 3
---

Lag en funksjon som tegner et diagram med tekst. Den får en liste med navn, en liste med verdier og hvor mye hver firkant skal være verdt.

a) Lag funksjonen. Den siste parameteren skal ha standardverdien 1.

b) Navnene skal stå under hverandre med lik bredde, uansett hvor lange de er.

c) Test med kaffe 40, te 25 og kakao 10, der hver firkant er verdt 5.

```text
kaffe ######## 40
te    ##### 25
kakao ## 10
```

## Hint

Finn lengden på det lengste navnet først. Fyll på med mellomrom til alle er like lange.

### JavaScript

`padEnd(8)` fyller på med mellomrom til teksten har 8 tegn.

### Python

`f"{name:<8}"` fyller på med mellomrom til teksten har 8 tegn. Bredden kan også være en variabel: `f"{name:<{width}}"`.

## Løsning

### JavaScript

```js
// Tegner et liggende søylediagram med tekst
function showChart(names, values, unit = 1) {
    let width = 0;
    for (let i = 0; i < names.length; i++) {
        if (names[i].length > width) {
            width = names[i].length;
        }
    }
    for (let i = 0; i < names.length; i++) {
        let bar = "#".repeat(Math.floor(values[i] / unit));
        console.log(`${names[i].padEnd(width)} ${bar} ${values[i]}`);
    }
}

showChart(["kaffe", "te", "kakao"], [40, 25, 10], 5);
```

### Python

```python
# Tegner et liggende søylediagram med tekst
def showChart(names, values, unit=1):
    width = 0
    for name in names:
        if len(name) > width:
            width = len(name)
    for i in range(len(names)):
        bar = "#" * (values[i] // unit)
        print(f"{names[i]:<{width}} {bar} {values[i]}")

showChart(["kaffe", "te", "kakao"], [40, 25, 10], 5)
```

### Utskrift

```text
kaffe ######## 40
te    ##### 25
kakao ## 10
```
