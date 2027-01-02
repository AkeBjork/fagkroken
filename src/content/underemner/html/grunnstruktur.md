---
quiz:
    - type: flervalg
      tekst: Hva står i `<head>`?
      valg: ['Opplysninger om siden, som tittel og lenke til CSS-filen', 'Det største bildet på siden', 'Den øverste overskriften', 'Menyen']
      riktig: 1
      hint: Det som står der, vises ikke på selve siden.
      forklaring: '`<head>` har opplysninger til nettleseren. Det brukeren ser, står i `<body>`.'
    - type: flervalg
      tekst: 'Hvorfor skal en norsk side ha `lang="no"`?'
      valg: [Skjermleseren leser da teksten med norsk uttale, Siden blir oversatt til norsk, Ellers vises ikke teksten, Siden lastes raskere]
      riktig: 1
      hint: Tenk på noen som får siden lest høyt.
      forklaring: Skjermleseren bruker språket til å velge uttale. Nettleseren kan også tilby oversettelse.
    - type: flervalg
      tekst: 'Filen `index.html` ligger i prosjektmappen, og bildet ligger i mappen `src`. Hvilken sti er riktig?'
      valg: ['`src/logo.png`', '`C:/skole/src/logo.png`', '`/logo.png`', '`index/src/logo.png`']
      riktig: 1
      hint: Stien skal gå fra HTML-filen.
      forklaring: Den relative stien går inn i `src` og til filen. En sti som starter på disken din, virker bare på din egen maskin.
    - type: flervalg
      tekst: Hvilket filnavn er best?
      valg: ['`om_oss.html`', '`Om Oss.html`', '`om_øss.html`', '`OM-OSS.HTML`']
      riktig: 1
      hint: Små bokstaver, ingen mellomrom og ingen æøå.
      forklaring: Da virker adressen likt på alle maskiner og servere.
---

HTML beskriver innholdet på en nettside: overskrifter, tekst, bilder og lenker. Alle sider er bygget opp på samme måte.

## Tre filer med hver sin jobb

| Fil | Jobb |
|---|---|
| `index.html` | innholdet |
| `css/style.css` | utseendet |
| `script/script.js` | det som skjer når siden brukes |

Startsiden heter alltid `index.html`. Det er den serveren sender når noen går til mappen.

## Mappen

```text
turlag/
    index.html
    om.html
    css/
        style.css
    script/
        script.js
    src/
        logo.png
```

Åpne hele mappen i VS Code, ikke bare én fil. Bruk små bokstaver i filnavn, og unngå mellomrom og æøå. Serveren kan skille mellom `Logo.png` og `logo.png`, selv om maskinen din ikke gjør det.

## Tagger og elementer

En tagg forteller hva innholdet er.

```html
<p>Vi går tur hver søndag.</p>
```

`<p>` er start-taggen, og `</p>` er slutt-taggen. Taggene og innholdet er til sammen et element. Noen elementer har ikke slutt-tagg, for eksempel `<img>`, `<br>` og `<input>`.

Attributter gir mer informasjon og står i start-taggen, for eksempel `lang="no"`.

## Grunnmalen

```html
<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Turlaget Støvelen</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <h1>Turlaget Støvelen</h1>
    <p>Vi går tur hver søndag.</p>
</body>
</html>
```

| Linje | Hva den gjør |
|---|---|
| `<!DOCTYPE html>` | sier at filen er moderne HTML |
| `<html lang="no">` | språket på siden |
| `<meta charset="UTF-8">` | gjør at æ, ø og å vises riktig |
| `<meta name="viewport" …>` | tilpasser siden til bredden på mobilen |
| `<title>` | teksten i fanen |
| `<link …>` | kobler til CSS-filen |

I VS Code kan du skrive `!` i en tom HTML-fil og trykke Tab. Bytt da `lang="en"` til `lang="no"`, og skriv en ordentlig tittel.

## Relative stier

Stien starter i mappen der HTML-filen ligger.

| Sti | Betyr |
|---|---|
| `om.html` | en fil i samme mappe |
| `src/logo.png` | inn i mappen `src` |
| `../index.html` | én mappe opp |

Står det `C:` eller brukernavnet ditt i stien, virker den bare på din egen maskin.

## Finn feil

Nettleseren viser siden selv om HTML-en har feil. Den gjetter hva du mente. Lim inn koden på `validator.w3.org` for å få en liste over feilene. Du kan også høyreklikke på siden og velge «Inspiser» for å se hvordan nettleseren har forstått koden.
