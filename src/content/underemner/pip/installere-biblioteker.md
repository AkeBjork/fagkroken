---
quiz:
    - type: flervalg
      tekst: Hvilket av disse må installeres med pip?
      valg: [matplotlib, random, math, csv]
      riktig: 1
      hint: Tre av dem følger med Python.
      forklaring: matplotlib er laget av andre og hentes fra nettet.
    - type: flervalg
      tekst: 'Hvorfor er `python -m pip install` tryggere enn `pip install`?'
      valg: [Biblioteket havner i den Python-versjonen du bruker, Nedlastingen går fortere, Du slipper internett, Du får alltid eldste versjon]
      riktig: 1
      hint: Mange maskiner har flere Python-versjoner.
      forklaring: Med `-m pip` brukes pip fra akkurat den Python-versjonen du skriver foran.
    - type: flervalg
      tekst: Hvorfor bør du sjekke navnet på et bibliotek nøye før du installerer det?
      valg: [Noen lager skadelige biblioteker med nesten like navn, Navnet bestemmer farten, Lange navn er ulovlige, pip retter skrivefeil selv]
      riktig: 1
      hint: Hva kan et program gjøre når det er installert?
      forklaring: Et bibliotek er kode fra andre som kjører på din maskin. Skriv av navnet fra den offisielle siden.
---

Biblioteker er ferdig kode som andre har laget. Noen følger med Python. Resten henter du med pip.

## Følger med eller ikke?

| Følger med | Må installeres |
|---|---|
| `random` | `pygame` |
| `math` | `matplotlib` |
| `csv` | |
| `pathlib` | |

De som følger med, kalles standardbiblioteket. Resten ligger på PyPI, en stor samling på nettet.

## Installere

Skriv i terminalen i VS Code:

```text
python -m pip install pygame matplotlib
```

Virker ikke `python`, prøver du `py` på Windows eller `python3` på Mac. Bruk den samme kommandoen hver gang.

## Hvorfor python -m pip?

En maskin kan ha flere Python-versjoner, og hver av dem har sin egen pip. Skriver du bare `pip`, kan biblioteket havne i feil versjon. `-m` betyr «kjør modulen i denne Python-en».

## Nyttige kommandoer

| Kommando | Gjør |
|---|---|
| `python --version` | viser versjonen |
| `python -m pip list` | viser alt som er installert |
| `python -m pip show pygame` | viser versjon og plassering |
| `python -m pip install --upgrade pip` | oppdaterer pip |

## Installert, men virker ikke

VS Code bruker trolig en annen Python enn den du installerte i.

1. Se nederst til høyre i VS Code hvilken versjon som er valgt.
2. Klikk på den, og velg 3.13.
3. Åpne en ny terminal, og kjør installeringen på nytt.
4. Lukk VS Code helt, og åpne det igjen.

Flere feilmeldinger og løsninger står på siden Installering i menyen.

## Er det trygt?

Alle kan legge ut biblioteker på PyPI. Et bibliotek kan gjøre alt du selv kan gjøre på maskinen.

- Skriv av navnet fra den offisielle siden til biblioteket. Noen lager skadelige kopier med en liten skrivefeil i navnet.
- Ikke installer noe bare fordi en KI eller en ukjent nettside foreslår det. En KI kan finne på navn som ikke finnes.
- Bruk ikke `sudo` med pip på Mac. Da får koden full tilgang til maskinen.

## Skriv ned hva du bruker

Noter hvilke biblioteker programmet ditt trenger, og hvilken versjon. Da kan andre kjøre det, og du kan oppgi dem på eksamen.
