---
tittel: Et program med meny
niva: utfordring
rekkefolge: 3
inndata: ['1', '5', '2', '0']
---

Lag et program med en meny som vises til brukeren velger å avslutte.

a) Lag funksjonene `showMenu`, `showTip` og `showJoke`.

b) La brukeren velge 1 for et tips, 2 for en vits og 0 for å avslutte.

c) Skriv en melding når valget ikke finnes.

d) Forklar hva du må endre for å legge til et valg til.

## Hint

Start med å lage programmet med korte meldinger i funksjonene. Når menyen virker, kan du fylle dem med innhold.

Vis menyen og les inn valget før løkka, og gjør det samme nederst i løkka.

## Løsning

### JavaScript

```js
// Skriver ut menyen
function showMenu() {
    console.log("1: Tips  2: Vits  0: Avslutt");
}

function showTip() {
    console.log("Lagre ofte.");
}

function showJoke() {
    console.log("Det finnes 10 typer folk: de som kan binærtall, og de som ikke kan det.");
}

showMenu();
let choice = prompt("Valg: ");
while (choice !== "0") {
    if (choice === "1") {
        showTip();
    } else if (choice === "2") {
        showJoke();
    } else {
        console.log("Valget finnes ikke.");
    }
    showMenu();
    choice = prompt("Valg: ");
}
console.log("Ha det!");
```

### Python

```python
# Skriver ut menyen
def showMenu():
    print("1: Tips  2: Vits  0: Avslutt")

def showTip():
    print("Lagre ofte.")

def showJoke():
    print("Det finnes 10 typer folk: de som kan binærtall, og de som ikke kan det.")

showMenu()
choice = input("Valg: ")
while choice != "0":
    if choice == "1":
        showTip()
    elif choice == "2":
        showJoke()
    else:
        print("Valget finnes ikke.")
    showMenu()
    choice = input("Valg: ")
print("Ha det!")
```

### Til slutt

Et nytt valg krever en ny funksjon, en ny linje i menyen og en ny gren. Resten av programmet er uendret.
