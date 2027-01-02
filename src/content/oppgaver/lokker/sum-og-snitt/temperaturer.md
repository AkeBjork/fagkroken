---
tittel: Temperaturer gjennom uka
niva: utfordring
rekkefolge: 3
---

Her er temperaturen klokka 12 hver dag i en uke:

```text
4, 7, -2, 0, 5, 9, -2
```

a) Lagre temperaturene i en liste, og regn ut gjennomsnittet med en løkke.

b) Finn den høyeste temperaturen i samme løkke, uten å bruke en ferdig funksjon.

c) Tell hvor mange dager det var varmere enn gjennomsnittet.

```text
Snitt: 3.0
Høyeste: 9
Dager over snittet: 4
```

## Hint

Den høyeste verdien så langt må starte på en av temperaturene, for eksempel den første. Starter den på 0, blir svaret feil når alle dagene er kuldegrader.

Oppgave c trenger en egen løkke. Hvorfor kan den ikke løses i den første?

### JavaScript

`toFixed(1)` viser et tall med én desimal.

### Python

`:.1f` i en f-streng viser et tall med én desimal.

## Løsning

### JavaScript

```js
// Snitt, høyeste og antall dager over snittet
let temperatures = [4, 7, -2, 0, 5, 9, -2];
let total = 0;
let highest = temperatures[0];
for (let i = 0; i < temperatures.length; i++) {
    total += temperatures[i];
    if (temperatures[i] > highest) {
        highest = temperatures[i];
    }
}
let average = total / temperatures.length;

let count = 0;
for (let i = 0; i < temperatures.length; i++) {
    if (temperatures[i] > average) {
        count++;
    }
}
console.log(`Snitt: ${average.toFixed(1)}`);
console.log(`Høyeste: ${highest}`);
console.log(`Dager over snittet: ${count}`);
```

### Python

```python
# Snitt, høyeste og antall dager over snittet
temperatures = [4, 7, -2, 0, 5, 9, -2]
total = 0
highest = temperatures[0]
for temperature in temperatures:
    total += temperature
    if temperature > highest:
        highest = temperature
average = total / len(temperatures)

count = 0
for temperature in temperatures:
    if temperature > average:
        count += 1
print(f"Snitt: {average:.1f}")
print(f"Høyeste: {highest}")
print(f"Dager over snittet: {count}")
```

### Utskrift

```text
Snitt: 3.0
Høyeste: 9
Dager over snittet: 4
```

Snittet er ikke kjent før den første løkka er ferdig. Derfor må dagene telles i en løkke nummer to.
