---
tittel: Rett filnavn og stier
niva: middels
rekkefolge: 2
---

Et prosjekt har disse filene:

```text
Min Nettside/
    Index.HTML
    css/
        style.css
    Bilder/
        Blå fjord.JPG
```

I HTML-filen står det `href="C:\Skole\Min Nettside\css\style.css"`.

a) Hvilke navn bør endres, og hvorfor?

b) Skriv den riktige stien til CSS-filen.

c) Skriv stien til bildet etter at du har gitt det et bedre navn.

## Hint

Siden skal virke på en server og på andre maskiner enn din egen.

## Løsning

a) Mappen kan hete `min_nettside`, startsiden `index.html`, bildemappen `src` og bildet `blaa_fjord.jpg`. Små bokstaver gjør at navnene virker likt overalt. Mellomrom og æøå kan gi feil i adressen.

b) `css/style.css`

c) `src/blaa_fjord.jpg`
