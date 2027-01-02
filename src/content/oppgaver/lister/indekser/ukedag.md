---
tittel: Nummer til ukedag
niva: middels
rekkefolge: 2
---

a) Lag en liste med de sju ukedagene.

b) Lag en variabel med et tall fra 1 til 7. Skriv ut dagen som hører til, der 1 er mandag.

c) Skriv ut en melding når tallet ikke er fra 1 til 7.

d) Hvor mange linjer ville du trengt uten liste?

```text
Dag 3 er onsdag.
```

## Hint

Brukeren teller fra 1, men lista teller fra 0. Hva må du trekke fra?

## Løsning

### JavaScript

```js
// Finner ukedagen som hører til et tall
let days = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"];
let number = 3;
if (number >= 1 && number <= 7) {
    console.log(`Dag ${number} er ${days[number - 1]}.`);
} else {
    console.log("Tallet må være fra 1 til 7.");
}
```

### Python

```python
# Finner ukedagen som hører til et tall
days = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"]
number = 3
if number >= 1 and number <= 7:
    print(f"Dag {number} er {days[number - 1]}.")
else:
    print("Tallet må være fra 1 til 7.")
```

### Utskrift

```text
Dag 3 er onsdag.
```

Uten liste trengs en gren for hver dag.
