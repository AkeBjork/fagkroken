---
quiz:
    - type: flervalg
      tekst: Hva betyr universell utforming av en nettside?
      valg: [At så mange som mulig kan bruke den, At den finnes på alle språk, At den ser lik ut på alle skjermer, At den er laget for blinde]
      riktig: 1
      hint: Hvem er siden for?
      forklaring: Siden skal kunne brukes av alle, uansett syn, hørsel, motorikk, alder og utstyr.
    - type: flervalg
      tekst: Hva er minstekravet til kontrast for vanlig tekst?
      valg: ['4,5 : 1', '1 : 1', '2 : 1', '21 : 1']
      riktig: 1
      hint: 21 er det høyeste som er mulig, svart på hvitt.
      forklaring: Kravet på nivå AA er 4,5 mot 1. Stor tekst kan ha 3 mot 1.
    - type: flervalg
      tekst: Et skjema viser feil bare ved at feltet blir rødt. Hvorfor er det et problem?
      valg: [Noen ser ikke forskjell på fargene, Rødt er en stygg farge, Skjemaet kan ikke sendes, Rødt bruker mer strøm]
      riktig: 1
      hint: Hvordan får en skjermleserbruker vite om feilen?
      forklaring: Farge alene er ikke nok. Skriv også hva som er feil.
    - type: flervalg
      tekst: Hva bør du bruke til en knapp?
      valg: ['`<button>`', '`<div>` med en lytter', '`<span>`', '`<img>` uten alt-tekst']
      riktig: 1
      hint: Hvilket element kan nås med Tab av seg selv?
      forklaring: '`<button>` virker med mus, tastatur og skjermleser uten ekstra kode.'
---

Universell utforming betyr at så mange som mulig kan bruke siden, uansett syn, hørsel, motorikk, alder eller utstyr. I Norge er det et lovkrav for de fleste nettsteder.

Det som er nødvendig for noen, er nyttig for mange. God kontrast hjelper også når du står i sollys.

## Hvordan bruker folk nettet?

| Hjelpemiddel | Nyttig for |
|---|---|
| skjermleser, som leser siden høyt | blinde og svaksynte |
| tastatur i stedet for mus | dem som ikke kan bruke mus |
| forstørring til 200 % eller mer | svaksynte |
| teksting av video | døve og hørselshemmede, og alle på bussen |
| øyestyring og brytere | dem som har lite bevegelse i hendene |

## Fire områder

| Område | Tiltak | Hvem det hjelper |
|---|---|---|
| Lesbarhet | god kontrast, skrift i `rem`, luft mellom linjene | svaksynte og alle andre |
| Skjermleser | alt-tekst, `lang="no"`, riktige overskrifter, `<nav>` og `<main>` | blinde |
| Tastatur | synlig fokus, logisk rekkefølge, `<button>` | dem som ikke bruker mus |
| Mobil og zoom | fleksible bredder og store trykkflater | mobilbrukere og svaksynte |

Skal du forklare tiltakene dine, velg fra ulike områder. Alt-tekst og `<nav>` hører begge til skjermleser.

## Lesbarhet

Teksten må skille seg tydelig fra bakgrunnen. Kontrastforholdet skal være minst 4,5 : 1 for vanlig tekst og 3 : 1 for stor tekst. Sjekk fargene med et gratis verktøy, for eksempel WebAIM Contrast Checker.

Bruk aldri bare farge til å vise noe viktig. Skriv det også.

```html
<p class="feil">Feil: Skriv inn en e-postadresse med @.</p>
```

## Skjermleser

```html
<body>
    <a class="hopp" href="#hoved">Hopp til hovedinnhold</a>
    <header>
        <p>Turlaget Støvelen</p>
    </header>
    <nav>
        <a href="index.html">Hjem</a>
    </nav>
    <main id="hoved">
        <h1>Turer i mai</h1>
        <img src="src/topp.jpg" alt="Fire personer hviler ved en varde">
    </main>
</body>
```

- `<nav>`, `<main>` og `<footer>` gjør at brukeren kan hoppe rett til en del.
- Overskriftene virker som en innholdsfortegnelse.
- Lenken «Hopp til hovedinnhold» sparer tastaturbrukere for å gå gjennom hele menyen på hver side.

## Tastatur

Tab flytter til neste lenke eller knapp, Shift + Tab går tilbake, og Enter velger. Brukeren må alltid se hvor hen er:

```css
/* Tydelig ramme rundt det som er valgt med tastaturet */
a:focus-visible,
button:focus-visible {
    outline: 3px solid #b45309;
    outline-offset: 2px;
}
```

Rekkefølgen følger HTML-en. Skriv derfor elementene i den rekkefølgen de skal brukes.

## Skjemaer

Hvert felt trenger en `<label>`. Da leser skjermleseren opp hva feltet er til, og et klikk på teksten velger feltet.

```html
<label for="epost">E-post</label>
<input type="email" id="epost">
```

## Test selv

1. Legg bort musen. Kan du bruke hele siden med Tab og Enter?
2. Zoom til 200 %. Kan alt fortsatt leses uten å rulle sidelengs?
3. Skru på Skjermleser i Windows (Ctrl + Windows + Enter) eller VoiceOver på Mac.
4. Sjekk kontrasten på tekst og knapper.

Automatiske verktøy finner noen feil, men ikke alle. De vet for eksempel ikke om alt-teksten er god.

## Reglene

Kravene bygger på WCAG, en internasjonal standard. Uutilsynet kontrollerer norske nettsteder og kan gi dagbøter til dem som ikke retter feil.

## Forklar tiltakene

Si hva du har gjort, hvor i koden det er, og hvem det hjelper: «Alle lenker har synlig fokus med `:focus-visible` i `style.css`. Det hjelper dem som bruker tastatur i stedet for mus.»
