---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              function greet() {
                  console.log("Hei");
              }
              console.log("Start");
              greet();
      svar: ["Start\nHei"]
      hint: Koden i funksjonen kjøres først når den blir kalt.
      forklaring: Definisjonen skriver ikke ut noe. «Start» kommer først, og så kalles funksjonen.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              def greet():
                  print("Hei")

              print("Start")
              greet()
      svar: ["Start\nHei"]
      hint: Koden i funksjonen kjøres først når den blir kalt.
      forklaring: Definisjonen skriver ikke ut noe. «Start» kommer først, og så kalles funksjonen.
    - type: flervalg
      tekst: Hva gjør linjen `greet()`?
      valg: [Kaller funksjonen, Lager funksjonen, Sletter funksjonen, Gir funksjonen et navn]
      riktig: 1
      hint: Parentesene etter navnet betyr «kjør nå».
      forklaring: Navnet med parenteser er et kall, og da kjøres koden i funksjonen.
    - type: skriv
      fag: [it1]
      tekst: Hvilket nøkkelord starter en funksjon?
      svar: [function]
      hint: Det er det engelske ordet for funksjon.
      forklaring: 'En funksjon starter med `function`, og så kommer navnet.'
    - type: skriv
      fag: [it2]
      tekst: Hvilket nøkkelord starter en funksjon?
      svar: [def]
      hint: Det er en forkortelse for «define».
      forklaring: 'En funksjon starter med `def`, og så kommer navnet.'
---

En funksjon er kode med et navn. Du skriver koden én gang og kan kjøre den så mange ganger du vil.

## Definere og kalle

Først definerer du funksjonen. Da lages den, men den kjøres ikke. Koden kjøres når du kaller funksjonen med navnet og parenteser.

### JavaScript

```js
// Definerer funksjonen
function showLine() {
    console.log("----------");
}

// Kaller funksjonen to ganger
showLine();
console.log("Meny");
showLine();
```

### Python

```python
# Definerer funksjonen
def showLine():
    print("----------")

# Kaller funksjonen to ganger
showLine()
print("Meny")
showLine()
```

### Utskrift

```text
----------
Meny
----------
```

Programmet hopper inn i funksjonen ved hvert kall, kjører koden der og fortsetter på linjen etter kallet.

## Du har brukt funksjoner hele tiden

### JavaScript

`prompt()`, `Number()` og `Math.floor()` er funksjoner som er innebygd i JavaScript og nettleseren. De kjennes igjen på parentesene.

### Python

`print()`, `input()` og `len()` er funksjoner som er innebygd i Python. De kjennes igjen på parentesene.

## Hvorfor bruke funksjoner?

- **Mindre gjentakelse:** endringer gjøres ett sted.
- **Lettere å lese:** et godt navn forteller hva koden gjør.
- **Lettere å teste:** du kan prøve én del om gangen.

La hver funksjon gjøre én ting. Trenger du ordet «og» for å beskrive den, kan den kanskje deles i to.

## Gode navn

Et funksjonsnavn bør starte med et verb, for eksempel `showMenu`, `calculatePrice` eller `isValid`. Da leses koden nesten som en setning.

## Rekkefølgen

### JavaScript

En funksjon laget med `function` kan kalles før den er definert i fila. Det er likevel ryddig å samle funksjonene øverst.

### Python

Funksjonen må være definert før den kalles. Ellers stopper programmet med `NameError`. Derfor står funksjonene øverst i fila.

## Vanlige feil

- **Ingenting skjer:** funksjonen er definert, men aldri kalt.
- **Parentesene mangler:** `showLine` uten parenteser kjører ikke funksjonen.
