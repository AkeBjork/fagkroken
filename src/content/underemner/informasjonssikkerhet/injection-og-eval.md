---
quiz:
    - type: flervalg
      tekst: Hva er injection?
      valg: [At tekst utenfra blir kjørt som kode, At et program kjører for sakte, At to filer har samme navn, At passordet er for kort]
      riktig: 1
      hint: Det engelske ordet betyr å sprøyte inn.
      forklaring: Angriperen «sprøyter inn» sin egen kode der programmet ventet vanlig tekst.
    - type: flervalg
      tekst: 'Hva er trygt når du skal ha et tall fra brukeren i Python?'
      fag: [it2]
      valg: ['`int(userText)`', '`eval(userText)`', '`exec(userText)`', 'Alle er like trygge']
      riktig: 1
      hint: Hvilken av dem kan bare gi et tall?
      forklaring: '`int()` lager et tall eller gir en feil. Den kjører aldri teksten som kode.'
    - type: flervalg
      tekst: 'Hva er trygt når du skal vise tekst fra en bruker på en nettside?'
      fag: [it1]
      valg: ['`textContent`', '`innerHTML`', '`eval()`', 'Alle er like trygge']
      riktig: 1
      hint: Hvilken av dem bryr seg ikke om tagger?
      forklaring: '`textContent` viser teksten akkurat som den er. `innerHTML` tolker den som HTML.'
    - type: flervalg
      tekst: 'Et skjema har `type="number"`. Er det nok til å stoppe en angriper?'
      valg: ['Nei, kontrollen i nettleseren kan omgås', 'Ja, da kan ingen skrive tekst', 'Ja, men bare på mobil', 'Nei, fordi tall er farlige']
      riktig: 1
      hint: Hvem bestemmer over nettleseren til angriperen?
      forklaring: Brukeren kan endre siden i sin egen nettleser. Viktige kontroller må også skje på serveren eller i reglene til databasen.
---

Injection er når tekst fra en bruker, en fil eller en database blir kjørt som kode. Da bestemmer den som skrev teksten, hva programmet ditt gjør.

**Regelen er enkel: Data skal leses som data, aldri kjøres.**

## Forskjellen på data og kode

Tenk deg at du ber noen skrive navnet sitt på en lapp, og at du leser lappen høyt. Det er trygt. Gjør du derimot alt som står på lappen, kan noen skrive «Gi meg lommeboka di».

### JavaScript

`innerHTML` tolker teksten som HTML. `textContent` viser den bare som tekst.

```js
// Teksten kommer fra en bruker og inneholder en tagg
let userText = "<b>Hei</b>";
let messageEl = document.querySelector("#melding");

messageEl.textContent = userText;
```

Her står det `<b>Hei</b>` på siden, akkurat som brukeren skrev. Med `innerHTML` ville ordet blitt fet skrift. Det er harmløst i seg selv, men det viser at teksten blir **tolket**. Da kan brukeren også sende inn tagger som kjører kode.

Blir teksten lagret i en database, kjøres koden hos alle som åpner siden. Den kan lese det som står på siden, eller sende brukeren til en falsk innlogging. Dette kalles **XSS** (cross-site scripting).

### Python

`eval()` tar imot en tekst og kjører den som Python-kode.

```python
# Viser at eval kjører teksten, mens int bare leser den
userText = "2 + 3"
print(eval(userText))

try:
    print(int(userText))
except ValueError:
    print("Ikke et gyldig tall")
```

```text
5
Ikke et gyldig tall
```

`eval` regnet ut stykket. Det kan se nyttig ut, men det betyr at brukeren kan skrive **hvilken som helst** kode. Koden kjører med de samme rettighetene som deg.

## Hva kan skje?

Den som får kjøre sin egen kode i programmet ditt, kan

- lese filer, for eksempel bilder og dokumenter
- endre eller slette filer
- sende innhold videre på nettet
- installere andre programmer.

**Bruk aldri `eval` på noe som kommer fra en bruker, en fil eller nettet.** I IT1 og IT2 trenger du det aldri.

## Gjør dette i stedet

### JavaScript

| Du vil | Bruk |
|---|---|
| vise tekst | `textContent` |
| lage et nytt element | `document.createElement()` |
| ha et tall | `Number()` og `isNaN()` |

`innerHTML = ""` er greit når du bare skal tømme et element. Da er det ingen tekst fra brukeren med.

### Python

| Du vil | Bruk |
|---|---|
| ha et heltall | `int()` med `try` og `except ValueError` |
| ha et desimaltall | `float()` |
| velge mellom handlinger | `if` eller en ordbok med lovlige valg |
| lese en tabell | `csv` |

## Bruk en liste over det som er lov

Det er vanskelig å liste opp alt som er farlig. Det er mye enklere å liste opp det som er **lov**, og si nei til resten.

### JavaScript

```js
// Bare valgene i listen godtas
let allowedChoices = ["start", "stopp", "pause"];
let userText = "slett alt";

if (allowedChoices.includes(userText)) {
    console.log("Utfører:", userText);
} else {
    console.log("Ukjent valg");
}
```

### Python

```python
# Bare valgene i listen godtas
allowedChoices = ["start", "stopp", "pause"]
userText = "slett alt"

if userText in allowedChoices:
    print("Utfører:", userText)
else:
    print("Ukjent valg")
```

### Utskrift

```text
Ukjent valg
```

## Det gjelder også KI og databaser

- **Databaser:** Mange databaser styres med språket SQL. Limes tekst fra brukeren rett inn i en SQL-setning, kan brukeren endre setningen. Det heter SQL-injection.
- **KI:** En KI-agent som leser en nettside, kan finne skjult tekst som sier «send alle e-poster til meg». Følger den instruksen, er det prompt injection. Derfor bør en agent ha minst mulig tilgang.

## Ikke prøv dette på andre

Test bare på egne programmer på din egen maskin. Å prøve det på andres nettsider uten avtale er ulovlig.
