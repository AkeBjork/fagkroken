---
tittel: Rydd opp i koden
niva: grunnleggende
rekkefolge: 1
---

Denne koden virker, men den er vanskelig å forstå:

### JavaScript

```js
let a = 25;
let b = 400;
let c = a / 100 * b;
console.log(c);
```

### Python

```python
a = 25
b = 400
c = a / 100 * b
print(c)
```

### Oppgaven

a) Forklar hva koden regner ut.

b) Skriv den om til en funksjon med gode navn og en kommentar.

c) Bruk funksjonen til å finne 12 % av 950.

```text
25 % av 400 er 100
12 % av 950 er 114
```

## Hint

Hva heter tallene i et prosentregnestykke? Bruk de ordene som navn.

## Løsning

### JavaScript

```js
// Regner ut en prosentdel av et beløp
function getPercentage(percent, amount) {
    return percent * amount / 100;
}

console.log(`25 % av 400 er ${getPercentage(25, 400)}`);
console.log(`12 % av 950 er ${getPercentage(12, 950)}`);
```

### Python

```python
# Regner ut en prosentdel av et beløp
def getPercentage(percent, amount):
    return percent * amount / 100

print(f"25 % av 400 er {getPercentage(25, 400):.0f}")
print(f"12 % av 950 er {getPercentage(12, 950):.0f}")
```

### Utskrift

```text
25 % av 400 er 100
12 % av 950 er 114
```
