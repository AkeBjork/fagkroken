---
tittel: Plass til podkasten
niva: middels
rekkefolge: 2
---

En podkast på 30 minutter tas opp i mono (én kanal) med 44 100 målinger i sekundet og 2 byte per måling.

a) Regn ut størrelsen på WAV-filen i MB.

b) Hvor stor blir MP3-filen hvis den er en tidel?

c) Hvor mye større blir WAV-filen i stereo?

d) Lag en funksjon i JavaScript som regner ut størrelsen i MB, og kontroller svaret i a.

```text
158.76 MB
```

## Hint

30 minutter er 1800 sekunder. En MB er en million byte.

## Løsning

a) 44 100 · 2 · 1 · 1800 = 158 760 000 byte, omtrent 159 MB.

b) Omtrent 16 MB.

c) Dobbelt så stor, omtrent 318 MB, fordi det er to kanaler.

```js
// Regner ut størrelsen på en ukomprimert lydfil i MB
function getAudioSize(sampleRate, byteCount, channels, seconds) {
    return sampleRate * byteCount * channels * seconds / 1000000;
}

console.log(`${getAudioSize(44100, 2, 1, 1800)} MB`);
```

```text
158.76 MB
```
