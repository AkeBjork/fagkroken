---
tittel: Lag et brukernavn
niva: middels
rekkefolge: 2
---

Et system lager brukernavn av de tre første bokstavene i fornavnet og de tre første i etternavnet, med små bokstaver.

a) Lag brukernavnet for Maja Lunde.

b) Legg til årstallet 2027 til slutt.

c) Test med Bo Li. Hva skjer når etternavnet har færre enn tre bokstaver?

```text
majlun2027
```

## Hint

Hent ut en del av hver tekst, og skjøt delene sammen. Gjør om til små bokstaver til slutt.

## Løsning

### JavaScript

```js
// Lager et brukernavn av fornavn og etternavn
let firstName = "Maja";
let lastName = "Lunde";
let userName = (firstName.slice(0, 3) + lastName.slice(0, 3)).toLowerCase();
console.log(`${userName}2027`);
```

### Python

```python
# Lager et brukernavn av fornavn og etternavn
firstName = "Maja"
lastName = "Lunde"
userName = (firstName[0:3] + lastName[0:3]).lower()
print(f"{userName}2027")
```

### Utskrift

```text
majlun2027
```

Bo Li blir `boli2027`. Koden henter så mange tegn som finnes, og gir ingen feil. To personer kan likevel få samme brukernavn, så et ekte system må sjekke om navnet er i bruk.
