---
quiz:
    - type: flervalg
      tekst: Hvilken datatype har verdien `"42"`?
      valg: [Tekst, Heltall, Desimaltall, Boolsk]
      riktig: 1
      hint: Se på anførselstegnene.
      forklaring: Alt som står i anførselstegn, er tekst, også når det er siffer.
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              console.log("5" + 5);
      svar: ['55']
      hint: En av verdiene er tekst. Hva gjør `+` da?
      forklaring: Når en av verdiene er tekst, skjøter `+` dem sammen.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              print(int("5") + 5)
      svar: ['10']
      hint: '`int` gjør om teksten før `+` blir utført.'
      forklaring: Teksten blir til tallet 5, og 5 + 5 er 10.
    - type: flervalg
      tekst: Hvilken datatype passer best til om en lampe er på eller av?
      valg: [Boolsk, Tekst, Heltall, Desimaltall]
      riktig: 1
      hint: Det er bare to mulige verdier.
      forklaring: En boolsk verdi er enten sann eller usann, og passer når det finnes to muligheter.
---

Alle verdier har en datatype. Den bestemmer hva du kan gjøre med verdien. Tall kan du regne med, og tekst kan du skjøte sammen.

## De vanligste datatypene

### JavaScript

| Datatype | Eksempel | Brukes til |
|---|---|---|
| `string` | `"Hei"`, `"123"` | tekst |
| `number` | `42`, `3.14` | alle tall |
| `boolean` | `true`, `false` | sant eller usant |
| `undefined` | `let x;` | variabelen har ikke fått en verdi |

```js
// Skriver ut datatypen til noen verdier
console.log(typeof "Hei");
console.log(typeof 42);
console.log(typeof true);
```

```text
string
number
boolean
```

### Python

| Datatype | Eksempel | Brukes til |
|---|---|---|
| `str` | `"Hei"`, `"123"` | tekst |
| `int` | `42` | heltall |
| `float` | `3.14` | desimaltall |
| `bool` | `True`, `False` | sant eller usant |

`True` og `False` skrives med stor forbokstav.

```python
# Skriver ut datatypen til noen verdier
print(type("Hei"))
print(type(42))
print(type(3.14))
```

```text
<class 'str'>
<class 'int'>
<class 'float'>
```

### Desimaltegnet

Desimaltall skrives med punktum i koden, ikke komma.

## "123" og 123 er ikke det samme

Med anførselstegn er det tekst. Uten er det et tall. Forskjellen merkes når du bruker `+`.

### JavaScript

`+` skjøter sammen når en av verdiene er tekst. Fagordet er konkatenering.

```js
// Pluss med tekst og med tall
console.log("123" + 1);
console.log(123 + 1);
```

```text
1231
124
```

### Python

`+` mellom tekst og tall gir feilen `TypeError`. Python gjetter ikke hva du mener.

```python
# Pluss med to tekster og med to tall
print("123" + "1")
print(123 + 1)
```

```text
1231
124
```

## Gjøre om datatypen

### JavaScript

| Kode | Resultat |
|---|---|
| `Number("11")` | tallet 11 |
| `Number("11 kr")` | `NaN`, som betyr «ikke et tall» |
| `parseInt("11 kr")` | tallet 11 |
| `String(11)` | teksten "11" |

### Python

| Kode | Resultat |
|---|---|
| `int("11")` | heltallet 11 |
| `float("2.5")` | desimaltallet 2.5 |
| `int(4.7)` | 4, desimalene blir kuttet |
| `str(11)` | teksten "11" |
| `int("11 kr")` | feilen `ValueError` |

### Når trengs det?

Det brukeren skriver, er alltid tekst. Skal du regne med svaret, må du gjøre det om til et tall først.

## Desimaltall er ikke helt nøyaktige

`0.1 + 0.2` blir 0.30000000000000004. Datamaskinen lagrer desimaltall med nuller og enere, og 0,1 kan ikke skrives helt nøyaktig slik. Rund av når du skal vise svaret til brukeren.
