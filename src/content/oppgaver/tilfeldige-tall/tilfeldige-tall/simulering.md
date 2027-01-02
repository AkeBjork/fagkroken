---
tittel: Hvor ofte blir det to like?
niva: utfordring
rekkefolge: 3
---

Hvor stor er sjansen for å få to like når du kaster to terninger? Finn svaret ved å la datamaskinen kaste mange ganger. Det kalles en simulering.

a) Kast to terninger 100 000 ganger, og tell hvor ofte de er like.

b) Skriv ut andelen i prosent med én desimal.

c) Kjør programmet flere ganger, med både 100 og 100 000 kast. Hva er forskjellen?

d) Regn ut den riktige sjansen for hånd, og sammenlign.

## Hint

Antallet treff delt på antallet kast er andelen. Gang med 100 for å få prosent.

Til oppgave d: uansett hva den første terningen viser, hvor mange av de 6 sidene på den andre passer?

## Løsning

### JavaScript

```js
// Simulerer sjansen for to like terninger
let throws = 100000;
let pairs = 0;
for (let i = 0; i < throws; i++) {
    let firstDie = Math.floor(Math.random() * 6) + 1;
    let secondDie = Math.floor(Math.random() * 6) + 1;
    if (firstDie === secondDie) {
        pairs++;
    }
}
console.log(`To like: ${(pairs / throws * 100).toFixed(1)} %`);
```

### Python

```python
# Simulerer sjansen for to like terninger
import random as rd

throws = 100000
pairs = 0
for i in range(throws):
    firstDie = rd.randint(1, 6)
    secondDie = rd.randint(1, 6)
    if firstDie == secondDie:
        pairs += 1
print(f"To like: {pairs / throws * 100:.1f} %")
```

### Til slutt

Den riktige sjansen er 1 av 6, omtrent 16,7 %. Med 100 kast kan svaret bomme med flere prosent. Med 100 000 kast ligger det nær riktig verdi hver gang.
