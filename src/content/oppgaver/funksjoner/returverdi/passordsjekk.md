---
tittel: Hvor godt er passordet?
niva: utfordring
rekkefolge: 3
---

Lag et program som vurderer et passord. Del jobben i små funksjoner.

a) Lag `hasDigit`, som returnerer sant når teksten har minst ett siffer.

b) Lag `getStrength`, som returnerer «svakt», «middels» eller «sterkt». Et sterkt passord har minst 14 tegn. Et middels passord har minst 10 tegn og minst ett siffer.

c) Test med «hemmelig», «sommer2027» og «blå hest spiser pizza».

d) Hvorfor er lengden viktigere enn sifre og spesialtegn?

```text
svakt
middels
sterkt
```

Bruk aldri de ekte passordene dine når du tester.

## Hint

`hasDigit` kan returnere med en gang den finner et siffer. Da trengs ingen teller.

Test det strengeste kravet først i `getStrength`.

## Løsning

### JavaScript

```js
// Sjekker om teksten har minst ett siffer
function hasDigit(text) {
    for (let i = 0; i < text.length; i++) {
        if ("0123456789".includes(text[i])) {
            return true;
        }
    }
    return false;
}

// Vurderer styrken på et passord
function getStrength(password) {
    if (password.length >= 14) {
        return "sterkt";
    }
    if (password.length >= 10 && hasDigit(password)) {
        return "middels";
    }
    return "svakt";
}

console.log(getStrength("hemmelig"));
console.log(getStrength("sommer2027"));
console.log(getStrength("blå hest spiser pizza"));
```

### Python

```python
# Sjekker om teksten har minst ett siffer
def hasDigit(text):
    for letter in text:
        if letter in "0123456789":
            return True
    return False

# Vurderer styrken på et passord
def getStrength(password):
    if len(password) >= 14:
        return "sterkt"
    if len(password) >= 10 and hasDigit(password):
        return "middels"
    return "svakt"

print(getStrength("hemmelig"))
print(getStrength("sommer2027"))
print(getStrength("blå hest spiser pizza"))
```

### Utskrift

```text
svakt
middels
sterkt
```

Hvert ekstra tegn ganger opp antallet muligheter en angriper må prøve. Derfor slår fire-fem tilfeldige ord ofte et kort passord med spesialtegn. «sommer2027» er egentlig svakt, fordi slike ord og årstall blir prøvd først. Programmet ser ikke det.
