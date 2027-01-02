---
tittel: Reisemål
niva: grunnleggende
rekkefolge: 1
---

a) Lag en liste med fem steder du har lyst til å reise til.

b) Skriv ut det første stedet, det siste stedet og antallet.

c) Bytt ut det tredje stedet med et annet, og skriv det ut.

```text
Roma
Tokyo
5
Kairo
```

## Hint

Det tredje stedet har ikke indeks 3.

## Løsning

### JavaScript

```js
// Henter og endrer reisemål
let places = ["Roma", "Paris", "Bergen", "Lima", "Tokyo"];
console.log(places[0]);
console.log(places[places.length - 1]);
console.log(places.length);
places[2] = "Kairo";
console.log(places[2]);
```

### Python

```python
# Henter og endrer reisemål
places = ["Roma", "Paris", "Bergen", "Lima", "Tokyo"]
print(places[0])
print(places[-1])
print(len(places))
places[2] = "Kairo"
print(places[2])
```

### Utskrift

```text
Roma
Tokyo
5
Kairo
```
