---
tittel: Speilord
niva: utfordring
rekkefolge: 3
---

Et palindrom er et ord som er likt forfra og bakfra, for eksempel «radar» og «anna».

a) Skriv pseudokode for en funksjon som får et ord og returnerer om det er et palindrom. Sammenlign første og siste bokstav, så andre og nest siste, og så videre.

b) Skriv koden, og test med «radar» og «python».

c) Hvorfor holder det å gå til midten av ordet?

## Hint

Bokstaven på plass `i` skal være lik bokstaven på plass «lengden minus 1 minus `i`». Så snart to er ulike, vet du svaret.

## Løsning

```text
FUNCTION erPalindrom(ord)
    FOR hver indeks i fra 0 til midten av ordet
        IF NOT bokstav i fra starten EQUAL TO bokstav i fra slutten
            RETURN FALSE
        ENDIF
    ENDFOR
    RETURN TRUE
ENDFUNCTION
```

### JavaScript

```js
// Sjekker om et ord er likt forfra og bakfra
function isPalindrome(word) {
    for (let i = 0; i < Math.floor(word.length / 2); i++) {
        if (word[i] !== word[word.length - 1 - i]) {
            return false;
        }
    }
    return true;
}

console.log(isPalindrome("radar"));
console.log(isPalindrome("python"));
```

```text
true
false
```

### Python

```python
# Sjekker om et ord er likt forfra og bakfra
def isPalindrome(word):
    for i in range(len(word) // 2):
        if word[i] != word[len(word) - 1 - i]:
            return False
    return True

print(isPalindrome("radar"))
print(isPalindrome("python"))
```

```text
True
False
```

### Til slutt

Etter midten sammenligner du de samme parene en gang til, bare i motsatt rekkefølge.
