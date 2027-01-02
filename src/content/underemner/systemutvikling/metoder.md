---
quiz:
    - type: flervalg
      tekst: Hva kjennetegner fossefallsmetoden?
      valg: [Hver fase gjøres ferdig før den neste starter, Programmet lages i korte runder, Det er ingen plan, Kunden koder selv]
      riktig: 1
      hint: Vann renner bare én vei.
      forklaring: Alt planlegges først, og det er vanskelig å gå tilbake.
    - type: flervalg
      tekst: Hva er en sprint?
      valg: [En kort arbeidsperiode med et bestemt mål, Den siste dagen før levering, Et møte hver morgen, Et program som måler hastighet]
      riktig: 1
      hint: Ordet brukes i smidige metoder.
      forklaring: En sprint varer ofte én til fire uker og slutter med noe som virker.
    - type: flervalg
      tekst: Kunden er usikker på hva de vil ha. Hvilken metode passer best?
      valg: ['Smidig, fordi kravene kan endres underveis', 'Fossefall, fordi alt er bestemt', 'Ingen metode', 'Fossefall, fordi det er billigst']
      riktig: 1
      hint: Hvor ofte får kunden se resultatet?
      forklaring: Kunden ser en ny versjon etter hver sprint og kan endre retning.
    - type: flervalg
      tekst: Hva viser en Kanban-tavle?
      valg: [Hvor langt hver oppgave er kommet, Hvor mange feil programmet har, Hvem som er sjef, Hvor mye programmet koster]
      riktig: 1
      hint: Lappene flyttes fra venstre mot høyre.
      forklaring: Hver oppgave er en lapp i en kolonne, for eksempel «Å gjøre», «Pågår» og «Ferdig».
---

Systemutvikling er arbeidet med å lage et program, fra idé til ferdig løsning. En metode hjelper gruppa med å planlegge, samarbeide og oppdage feil tidlig.

## Fossefall

Hver fase gjøres helt ferdig før den neste starter.

<div class="diagram"><svg viewBox="0 0 340 230" width="340" height="230" role="img" aria-labelledby="foss-tittel foss-tekst" font-size="15"><title id="foss-tittel">Fossefallsmetoden</title><desc id="foss-tekst">Fem faser under hverandre: krav, design, utvikling, testing og lansering. Pilene går bare nedover.</desc><defs><marker id="foss-spiss" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="spiss" d="M0 0L10 5L0 10z"/></marker></defs><rect class="form" x="1" y="1" width="116" height="34"/><text x="59" y="23" text-anchor="middle">1. Krav</text><path class="pil" d="M117 18H131V47" marker-end="url(#foss-spiss)"/><rect class="form" x="56" y="49" width="116" height="34"/><text x="114" y="71" text-anchor="middle">2. Design</text><path class="pil" d="M172 66H186V95" marker-end="url(#foss-spiss)"/><rect class="form" x="111" y="97" width="116" height="34"/><text x="169" y="119" text-anchor="middle">3. Utvikling</text><path class="pil" d="M227 114H241V143" marker-end="url(#foss-spiss)"/><rect class="form" x="166" y="145" width="116" height="34"/><text x="224" y="167" text-anchor="middle">4. Testing</text><path class="pil" d="M282 162H296V191" marker-end="url(#foss-spiss)"/><rect class="form" x="221" y="193" width="116" height="34"/><text x="279" y="215" text-anchor="middle">5. Lansering</text></svg></div>

- **Fordel:** Alt er bestemt og dokumentert, så det er lett å beregne tid og pris.
- **Ulempe:** Feil oppdages sent, og det er dyrt å endre noe.

## Smidig

Arbeidet deles i korte runder, kalt sprinter. Hver runde har planlegging, utvikling og testing, og den slutter med noe som virker.

<div class="diagram"><svg viewBox="0 0 340 208" width="340" height="208" role="img" aria-labelledby="smi-tittel smi-tekst" font-size="15"><title id="smi-tittel">Smidig metode</title><desc id="smi-tekst">En ring med fire steg: planlegge, utvikle, teste og vise fram. Etter det siste steget starter en ny sprint.</desc><defs><marker id="smi-spiss" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="spiss" d="M0 0L10 5L0 10z"/></marker></defs><rect class="form" x="112" y="1" width="116" height="36"/><text x="170" y="24" text-anchor="middle">Planlegge</text><rect class="form" x="223" y="85" width="116" height="36"/><text x="281" y="108" text-anchor="middle">Utvikle</text><rect class="form" x="112" y="169" width="116" height="36"/><text x="170" y="192" text-anchor="middle">Teste</text><rect class="form" x="1" y="85" width="116" height="36"/><text x="59" y="108" text-anchor="middle">Vise fram</text><path class="pil" d="M228 19H281V83" marker-end="url(#smi-spiss)"/><path class="pil" d="M281 121V187H230" marker-end="url(#smi-spiss)"/><path class="pil" d="M112 187H59V123" marker-end="url(#smi-spiss)"/><path class="pil" d="M59 85V19H110" marker-end="url(#smi-spiss)"/><text x="170" y="108" text-anchor="middle">Ny sprint</text></svg></div>

- **Fordel:** Kunden ser resultatet ofte, og planen kan endres.
- **Ulempe:** Det er vanskeligere å vite hvor mye det ender med å koste, og når det blir ferdig.

## Hva passer når?

| | Fossefall | Smidig |
|---|---|---|
| Krav | klare fra start | kan endre seg |
| Endringer | vanskelig | lett |
| Kunden | mest i starten | med hele veien |
| Feil | oppdages sent | oppdages tidlig |
| Eksempel | styring av et tog | en app for ungdom |

Mange blander metodene. Det viktigste er å kunne begrunne valget.

## Scrum og Kanban

**Scrum** er en smidig metode med faste roller og møter. Produkteieren bestemmer hva som er viktigst. Scrum-masteren hjelper gruppa med å følge metoden. Hver sprint slutter med at gruppa viser resultatet og snakker om hva som kan gjøres bedre.

**Kanban** er en tavle med lapper. Hver lapp er en oppgave, og den flyttes mot høyre.

| Å gjøre | Pågår | Testes | Ferdig |
|---|---|---|---|
| toppliste | poeng | meny | tegne brettet |

Ha få lapper i «Pågår». Da blir ting ferdige.

## Arbeidsmåter

- **Stand-up:** et kort møte der alle svarer på tre spørsmål. Hva har jeg gjort? Hva skal jeg gjøre? Hva står jeg fast på?
- **Parprogrammering:** én skriver, og den andre ser etter feil og tenker på helheten. Bytt ofte.
- **Brukerhistorier:** krav skrevet fra brukerens side: «Som spiller vil jeg se rekorden min, så jeg kan prøve å slå den.»

## I ditt eget prosjekt

Start med den minste versjonen som virker. Legg til én ting om gangen, og test hver gang.

| Versjon | Hva virker? |
|---|---|
| 1 | én figur kan flyttes |
| 2 | figuren kan samle mynter |
| 3 | poeng og tid |
| 4 | meny og toppliste |

Blir tiden knapp, leverer du den siste versjonen som virker. Skriv i loggen hva du ble ferdig med i hver runde.
