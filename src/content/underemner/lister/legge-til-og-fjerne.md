---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let queue = ["Ida", "Omar"];
              queue.push("Liv");
              queue.splice(0, 1);
              console.log(queue[0]);
      svar: [Omar]
      hint: Hvem står igjen når det første elementet er fjernet?
      forklaring: '`splice(0, 1)` fjerner «Ida», og alle de andre rykker én plass frem.'
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              queue = ["Ida", "Omar"]
              queue.append("Liv")
              queue.pop(0)
              print(queue[0])
      svar: [Omar]
      hint: Hvem står igjen når det første elementet er fjernet?
      forklaring: '`pop(0)` fjerner «Ida», og alle de andre rykker én plass frem.'
    - type: skriv
      fag: [it1]
      tekst: Hvilken metode legger til et element bakerst i en array?
      svar: [push, push(), .push()]
      hint: Det engelske ordet for å dytte.
      forklaring: '`push` legger elementet bakerst.'
    - type: skriv
      fag: [it2]
      tekst: Hvilken metode legger til et element bakerst i en liste?
      svar: [append, append(), .append()]
      hint: Det engelske ordet for å føye til.
      forklaring: '`append` legger elementet bakerst.'
    - type: flervalg
      tekst: Hvorfor bør du sjekke om et element finnes før du fjerner det?
      valg:
          - Ellers kan programmet stoppe eller fjerne feil element
          - Ellers blir lista sortert
          - Ellers blir lista tom
          - Det trengs aldri
      riktig: 1
      hint: Hva skal programmet fjerne når det ikke finner noe?
      forklaring: I Python stopper programmet med en feil. I JavaScript kan feil element bli fjernet.
---

En liste kan vokse og krympe mens programmet kjører. Derfor passer den til handlekurver, køer og meldinger, der antallet endrer seg.

## Legge til

### JavaScript

```js
// Legger til elementer bakerst og midt i
let cart = ["melk", "brød"];
cart.push("ost");
cart.splice(1, 0, "egg");
console.log(cart.join(", "));
```

`push` legger til bakerst. `splice(1, 0, "egg")` går til indeks 1, fjerner 0 elementer og setter inn «egg» der.

### Python

```python
# Legger til elementer bakerst og midt i
cart = ["melk", "brød"]
cart.append("ost")
cart.insert(1, "egg")
print(*cart, sep=", ")
```

`append` legger til bakerst. `insert(1, "egg")` setter inn på indeks 1, og resten rykker én plass bakover.

### Utskrift

```text
melk, egg, brød, ost
```

## Fjerne

### JavaScript

| Kode | Gjør |
|---|---|
| `cart.pop()` | fjerner det siste elementet og gir det tilbake |
| `cart.splice(2, 1)` | fjerner ett element fra indeks 2 |
| `cart.shift()` | fjerner det første elementet og gir det tilbake |

### Python

| Kode | Gjør |
|---|---|
| `cart.pop()` | fjerner det siste elementet og gir det tilbake |
| `cart.pop(2)` | fjerner elementet på indeks 2 |
| `cart.remove("egg")` | fjerner det første elementet med denne verdien |

### Etterpå

Når et element fjernes, får alle elementene bak det en ny indeks.

## Sjekk om elementet finnes

### JavaScript

`includes` svarer sant eller usant. `indexOf` gir indeksen, eller -1 når elementet ikke finnes.

```js
// Fjerner brød hvis det ligger i handlekurven
let cart = ["melk", "egg", "brød"];
if (cart.includes("brød")) {
    let index = cart.indexOf("brød");
    cart.splice(index, 1);
}
console.log(cart.join(", "));
```

Uten sjekken ville `splice(-1, 1)` fjernet det siste elementet når brød manglet.

### Python

`in` svarer sant eller usant. `index` gir indeksen.

```python
# Fjerner brød hvis det ligger i handlekurven
cart = ["melk", "egg", "brød"]
if "brød" in cart:
    cart.remove("brød")
print(*cart, sep=", ")
```

Uten sjekken stopper `remove` med `ValueError` når elementet mangler. Det samme gjelder `index`.

### Utskrift

```text
melk, egg
```

## Starte med en tom liste

Ofte fylles lista mens programmet kjører. Da starter den tom.

### JavaScript

```js
// Lager en array med gangetabellen for 6
let products = [];
for (let i = 1; i <= 5; i++) {
    products.push(i * 6);
}
console.log(products.join(", "));
```

### Python

```python
# Lager en liste med 6-gangen
products = []
for i in range(1, 6):
    products.append(i * 6)
print(*products, sep=", ")
```

### Utskrift

```text
6, 12, 18, 24, 30
```

## Ikke fjern mens du går gjennom

Fjerner du elementer fra lista du går gjennom, flytter resten seg, og løkka hopper over noen av dem. Lag heller en ny liste med det du vil beholde. Det står mer om det i [Gå gjennom en liste](../../lister/gaa-gjennom-lister/).
