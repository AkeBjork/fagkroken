---
version: 1
slug: "src-layouts-grunnside-astro"
primary_target: "src/layouts/Grunnside.astro"
related_targets: ["src/pages/index.astro"]
---

# Overflate: hele siden (grunnoppsett, emner og underemner)

- Modus: Read (lesing og forståelse). Øving (quiz, flippkort) er Operate og kommer i iterasjon 4.
- Publikum og jobb: se PRODUCT.md. Mest PC i timen og hjemme, projektor, mobil til øving.
- Valgt i valgrunden 2026-12-13: «Rutearket», med lærerens endring: kodefarger som standardtemaet i VS Code, gjerne på lys bakgrunn.

## Direction contract

THESIS: Fagkroken er en ryddig kladdebok med ruter: rammen er arket eleven kjenner fra matte og IT, mens lesekolonnen er ren og hvit. Den nekter den vanlige dokumentasjonssiden med grå sidemeny og blå lenker.

OWN-WORLD: Hvitt ark. Ruter (lys blågrå) bare i rammen: toppfeltet med tittel og i tomme flater, aldri bak brødtekst. Rød marglinje, tynn og dempet, skiller margen fra teksten. Blå penn (#23408e-familien) er eneste aksent: overskrifter, lenker, valgt underemne, merknader i margen. Blekk nesten svart til brødtekst. Kode står på hvite «innlimte» lapper med tynn strek og en svak forskjøvet rute-skygge, i VS Code-farger (Light Modern / Dark Modern). Status med form: stiplet ramme betyr ikke kvalitetssikret. Mørk modus: arket blir mørk skifer med svake ruter, blå penn lysner.

STORY: Eleven ser straks hvor hen er (brødsmulesti over tittelen, underemnene i margen), leser en kort forklaring, sammenligner JavaScript og Python, kopierer koden og går videre med neste eller forrige nederst.

FIRST VIEWPORT: Toppfelt med ruter (cirka en fjerdedel av høyden på PC): Fagkroken og meny på én linje, brødsmulesti, stor blå tittel, statusmerke. Rød marglinje går ned fra toppfeltet. Venstre marg: underemnene i emnet, valgt i blått. Midten: lesekolonne cirka 66 tegn, 18 px. Høyre marg: begreper som blå penn-notater. På mobil: margen blir en liste over teksten, marglinjen går helt til venstre.

FORM: Rutearket, Impeccables eget forslag (pick), ikke terningens tildelte. seed:523ba7fc7b1c656f

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Tilpasninger etter sluttgjennomgangen (2026-12-14)

- Høyre marg med begreper er bygget etter at læreren så en prøve og sa «behold begrepene i høyre marg».
- Underemnene står under teksten på mobil, med en snarvei øverst. Læreren har sagt at mobil mest brukes til quiz og flippkort.
- Kodelappene har myk skygge i stedet for en forskjøvet skygge (kvalitetskravene). Kodefargene er light-plus og dark-plus, standardtemaet i VS Code.
- Toppfeltet er cirka 28 prosent av høyden på PC fordi merket «Ikke kvalitetssikret» må vises (B15).
