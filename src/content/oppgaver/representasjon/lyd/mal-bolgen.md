---
tittel: Mål en bølge med kode
niva: utfordring
rekkefolge: 3
---

En ren tone er en sinuskurve. Lag et program i JavaScript som måler én hel bølge.

a) Lag en funksjon som får antallet målinger og returnerer en array med verdiene, avrundet til hele tall. Verdiene skal gå fra -100 til 100.

b) Skriv ut målingene med 4 og 8 målinger.

c) Hva mangler når det bare er 4 målinger?

```text
0, 100, 0, -100
0, 71, 100, 71, 0, -71, -100, -71
```

## Hint

En hel bølge er 2 · π. Måling nummer `i` av `count` ligger på `i / count * 2 * Math.PI`.

`Math.sin()` gir en verdi mellom -1 og 1.

## Løsning

```js
// Måler en sinusbølge et bestemt antall ganger
function sampleWave(count) {
    let samples = [];
    for (let i = 0; i < count; i++) {
        let angle = i / count * 2 * Math.PI;
        samples.push(Math.round(100 * Math.sin(angle)));
    }
    return samples;
}

console.log(sampleWave(4).join(", "));
console.log(sampleWave(8).join(", "));
```

```text
0, 100, 0, -100
0, 71, 100, 71, 0, -71, -100, -71
```

Med 4 målinger ser vi topp og bunn, men ikke formen mellom dem. En trekantet bølge ville gitt de samme fire tallene.
