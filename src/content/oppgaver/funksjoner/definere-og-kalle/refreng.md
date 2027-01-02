---
tittel: Vers og refreng
niva: middels
rekkefolge: 2
---

En sang består av vers og refreng. Refrenget er likt hver gang.

a) Finn på et kort refreng på to linjer og to korte vers.

b) Lag én funksjon for refrenget og én for hvert vers.

c) Skriv ut sangen i rekkefølgen vers 1, refreng, vers 2, refreng.

d) Lag en funksjon som skriver ut hele sangen, og kall den.

## Hint

En funksjon kan kalle andre funksjoner.

## Løsning

### JavaScript

```js
// Skriver ut refrenget
function showChorus() {
    console.log("Kode, kode, hele dagen lang,");
    console.log("feil og rettelser blir til en sang.");
}

function showFirstVerse() {
    console.log("Jeg skrev en linje som ble ganske kort.");
}

function showSecondVerse() {
    console.log("Jeg glemte en parentes, og alt ble borte.");
}

// Setter sammen hele sangen
function showSong() {
    showFirstVerse();
    showChorus();
    showSecondVerse();
    showChorus();
}

showSong();
```

### Python

```python
# Skriver ut refrenget
def showChorus():
    print("Kode, kode, hele dagen lang,")
    print("feil og rettelser blir til en sang.")

def showFirstVerse():
    print("Jeg skrev en linje som ble ganske kort.")

def showSecondVerse():
    print("Jeg glemte en parentes, og alt ble borte.")

# Setter sammen hele sangen
def showSong():
    showFirstVerse()
    showChorus()
    showSecondVerse()
    showChorus()

showSong()
```
