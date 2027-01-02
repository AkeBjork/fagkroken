---
quiz:
    - type: flervalg
      tekst: Hva må være på plass for at binærsøk skal virke?
      valg: [Lista må være sortert, Lista må ha et partall antall elementer, Lista må bare ha tall, Lista må være kort]
      riktig: 1
      hint: Hva forteller det midterste elementet deg om resten?
      forklaring: Binærsøk kaster halvparten fordi den vet at alt der er for lite eller for stort. Det gjelder bare i en sortert liste.
    - type: flervalg
      tekst: En sortert liste har 1000 elementer. Omtrent hvor mange sammenligninger trenger binærsøk i verste fall?
      valg: ['10', '100', '500', '1000']
      riktig: 1
      hint: Hvor mange ganger kan du dele 1000 på 2 før du står igjen med 1?
      forklaring: 2 opphøyd i 10 er 1024, så 10 halveringer er nok.
    - type: flervalg
      tekst: Hva er fordelen med lineært søk?
      valg: [Det virker også når lista ikke er sortert, Det er alltid raskest, Det sorterer lista, Det trenger ingen løkke]
      riktig: 1
      hint: Lineært søk sjekker alle elementene, ett for ett.
      forklaring: Lineært søk trenger ingen bestemt rekkefølge, så det kan brukes på alle lister.
    - type: flervalg
      tekst: Hvorfor returnerer mange søkefunksjoner -1 når de ikke finner noe?
      valg: [Det er ingen gyldig plass fra starten av lista, Det betyr siste element, Det er en feil i koden, Det betyr at lista er tom]
      riktig: 1
      hint: Hvilke indekser kan et treff ha?
      forklaring: Plassene telles fra 0 og oppover, så -1 kan ikke forveksles med et treff.
---

Et søk finner ut om en verdi finnes i en liste, og hvor den er. Her er de to vanligste måtene.

## Lineært søk

Sjekk elementene ett for ett fra starten. Stopp når du finner det du leter etter. Det virker på alle lister.

### JavaScript

```js
// Gir indeksen til verdien, eller -1 hvis den ikke finnes
function linearSearch(numbers, target) {
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] === target) {
            return i;
        }
    }
    return -1;
}

console.log(linearSearch([8, 3, 12, 5], 12));
console.log(linearSearch([8, 3, 12, 5], 7));
```

### Python

```python
# Gir indeksen til verdien, eller -1 hvis den ikke finnes
def linearSearch(numbers, target):
    for i in range(len(numbers)):
        if numbers[i] == target:
            return i
    return -1

print(linearSearch([8, 3, 12, 5], 12))
print(linearSearch([8, 3, 12, 5], 7))
```

### Utskrift

```text
2
-1
```

Vanlig feil: `return -1` i en `else` inne i løkka. Da gir funksjonen opp etter det første elementet.

## Binærsøk

Er lista sortert, kan du gjøre det mye raskere. Tenk på hvordan du finner en side i en bok: du slår opp omtrent på midten og ser om du skal videre til venstre eller høyre.

1. Se på elementet i midten.
2. Er det riktig, er du ferdig.
3. Er det for lite, kan du kaste hele venstre halvdel. Er det for stort, kaster du høyre.
4. Gjenta med det som er igjen.

Slik letes det etter 23 i en sortert liste:

| Runde | Det som er igjen | Midten | Hva nå? |
|---|---|---|---|
| 1 | 2, 5, 8, 12, 16, 23, 38 | 12 | for lite, gå til høyre |
| 2 | 16, 23, 38 | 23 | funnet |

### JavaScript

```js
// Gir indeksen til verdien i en sortert array, eller -1
function binarySearch(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;
    while (left <= right) {
        let middle = Math.floor((left + right) / 2);
        if (numbers[middle] === target) {
            return middle;
        }
        if (numbers[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }
    return -1;
}

console.log(binarySearch([2, 5, 8, 12, 16, 23, 38], 23));
```

### Python

```python
# Gir indeksen til verdien i en sortert liste, eller -1
def binarySearch(numbers, target):
    left = 0
    right = len(numbers) - 1
    while left <= right:
        middle = (left + right) // 2
        if numbers[middle] == target:
            return middle
        if numbers[middle] < target:
            left = middle + 1
        else:
            right = middle - 1
    return -1

print(binarySearch([2, 5, 8, 12, 16, 23, 38], 23))
```

### Utskrift

```text
5
```

## Hvor stor er forskjellen?

Binærsøk halverer lista i hver runde. Jo lengre lista er, jo mer sparer du.

| Antall elementer | Lineært søk, verste fall | Binærsøk, verste fall |
|---|---|---|
| 10 | 10 | 4 |
| 1000 | 1000 | 10 |
| 1 000 000 | 1 000 000 | 20 |

Å sortere lista tar også tid. Skal du bare søke én gang, er lineært søk som regel det enkleste.
