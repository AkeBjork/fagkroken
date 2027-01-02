---
tittel: Vis hvem som er logget inn
niva: middels
rekkefolge: 2
---

a) Lag en funksjon som tar imot en bruker og returnerer teksten som skal vises. Er brukeren `null`, skal det stå «Du er ikke logget inn».

b) Har brukeren ikke noe navn, skal e-posten vises i stedet.

c) Test funksjonen uten Firebase, med objekter du lager selv.

## Hint

Sjekk først om `user` finnes, og deretter om `user.displayName` finnes.

## Løsning

```js
// Lager teksten ut fra hvem som er logget inn
function getGreeting(user) {
    if (!user) {
        return "Du er ikke logget inn";
    }
    if (!user.displayName) {
        return "Hei, " + user.email;
    }
    return "Hei, " + user.displayName;
}

console.log(getGreeting(null));
console.log(getGreeting({ displayName: "Ugle", email: "ugle@eksempel.no" }));
console.log(getGreeting({ displayName: "", email: "rev@eksempel.no" }));
```

```text
Du er ikke logget inn
Hei, Ugle
Hei, rev@eksempel.no
```

Å teste logikken for seg er raskere enn å logge inn og ut for hver endring.
