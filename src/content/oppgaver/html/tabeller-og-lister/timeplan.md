---
tittel: Timeplan med sammenslåtte celler
niva: utfordring
rekkefolge: 3
---

Lag denne planen for en helg på leir:

| | Lørdag | Søndag |
|---|---|---|
| 10-12 | Klatring | Kajakk |
| 12-13 | Felles lunsj begge dager | |
| 13-16 | Fri | Hjemreise |

a) «Felles lunsj» skal gå over begge dagene.

b) Både dagene og klokkeslettene skal være overskriftsceller.

c) Hvordan leser en skjermleser cellen «Kajakk» når overskriftene er riktige?

## Hint

Raden med lunsj har bare to celler: klokkeslettet og én bred celle.

Den øverste cellen til venstre er tom og trenger ikke være en overskrift.

## Løsning

```html
<table>
    <caption>Leirhelg</caption>
    <thead>
        <tr>
            <td></td>
            <th scope="col">Lørdag</th>
            <th scope="col">Søndag</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">10-12</th>
            <td>Klatring</td>
            <td>Kajakk</td>
        </tr>
        <tr>
            <th scope="row">12-13</th>
            <td colspan="2">Felles lunsj</td>
        </tr>
        <tr>
            <th scope="row">13-16</th>
            <td>Fri</td>
            <td>Hjemreise</td>
        </tr>
    </tbody>
</table>
```

Skjermleseren kan si noe som «Søndag, 10-12, Kajakk». Brukeren trenger ikke huske hvor i tabellen hen er.
