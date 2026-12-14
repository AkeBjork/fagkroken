---
tittel: 'Utfordring: trekant av stjerner'
niva: utfordring
rekkefolge: 3
---

Lag et program som skriver ut en trekant med 5 rader. Rad 1 har én stjerne, rad 2 har to, og så videre. Lagre antall rader i en variabel.

```text
*
**
***
****
*****
```

## Hint

Lag en tom tekst før løkka. I hver runde legger du til én stjerne med `line += "*"` og skriver ut teksten.

## Løsning 1

Teksten blir én stjerne lengre i hver runde.

### JavaScript

```js
// Trekant av stjerner
let rowCount = 5;
let line = "";
for (let number = 1; number <= rowCount; number++) {
    line += "*";
    console.log(line);
}
```

### Python

```python
# Trekant av stjerner
rowCount = 5
line = ""
for number in range(1, rowCount + 1):
    line += "*"
    print(line)
```

Utskrift:

```text
*
**
***
****
*****
```

## Løsning 2

Her gjentas teksten i stedet for at den bygges opp. Dette er ikke gjennomgått i timene, men det er kort å skrive:

- JavaScript: `"*".repeat(3)` gir `***`. Tallet i parentesen sier hvor mange ganger teksten foran punktumet skal gjentas.
- Python: `"*" * 3` gir `***`. Tekst ganget med et tall gjentas så mange ganger.

I løkka er tallet `number`, så rad 1 får én stjerne, rad 2 får to, og så videre.

### JavaScript

```js
// Trekant av stjerner
let rowCount = 5;
for (let number = 1; number <= rowCount; number++) {
    console.log("*".repeat(number));
}
```

### Python

```python
# Trekant av stjerner
rowCount = 5
for number in range(1, rowCount + 1):
    print("*" * number)
```

Utskrift:

```text
*
**
***
****
*****
```
