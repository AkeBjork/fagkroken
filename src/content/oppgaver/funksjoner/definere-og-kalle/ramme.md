---
tittel: En ramme rundt teksten
niva: grunnleggende
rekkefolge: 1
---

a) Lag en funksjon som skriver ut en linje med stjerner.

b) Bruk den til å lage en ramme over og under teksten «VELKOMMEN».

c) Endre funksjonen så linjen blir lengre. Hvor mange steder måtte du endre?

```text
*************
  VELKOMMEN
*************
```

## Hint

Funksjonen trenger bare én linje med kode. Den skal kalles to ganger.

## Løsning

### JavaScript

```js
// Skriver ut en linje med stjerner
function showLine() {
    console.log("*************");
}

showLine();
console.log("  VELKOMMEN");
showLine();
```

### Python

```python
# Skriver ut en linje med stjerner
def showLine():
    print("*************")

showLine()
print("  VELKOMMEN")
showLine()
```

### Utskrift

```text
*************
  VELKOMMEN
*************
```

Du trenger bare å endre ett sted, selv om linjen skrives ut to ganger.
