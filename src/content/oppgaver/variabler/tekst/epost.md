---
tittel: Del opp en e-postadresse
niva: utfordring
rekkefolge: 3
---

Du har adressen `ola.hansen@eksempel.no`.

a) Finn plassen til `@`.

b) Hent ut det som står foran, og det som står etter.

c) Skriv ut navnet med stor forbokstav i fornavn og etternavn, uten punktum.

```text
Ola Hansen
eksempel.no
```

## Hint

Når du vet plassen til `@`, kan du hente alt foran og alt etter. Hvilken indeks starter delen etter `@` på?

Punktumet kan du finne på samme måte.

### JavaScript

`text.slice(5)` med bare ett tall gir alt fra plass 5 og ut.

### Python

`text[5:]` uten sluttall gir alt fra plass 5 og ut.

## Løsning 1

### JavaScript

```js
// Deler en e-postadresse i navn og domene
let email = "ola.hansen@eksempel.no";
let atIndex = email.indexOf("@");
let userName = email.slice(0, atIndex);
let domain = email.slice(atIndex + 1);

let dotIndex = userName.indexOf(".");
let firstName = userName[0].toUpperCase() + userName.slice(1, dotIndex);
let lastName = userName[dotIndex + 1].toUpperCase() + userName.slice(dotIndex + 2);
console.log(`${firstName} ${lastName}`);
console.log(domain);
```

### Python

```python
# Deler en e-postadresse i navn og domene
email = "ola.hansen@eksempel.no"
atIndex = email.find("@")
userName = email[:atIndex]
domain = email[atIndex + 1:]

dotIndex = userName.find(".")
firstName = userName[:dotIndex].capitalize()
lastName = userName[dotIndex + 1:].capitalize()
print(f"{firstName} {lastName}")
print(domain)
```

### Utskrift

```text
Ola Hansen
eksempel.no
```

## Løsning 2

`split` deler en tekst i en liste ved et bestemt tegn. Da slipper du å finne plassene selv.

### JavaScript

```js
// Deler adressen med split
let email = "ola.hansen@eksempel.no";
let parts = email.split("@");
let names = parts[0].split(".");
console.log(names[0]);
console.log(names[1]);
console.log(parts[1]);
```

### Python

```python
# Deler adressen med split
email = "ola.hansen@eksempel.no"
parts = email.split("@")
names = parts[0].split(".")
print(names[0])
print(names[1])
print(parts[1])
```

### Utskrift

```text
ola
hansen
eksempel.no
```
