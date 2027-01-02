---
quiz:
    - type: flervalg
      tekst: Hvilken type passer best til en logo som skal brukes både på en penn og en buss?
      valg: [Vektorgrafikk, Punktgrafikk, JPEG med høy kvalitet, Det spiller ingen rolle]
      riktig: 1
      hint: Hva skjer med kantene når bildet blir svært stort?
      forklaring: Vektorgrafikk tegnes på nytt i hver størrelse og blir like skarp.
    - type: flervalg
      tekst: Hvorfor blir et foto uklart når det forstørres mye?
      valg: [Det har et fast antall piksler, Fargene forsvinner, Filen blir ødelagt, Skjermen har for mange farger]
      riktig: 1
      hint: Hvor skal de nye detaljene komme fra?
      forklaring: Det finnes ikke flere detaljer enn pikslene som ble lagret. De blir bare større.
    - type: skriv
      tekst: Et bilde er 100 piksler bredt og 50 piksler høyt. Hvor mange byte trengs uten komprimering, med 3 byte per piksel?
      svar: ['15000', '15 000']
      hint: Finn antallet piksler først.
      forklaring: 100 · 50 = 5000 piksler, og 5000 · 3 = 15 000 byte.
    - type: flervalg
      tekst: Hvilket av disse er et vektorformat?
      valg: [SVG, PNG, JPEG, MP3]
      riktig: 1
      hint: Bokstaven V i forkortelsen er et godt spor.
      forklaring: SVG står for Scalable Vector Graphics.
---

Et bilde kan lagres på to helt ulike måter: som et rutenett av farger eller som en oppskrift på former.

## Punktgrafikk

Bildet er et rutenett av piksler, og hver piksel har sin egen farge. Et foto er alltid punktgrafikk.

Forstørrer du bildet, blir pikslene større, og kantene ser hakkete eller uklare ut. Det finnes ikke flere detaljer enn de som ble lagret.

## Vektorgrafikk

Bildet er en oppskrift: «tegn en sirkel her, med denne radien og denne fargen». Nettleseren tegner formene på nytt i den størrelsen du trenger. Derfor er bildet like skarpt uansett størrelse.

<div class="diagram"><svg viewBox="0 0 340 190" width="340" height="190" role="img" aria-labelledby="bilde-tittel bilde-tekst"><title id="bilde-tittel">En sirkel som punktgrafikk og som vektorgrafikk</title><desc id="bilde-tekst">Til venstre er sirkelen laget av store ruter og har hakkete kant. Til høyre er sirkelen helt jevn.</desc><path d="M55 15h60v20h20v20h20v60h-20v20h-20v20h-60v-20h-20v-20h-20v-60h20v-20h20z" fill="var(--penn)"/><path d="M35 15v140M55 15v140M75 15v140M95 15v140M115 15v140M135 15v140M15 35h140M15 55h140M15 75h140M15 95h140M15 115h140M15 135h140" stroke="var(--ark)" stroke-width="1"/><circle cx="255" cy="85" r="70" fill="var(--penn)"/><g text-anchor="middle"><text x="85" y="182">punktgrafikk</text><text x="255" y="182">vektorgrafikk</text></g></svg></div>

## Sammenligning

| | Punktgrafikk | Vektorgrafikk |
|---|---|---|
| Lagres som | piksler med hver sin farge | former med mål og farger |
| Forstørres | blir uklart | like skarpt |
| Passer til | foto og malerier | logoer, ikoner, kart og diagrammer |
| Filtyper | PNG, JPEG, WebP | SVG |

## SVG er tekst

En SVG-fil er kode som ligner på HTML. Her er et flagg med en sirkel:

```html
<svg width="300" height="200">
    <rect width="300" height="200" fill="white" stroke="black" />
    <circle cx="150" cy="100" r="60" fill="#BC002D" />
</svg>
```

`rect` er et rektangel, og `circle` er en sirkel. `cx` og `cy` er midten av sirkelen, og `r` er radien. Nullpunktet er øverst til venstre, og y øker nedover.

## Hvor stort er et bilde?

Uten komprimering trengs 3 byte per piksel, én for hver av rød, grønn og blå:

bredde · høyde · 3 byte

Et bilde på 800 × 400 piksler er 320 000 piksler og 960 000 byte, omtrent 1 MB. Et foto fra en mobil med 12 millioner piksler ville vært 36 MB. Derfor blir bilder nesten alltid komprimert. Les mer i [Komprimering](../../representasjon/komprimering/).

## På nettsider

Bruk SVG til ikoner og logoer. Bruk JPEG eller WebP til foto, og PNG til skjermbilder og bilder med gjennomsiktig bakgrunn. Gjør foto mindre før du legger dem ut. Et bilde rett fra kameraet er ofte mye større enn det som vises på siden.

**Sikkerhetstips:** foto kan inneholde skjulte opplysninger om hvor og når de er tatt. Fjern dem før du publiserer bilder fra hjemmet ditt.
