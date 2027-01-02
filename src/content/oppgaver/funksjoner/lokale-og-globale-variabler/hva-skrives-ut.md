---
tittel: To variabler, samme navn
niva: grunnleggende
rekkefolge: 1
---

Les koden, og skriv ned hva du tror blir skrevet ut, før du kjører den.

### JavaScript

```js
let animal = "hund";

function showAnimal() {
    let animal = "katt";
    console.log(animal);
}

console.log(animal);
showAnimal();
console.log(animal);
```

### Python

```python
animal = "hund"

def showAnimal():
    animal = "katt"
    print(animal)

print(animal)
showAnimal()
print(animal)
```

### Oppgaven

a) Hva skrives ut?

b) Hvilken variabel er lokal, og hvilken er global?

c) Endre funksjonen så den får dyret som parameter. Kall den med «fisk».

## Hint

Gå linje for linje, og start på den første linjen som ikke er en del av funksjonen.

## Løsning

```text
hund
katt
hund
```

Variabelen inne i funksjonen er lokal. Den globale blir aldri endret.

### JavaScript

```js
// Får dyret som parameter
function showAnimal(animal) {
    console.log(animal);
}

showAnimal("fisk");
```

### Python

```python
# Får dyret som parameter
def showAnimal(animal):
    print(animal)

showAnimal("fisk")
```
