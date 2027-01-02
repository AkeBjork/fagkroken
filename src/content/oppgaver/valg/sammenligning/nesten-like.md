---
tittel: Nesten like tall
niva: utfordring
rekkefolge: 3
---

Et program skal sjekke om 0,1 + 0,2 er lik 0,3.

a) Test med den vanlige likhetsoperatoren. Hva blir svaret?

b) Skriv ut summen, og forklar hva som skjer.

c) Lag en sjekk som regner to tall som like når forskjellen er mindre enn 0,0001.

```text
Like nok
```

## Hint

Finn forskjellen ved å trekke det ene tallet fra det andre. Den kan bli negativ, så du trenger avstanden uten fortegn.

### JavaScript

`Math.abs(x)` gir tallet uten fortegn.

### Python

`abs(x)` gir tallet uten fortegn.

## Løsning

Svaret i a er usant. Summen blir 0.30000000000000004, fordi desimaltall ikke kan lagres helt nøyaktig.

### JavaScript

```js
// Sammenligner desimaltall med en liten feilmargin
let total = 0.1 + 0.2;
if (Math.abs(total - 0.3) < 0.0001) {
    console.log("Like nok");
} else {
    console.log("Ulike");
}
```

### Python

```python
# Sammenligner desimaltall med en liten feilmargin
total = 0.1 + 0.2
if abs(total - 0.3) < 0.0001:
    print("Like nok")
else:
    print("Ulike")
```

### Utskrift

```text
Like nok
```

Det samme gjelder i spill og målinger: spør om tallene er nær nok hverandre, ikke om de er helt like.
