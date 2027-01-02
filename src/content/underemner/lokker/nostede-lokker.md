---
quiz:
    - type: flervalg
      tekst: Den ytre løkka går 4 runder, og den indre går 3 runder. Hvor mange ganger kjører koden i den indre løkka?
      valg: ['3', '4', '7', '12']
      riktig: 4
      hint: Den indre løkka går ferdig på nytt for hver runde i den ytre.
      forklaring: For hver av de 4 ytre rundene kjører den indre løkka 3 ganger. Det blir 4 · 3 = 12.
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              for (let i = 1; i <= 2; i++) {
                  for (let j = 1; j <= 2; j++) {
                      console.log(i + j);
                  }
              }
      svar: ["2\n3\n3\n4"]
      hint: Hold `i` fast på 1 mens `j` går fra 1 til 2. Gjør så det samme med `i` lik 2.
      forklaring: Rundene er 1 + 1, 1 + 2, 2 + 1 og 2 + 2.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              for i in range(1, 4):
                  line = ""
                  for j in range(i):
                      line += "*"
                  print(line)
      svar: ["*\n**\n***"]
      hint: Den indre løkka går `i` runder. Hvor mange stjerner blir det når `i` er 1?
      forklaring: Den indre løkka går 1, 2 og 3 runder, så hver linje får én stjerne mer enn den forrige.
    - type: flervalg
      tekst: Du bygger opp én rad i variabelen `line`. Hvor skal `line` settes til en tom tekst?
      valg:
          - Før den ytre løkka
          - Inne i den ytre løkka, før den indre
          - Inne i den indre løkka
          - Etter begge løkkene
      riktig: 2
      hint: Hver rad skal starte tom. Hvilken løkke lager én rad per runde?
      forklaring: Den ytre løkka lager én rad per runde, så raden må tømmes der. Før den ytre løkka ville alle radene havnet på samme linje.
---

En nøstet løkke er en løkke inni en annen løkke. Den passer når noe har både rader og kolonner, for eksempel en gangetabell, et sjakkbrett eller et rutenett i et spill.

## Den indre løkka går ferdig hver gang

For hver runde i den ytre løkka går den indre løkka gjennom alle rundene sine. Her går den ytre 2 runder og den indre 3 runder, altså 2 · 3 = 6 linjer.

### JavaScript

```js
// Går gjennom 2 rader med 3 kolonner
for (let row = 1; row <= 2; row++) {
    for (let column = 1; column <= 3; column++) {
        console.log(`Rad ${row}, kolonne ${column}`);
    }
}
```

### Python

```python
# Går gjennom 2 rader med 3 kolonner
for row in range(1, 3):
    for column in range(1, 4):
        print(f"Rad {row}, kolonne {column}")
```

### Utskrift

```text
Rad 1, kolonne 1
Rad 1, kolonne 2
Rad 1, kolonne 3
Rad 2, kolonne 1
Rad 2, kolonne 2
Rad 2, kolonne 3
```

Legg merke til at raden står stille mens kolonnen teller. Slik er det også når du leser en tekst: du leser ferdig hele linjen før du går til neste.

## Én rad om gangen

Skal flere verdier stå på samme linje, bygger du opp raden som en tekst. Den ytre løkka lager en tom rad og skriver den ut. Den indre fyller raden.

### JavaScript

`padStart(4)` setter mellomrom foran tallet, så alle tallene tar 4 plasser og står rett under hverandre.

```js
// Gangetabell med 3 rader og 5 kolonner
for (let row = 1; row <= 3; row++) {
    let line = "";
    for (let column = 1; column <= 5; column++) {
        line += String(row * column).padStart(4);
    }
    console.log(line);
}
```

### Python

`:4` i f-strengen gjør at hvert tall tar 4 plasser, så tallene står rett under hverandre.

```python
# Gangetabell med 3 rader og 5 kolonner
for row in range(1, 4):
    line = ""
    for column in range(1, 6):
        line += f"{row * column:4}"
    print(line)
```

### Utskrift

```text
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
```

## Vanlig feil: linjen står på feil sted

Plassen i koden avgjør hvor ofte en linje kjøres.

| Hvor linjen står | Kjøres |
|---|---|
| Før den ytre løkka | én gang |
| Inne i den ytre, utenfor den indre | én gang per rad |
| Inne i den indre | én gang per rute |

Lages `line` før den ytre løkka, blir den aldri tømt, og hver rad inneholder også alle radene før. Skrives `line` ut inne i den indre løkka, får du en ny linje for hver rute.

## Navn på tellerne

`i` og `j` er vanlige navn på tellerne i den ytre og den indre løkka. Ofte blir koden lettere å lese med navn som sier hva løkka går gjennom, for eksempel `row` og `column`. De to tellerne må ha ulike navn.
