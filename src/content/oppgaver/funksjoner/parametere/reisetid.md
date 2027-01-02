---
tittel: Hvor lang tid tar turen?
niva: middels
rekkefolge: 2
---

a) Lag en funksjon som får avstanden i kilometer og farten i km/t, og skriver ut hvor mange minutter turen tar.

b) Gi farten standardverdien 80.

c) Kall funksjonen med bare avstanden 120, og deretter med avstanden 120 og farten 100.

d) Hva skjer hvis du bytter om argumentene?

```text
120 km i 80 km/t tar 90 minutter.
120 km i 100 km/t tar 72 minutter.
```

## Hint

Tiden i timer er avstand delt på fart. Hvor mange minutter er en time?

## Løsning

### JavaScript

```js
// Skriver ut reisetiden i minutter
function showTravelTime(distance, speed = 80) {
    let minutes = distance / speed * 60;
    console.log(`${distance} km i ${speed} km/t tar ${minutes} minutter.`);
}

showTravelTime(120);
showTravelTime(120, 100);
```

### Python

```python
# Skriver ut reisetiden i minutter
def showTravelTime(distance, speed=80):
    minutes = distance / speed * 60
    print(f"{distance} km i {speed} km/t tar {minutes:.0f} minutter.")

showTravelTime(120)
showTravelTime(120, 100)
```

### Utskrift

```text
120 km i 80 km/t tar 90 minutter.
120 km i 100 km/t tar 72 minutter.
```

Bytter du om argumentene, får du et svar som ser riktig ut, men som er feil. Programmet kan ikke vite hva du mente.
