---
tittel: Hvem slipper inn?
niva: utfordring
rekkefolge: 3
---

Her er reglene til to databaser.

Database 1:

```text
match /{document=**} {
    allow read, write: if true;
}
```

Database 2:

```text
match /boker/{bok} {
    allow read: if true;
    allow write: if request.auth != null;
}
```

a) Hvem kan lese og skrive i database 1?

b) Hvem kan lese og skrive i database 2? `request.auth` er tom når brukeren ikke er logget inn.

c) Hva er det verste som kan skje med database 1 hvis adressen til siden blir kjent?

d) Hjelper det å holde `apiKey` hemmelig? Begrunn svaret.

e) Skriv en liten funksjon som etterligner regelen for skriving i database 2, og test den med og uten en innlogget bruker.

## Hint

`allow read` gjelder det å hente data, og `allow write` gjelder det å lage, endre og slette.

Tenk på hva som skjer når en nettleser åpner siden. Hvilke filer får den?

## Løsning

a) Alle kan lese, endre og slette alt. `if true` stopper ingen.

b) Alle kan lese bøkene. Bare innloggede brukere kan skrive.

c) Hvem som helst kan slette alt, endre dataene eller fylle databasen med søppel.

d) Nei. `apiKey` ligger i koden som sendes til nettleseren, så alle kan finne den. Reglene er det som beskytter dataene.

e) Funksjonen gir sant når det finnes en bruker:

```js
// Etterligner regelen: bare innloggede kan skrive
function canWrite(user) {
    return user !== null;
}
console.log(canWrite("bruker1"));
console.log(canWrite(null));
```

```text
true
false
```

Regel 2 er bedre, men alle som er logget inn, kan fortsatt endre det andre har skrevet. En strengere regel sjekker også hvem som laget dokumentet.
