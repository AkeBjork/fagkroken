---
tittel: Hvilken datatype?
niva: grunnleggende
rekkefolge: 1
---

Et program skal lagre dette om en bil: modellen, antall seter, prisen på drivstoff per liter og om bilen er elektrisk.

a) Hvilken datatype passer til hver verdi?

b) Lag en variabel for hver, og gi dem passende verdier.

c) Skriv ut datatypen til hver variabel.

## Hint

### JavaScript

`typeof` foran en variabel gir datatypen.

### Python

`type()` gir datatypen til det som står i parentesen.

## Løsning

### JavaScript

```js
// Fire verdier om en bil, med datatypene
let model = "Kombi";
let seatCount = 5;
let fuelPrice = 21.9;
let isElectric = false;
console.log(typeof model);
console.log(typeof seatCount);
console.log(typeof fuelPrice);
console.log(typeof isElectric);
```

```text
string
number
number
boolean
```

Heltall og desimaltall har samme datatype, `number`.

### Python

```python
# Fire verdier om en bil, med datatypene
model = "Kombi"
seatCount = 5
fuelPrice = 21.9
isElectric = False
print(type(model))
print(type(seatCount))
print(type(fuelPrice))
print(type(isElectric))
```

```text
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```
