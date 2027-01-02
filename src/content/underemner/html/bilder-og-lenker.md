---
quiz:
    - type: flervalg
      tekst: Hva er den beste alt-teksten til et bilde av to personer som padler kajakk i solnedgang?
      valg: [To personer padler kajakk i solnedgang, Bilde, kajakk.jpg, Et veldig fint bilde]
      riktig: 1
      hint: Hva ville du sagt til en venn på telefon?
      forklaring: Alt-teksten skal fortelle hva bildet viser. Skjermleseren sier allerede at det er et bilde.
    - type: flervalg
      tekst: 'Hva gjør `target="_blank"` på en lenke?'
      valg: [Åpner lenken i en ny fane, Fjerner understreken, Gjør lenken usynlig, Laster ned filen]
      riktig: 1
      hint: «Blank» er engelsk for tom.
      forklaring: Siden åpnes i en ny, tom fane. Bruk det bare på lenker til andre nettsteder.
    - type: flervalg
      tekst: Hvor bestemmer vi hvor stort et bilde skal vises?
      valg: [I CSS, I alt-teksten, I filnavnet, I `<title>`]
      riktig: 1
      hint: Størrelsen er en del av utseendet.
      forklaring: Alt utseende ligger i CSS, også størrelsen på bilder.
    - type: flervalg
      tekst: Hvilken lenketekst er best?
      valg: [Se alle turene, Klikk her, Lenke, 'https://example.com/turer?id=22']
      riktig: 1
      hint: Noen får lest opp bare lenkene på siden.
      forklaring: Teksten skal gi mening alene og fortelle hvor lenken går.
---

Bilder og lenker er elementer med attributter. Attributtene forteller hvor filen ligger, og hva den viser.

## Bilder

```html
<img src="src/hytte.jpg" alt="Rød hytte ved et islagt vann">
```

- `src` er stien til bildet.
- `alt` er en tekst som beskriver bildet. Den leses høyt av skjermlesere og vises når bildet ikke kan lastes.

`<img>` har ingen slutt-tagg. Størrelsen bestemmes i CSS:

```css
/* Bildet blir aldri bredere enn plassen det har */
img {
    max-width: 100%;
    height: auto;
}
```

`height: auto` gjør at bildet beholder formen sin.

## Gode alt-tekster

| Bra | Ikke bra | Hvorfor |
|---|---|---|
| Rød hytte ved et islagt vann | bilde | sier ikke hva det viser |
| Søylediagram: flest medlemmer i 2026 | diagram.png | filnavnet hjelper ingen |

Er bildet bare pynt, skriver du `alt=""`. Da hopper skjermleseren over det. Ikke la `alt` mangle helt.

## Lenker

```html
<a href="om.html">Om turlaget</a>
<a href="https://www.yr.no" target="_blank" rel="noopener noreferrer">Værmelding på Yr</a>
<a href="#kontakt">Gå til kontaktinformasjon</a>
```

| Lenke | Går til |
|---|---|
| `om.html` | en annen side på samme nettsted |
| `https://…` | et annet nettsted |
| `#kontakt` | elementet med `id="kontakt"` på samme side |

Lenker til egne sider åpnes i samme fane. Lenker til andre nettsteder kan åpnes i ny fane med `target="_blank"`. Skriv da også `rel="noopener noreferrer"`. Den nye siden får ikke styre fanen din, og den får ikke vite hvilken side brukeren kom fra.

Skriv lenketekster som forteller hvor lenken går. «Klikk her» sier ingenting til den som får lest opp bare lenkene.

## Et bilde som lenke

```html
<a href="index.html">
    <img src="src/logo.png" alt="Turlaget Støvelen, til startsiden">
</a>
```

Når et bilde er det eneste innholdet i lenken, må alt-teksten fortelle hvor lenken går.

## Lov til å bruke bildet?

Andres bilder er beskyttet av opphavsretten, også når de er lette å finne. Bruk egne bilder eller bilder med en lisens som gir deg lov, for eksempel Creative Commons. Skriv alltid hvem som har laget bildet, og hvor det er hentet.

Spør alltid folk om lov før du publiserer bilder av dem.

## Når bildet ikke vises

1. Er stien riktig, regnet fra HTML-filen?
2. Er filnavnet skrevet likt, også store og små bokstaver?
3. Er filendelsen riktig, for eksempel `.jpg` eller `.jpeg`?

Høyreklikk på siden, velg «Inspiser», og se i konsollen. Der står det hvilken fil som ikke ble funnet.
