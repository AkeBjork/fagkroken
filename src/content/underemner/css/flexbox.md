---
quiz:
    - type: flervalg
      tekst: 'Hvor skal `display: flex;` stå når tre bokser skal ligge på rad?'
      valg: [På elementet rundt boksene, På hver av boksene, På den første boksen, På `<html>`]
      riktig: 1
      hint: Forelderen ordner barna.
      forklaring: Forelderen blir flexbox, og elementene rett inni blir ordnet.
    - type: flervalg
      tekst: 'Retningen er vannrett. Hva gjør `justify-content: center;`?'
      valg: [Samler boksene midt på raden, Midtstiller boksene loddrett, Midtstiller teksten i boksene, Gjør boksene like høye]
      riktig: 1
      hint: '`justify-content` virker langs retningen.'
      forklaring: Langs raden er vannrett. `align-items` virker på tvers, altså loddrett.
    - type: flervalg
      tekst: 'Den ene boksen har `flex: 3;` og den andre `flex: 1;`. Hvor stor del av plassen får den største?'
      valg: [Tre fjerdedeler, Tre femdeler, En tredel, Halvparten]
      riktig: 1
      hint: Hvor mange deler er det til sammen?
      forklaring: Det er 3 + 1 = 4 deler, og den største får 3 av dem.
    - type: skriv
      tekst: 'Hvilken egenskap lager luft mellom boksene i en flexbox?'
      svar: [gap, 'gap:']
      hint: Det engelske ordet for mellomrom.
      forklaring: '`gap` settes på forelderen og gir luft mellom barna, men ikke ytterst.'
---

Flexbox plasserer elementer i en rad eller en kolonne og fordeler plassen mellom dem.

## Forelder og barn

`display: flex;` settes på forelderen. Elementene rett inni blir barn, og de legger seg på rad.

```html
<div id="rad">
    <div class="boks">1</div>
    <div class="boks">2</div>
    <div class="boks">3</div>
</div>
```

```css
/* Forelderen ordner boksene */
#rad {
    display: flex;
    gap: 1rem;
}
```

`gap` gir luft mellom barna. Da trenger de ingen `margin`.

## Retning og linjer

| Egenskap på forelderen | Verdi | Gir |
|---|---|---|
| `flex-direction` | `row` | vannrett (standard) |
| `flex-direction` | `column` | loddrett |
| `flex-wrap` | `wrap` | ny linje når det ikke er plass til flere |

## Fordele og justere

`justify-content` fordeler langs retningen. `align-items` justerer på tvers.

<div class="diagram"><svg viewBox="0 0 340 276" width="340" height="276" role="img" aria-labelledby="flex-tittel flex-tekst"><title id="flex-tittel">Verdier for justify-content</title><desc id="flex-tekst">Med flex-start ligger tre bokser til venstre. Med center ligger de samlet i midten. Med space-between ligger de ytterst og i midten med lik avstand.</desc><g class="ramme" fill="none" stroke="var(--strek-tydelig)"><rect x="1" y="26" width="338" height="54"/><rect x="1" y="121" width="338" height="54"/><rect x="1" y="216" width="338" height="54"/></g><g fill="var(--penn-svak)" stroke="var(--penn)" stroke-width="1.5"><rect x="8" y="33" width="50" height="40"/><rect x="66" y="33" width="50" height="40"/><rect x="124" y="33" width="50" height="40"/><rect x="87" y="128" width="50" height="40"/><rect x="145" y="128" width="50" height="40"/><rect x="203" y="128" width="50" height="40"/><rect x="8" y="223" width="50" height="40"/><rect x="145" y="223" width="50" height="40"/><rect x="282" y="223" width="50" height="40"/></g><g><text x="2" y="17">flex-start</text><text x="2" y="112">center</text><text x="2" y="207">space-between</text></g></svg></div>

`align-items: center;` midtstiller barna på tvers. Med `row` er det loddrett. Bytter du til `column`, bytter også de to egenskapene retning.

## Dele plassen

`flex` på barna sier hvor stor del de skal ha.

```css
/* Artikkelen får tre deler, siden får én */
#artikkel {
    flex: 3;
}

#tips {
    flex: 1;
}
```

Forholdet er det samme uansett hvor bredt vinduet er.

## En vannrett meny

```html
<nav id="meny">
    <a href="index.html">Hjem</a>
    <a href="turer.html">Turer</a>
    <a href="om.html">Om oss</a>
</nav>
```

```css
/* Menyen ligger på rad og blir liggende øverst */
#meny {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    position: sticky;
    top: 0;
    background-color: white;
}
```

`position: sticky;` sammen med `top: 0;` gjør at menyen blir liggende øverst når brukeren ruller.

## Andre måter å plassere på

| `position` | Elementet |
|---|---|
| `static` | ligger der det står i HTML-en (standard) |
| `relative` | er flyttet litt fra den vanlige plassen |
| `absolute` | har en fast plass i nærmeste forelder med `position` |
| `fixed` | står fast i vinduet |
| `sticky` | ligger vanlig til det når kanten, og blir så stående |

Bruk flexbox eller [grid](../../css/grid/) til vanlig plassering. `absolute` passer når noe skal ligge oppå noe annet.

## Midt i begge retninger

```css
/* Innholdet står midt i boksen, vannrett og loddrett */
.forside {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}
```
