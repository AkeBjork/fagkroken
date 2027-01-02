---
quiz:
    - type: flervalg
      tekst: Hva er en informasjonskapsel?
      valg: [En liten tekst som nettleseren lagrer og sender tilbake til nettstedet, Et virus, Et program som kjører på serveren, Et bilde på nettsiden]
      riktig: 1
      hint: På engelsk heter det «cookie».
      forklaring: Den gjør at serveren kjenner igjen nettleseren din.
    - type: flervalg
      tekst: Hvilken informasjonskapsel trenger ikke samtykke?
      valg: [En som husker hva du har i handlekurven, En som følger deg for å vise annonser, En fra et annonsenettverk, En som måler interessene dine]
      riktig: 1
      hint: Hva trengs for at tjenesten du har bedt om, skal virke?
      forklaring: Nødvendige informasjonskapsler er unntatt. Andre krever at du sier ja først.
    - type: flervalg
      tekst: Hva er en tredjepartskapsel?
      valg: [En kapsel fra et annet nettsted enn det du besøker, Den tredje kapselen som lagres, En kapsel som varer i tre dager, En kapsel laget av brukeren]
      riktig: 1
      hint: Du er den ene parten, og nettstedet er den andre.
      forklaring: Den kan for eksempel komme fra et annonseselskap og brukes til å kjenne deg igjen på flere nettsteder.
    - type: flervalg
      tekst: Hva er et gyldig samtykke?
      valg: [Brukeren velger selv «ja» etter å ha fått vite hva det gjelder, Boksen er krysset av på forhånd, Brukeren fortsetter å rulle på siden, «Nei» er gjemt bak flere trykk]
      riktig: 1
      hint: Det skal være frivillig, informert og aktivt.
      forklaring: Det skal være like lett å si nei som ja, og det skal gå an å ombestemme seg.
---

En informasjonskapsel (cookie) er en liten tekst nettstedet lagrer i nettleseren din. Nettleseren sender den tilbake hver gang du besøker nettstedet.

## Hvorfor trengs de?

Serveren husker ikke hvem som spurte sist. Uten en form for lagring ville du blitt logget ut hver gang du byttet side. Informasjonskapselen er som en garderobelapp: Den viser at du er den samme som i stad.

<div class="diagram"><svg viewBox="0 0 340 236" width="340" height="236" role="img" aria-labelledby="kapsel-tittel kapsel-tekst"><title id="kapsel-tittel">Slik virker en informasjonskapsel</title><desc id="kapsel-tekst">Nettleseren besøker siden. Serveren svarer med siden og en kapsel. Ved neste besøk sender nettleseren kapselen med.</desc><defs><marker id="kapsel-spiss" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="spiss" d="M0 0L10 5L0 10z"/></marker></defs><g class="form"><rect x="1" y="1" width="120" height="40"/><rect x="219" y="1" width="120" height="40"/></g><g text-anchor="middle"><text x="61" y="26">Nettleser</text><text x="279" y="26">Server</text><text x="170" y="78">1. Besøker siden</text><text x="170" y="134">2. Siden + kapsel</text><text x="170" y="190">3. Ny side + kapsel</text></g><path class="pil" d="M61 41V232M279 41V232" stroke-dasharray="4 5"/><path class="pil" d="M63 88H276" marker-end="url(#kapsel-spiss)"/><path class="pil" d="M277 144H64" marker-end="url(#kapsel-spiss)"/><path class="pil" d="M63 200H276" marker-end="url(#kapsel-spiss)"/></svg></div>

## Ulike typer

| Type | Betyr |
|---|---|
| øktkapsel | slettes når nettleseren lukkes |
| varig kapsel | blir liggende til en bestemt dato |
| førstepartskapsel | kommer fra nettstedet du besøker |
| tredjepartskapsel | kommer fra noen andre, ofte et annonseselskap |

## Hva brukes de til?

- **Nødvendig:** holde deg innlogget, huske handlekurven.
- **Statistikk:** telle besøk og se hvilke sider som er populære.
- **Markedsføring:** følge deg fra nettsted til nettsted for å vise annonser som passer deg.

Ligger det samme annonseselskapet på mange nettsteder, kan det kjenne igjen nettleseren din alle stedene. Slik lages en profil av interessene dine.

## Hva sier loven?

Ekomloven krever at du sier ja før noe lagres eller leses på utstyret ditt. Unntaket er det som er nødvendig for å levere tjenesten du har bedt om. Reglene gjelder også lignende teknikker, som localStorage.

Samtykket må følge kravene i [GDPR](../../personvern/gdpr/):

- **Frivillig:** det skal gå an å si nei.
- **Informert:** du får vite hva som lagres, hvorfor og hvem som får det.
- **Aktivt:** ingen bokser er krysset av på forhånd.
- **Kan trekkes tilbake:** det skal være like lett som å si ja.

## Lag en lapp om samtykke

```html
<div id="samtykke">
    <p>Kan vi lagre hvilke sider du besøker, for å lage statistikk?</p>
    <button type="button" id="ja">Ja</button>
    <button type="button" id="nei">Nei</button>
</div>
```

```js
"use strict";
// Spør om samtykke én gang og husker svaret
const consentEl = document.querySelector("#samtykke");
const yesEl = document.querySelector("#ja");
const noEl = document.querySelector("#nei");

if (localStorage.getItem("samtykke") !== null) {
    consentEl.hidden = true;
}

function saveConsent(event) {
    localStorage.setItem("samtykke", event.target.id);
    consentEl.hidden = true;
}

yesEl.addEventListener("click", saveConsent);
noEl.addEventListener("click", saveConsent);
```

De to knappene bør være like tydelige. Statistikken må ikke starte før svaret er «ja».

## Hva kan du gjøre selv?

- Velg «Bare nødvendige» når du får spørsmålet.
- Slett informasjonskapsler i innstillingene av og til.
- Slå av tredjepartskapsler i nettleseren.
- Bruk privat vindu på maskiner du deler med andre, og logg ut.
