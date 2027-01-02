---
tittel: Primtall
niva: utfordring
rekkefolge: 3
---

Et primtall er et helt tall større enn 1 som bare kan deles på 1 og seg selv.

a) Lag et program som sjekker om 29 er et primtall. Prøv å dele på alle tallene fra 2 og oppover, og stopp når en divisjon går opp.

b) Utvid programmet, så det skriver ut alle primtallene fra 2 til 30 på én linje.

```text
2 3 5 7 11 13 17 19 23 29
```

## Hint

I oppgave b trenger du en nøstet løkke. Den ytre går gjennom tallene fra 2 til 30. Den indre prøver å dele tallet.

Anta at tallet er et primtall før den indre løkka starter. Finner du en divisjon som går opp, var det feil.

## Løsning

### JavaScript

```js
// Finner primtallene fra 2 til 30
let line = "";
for (let number = 2; number <= 30; number++) {
    let isPrime = true;
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        line += `${number} `;
    }
}
console.log(line.trim());
```

### Python

```python
# Finner primtallene fra 2 til 30
line = ""
for number in range(2, 31):
    isPrime = True
    for i in range(2, number):
        if number % i == 0:
            isPrime = False
            break
    if isPrime:
        line += f"{number} "
print(line.strip())
```

### Utskrift

```text
2 3 5 7 11 13 17 19 23 29
```

`break` sparer mye arbeid: tallet 30 er avgjort etter én divisjon. Går ingen divisjon opp før `i * i` er større enn tallet, kan du stoppe da også. Hvorfor?
