---
tittel: Skuddår
niva: utfordring
rekkefolge: 3
---

Et år er et skuddår når det kan deles på 4. Unntaket er hele hundreår, som 1900. De er bare skuddår når de også kan deles på 400, som 2000.

a) Skriv regelen som én betingelse med logiske operatorer.

b) Test årene 2024, 1900, 2000 og 2027 i en løkke.

```text
2024: skuddår
1900: ikke skuddår
2000: skuddår
2027: ikke skuddår
```

## Hint

Et tall kan deles på 4 når resten er 0. Det finnes to måter å være skuddår på: enten kan året deles på 400, eller så kan det deles på 4 og ikke på 100.

## Løsning

### JavaScript

```js
// Sjekker hvilke år som er skuddår
let years = [2024, 1900, 2000, 2027];
for (let i = 0; i < years.length; i++) {
    let year = years[i];
    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        console.log(`${year}: skuddår`);
    } else {
        console.log(`${year}: ikke skuddår`);
    }
}
```

### Python

```python
# Sjekker hvilke år som er skuddår
years = [2024, 1900, 2000, 2027]
for year in years:
    if year % 400 == 0 or (year % 4 == 0 and year % 100 != 0):
        print(f"{year}: skuddår")
    else:
        print(f"{year}: ikke skuddår")
```

### Utskrift

```text
2024: skuddår
1900: ikke skuddår
2000: skuddår
2027: ikke skuddår
```
