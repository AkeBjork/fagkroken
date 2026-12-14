// Promptbyggeren (B81, B113-B116): setter sammen prompten mens eleven velger. Alt skjer i nettleseren.
// Ingenting sendes eller lagres. Fag og emne kan komme fra adressen (?fag=it2&emne=lokker&underemne=for-lokker).
import { t } from '../i18n';
import { HENDELSE, hentKodestil, hentSkjulteFag } from './innstillinger';

interface Data {
    tekster: {
        felles: { start: string; startTeori: string; emne: string; heleFaget: string; kodestil: string; slutt: string[] };
        nivaer: { id: string; navn: string; prompt: string }[];
        hjelpetyper: { id: string; navn: string; prompt: string[]; slutt?: string; elev?: string }[];
        klasseregler: Record<string, string[]>;
    };
    fag: { id: string; navn: string; kortnavn: string; sprak: string }[];
    emner: { id: string; tittel: string; fag: string[]; kode: boolean; underemner: { id: string; tittel: string; fag: string[] }[] }[];
    ord: { heleFaget: string; heleEmnet: string; engelskeNavn: string; norskeNavn: string };
}

const skjema = document.querySelector<HTMLFormElement>('[data-promptbygger]');
if (skjema) {
    const d: Data = JSON.parse(skjema.dataset.promptbygger!);
    const emneValg = skjema.querySelector<HTMLSelectElement>('#ki-emne')!;
    const underValg = skjema.querySelector<HTMLSelectElement>('#ki-underemne')!;
    const ut = skjema.querySelector<HTMLTextAreaElement>('#ki-prompt')!;
    const elev = skjema.querySelector<HTMLElement>('#ki-elev')!;
    const status = skjema.querySelector<HTMLElement>('.ki-status')!;
    const valgt = (navn: string) => skjema.querySelector<HTMLInputElement>(`input[name="${navn}"]:checked`)?.value ?? '';
    const fyll = (s: string, verdier: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => verdier[k] ?? `{${k}}`);

    function alternativ(verdi: string, tekst: string) {
        const o = document.createElement('option');
        o.value = verdi;
        o.textContent = tekst;
        return o;
    }

    function visEmner() {
        const fag = valgt('fag');
        const for_ = emneValg.value;
        emneValg.replaceChildren(alternativ('', d.ord.heleFaget));
        for (const e of d.emner.filter((x) => x.fag.includes(fag))) emneValg.append(alternativ(e.id, e.tittel));
        emneValg.value = [...emneValg.options].some((o) => o.value === for_) ? for_ : '';
        visUnderemner();
    }

    function visUnderemner() {
        const fag = valgt('fag');
        const for_ = underValg.value;
        const emne = d.emner.find((e) => e.id === emneValg.value);
        underValg.replaceChildren(alternativ('', d.ord.heleEmnet));
        for (const u of emne?.underemner.filter((x) => x.fag.includes(fag)) ?? []) underValg.append(alternativ(u.id, u.tittel));
        underValg.value = [...underValg.options].some((o) => o.value === for_) ? for_ : '';
        underValg.disabled = !emne;
        lagPrompt();
    }

    function lagPrompt() {
        const fag = d.fag.find((f) => f.id === valgt('fag'))!;
        const niva = d.tekster.nivaer.find((n) => n.id === valgt('niva'))!;
        const hjelp = d.tekster.hjelpetyper.find((h) => h.id === valgt('hjelp'))!;
        const emne = d.emner.find((e) => e.id === emneValg.value);
        const under = emne?.underemner.find((u) => u.id === underValg.value);
        const { sprak, skrivemate } = hentKodestil();
        const f = d.tekster.felles;

        // Teoriemner uten kode får verken programmeringsspråk eller klasseregler (B117).
        const medKode = !emne || emne.kode;
        const kodedel = medKode
            ? [
                  'Klasseregler for koden:',
                  ...(d.tekster.klasseregler[fag.id] ?? []).map((r) => `- ${r}`),
                  `- ${fyll(f.kodestil, {
                      navn: sprak === 'nb' ? d.ord.norskeNavn : d.ord.engelskeNavn,
                      skrivemate: skrivemate === 'snake' ? 'snake_case' : 'camelCase',
                  })}`,
                  '',
              ]
            : [];

        const linjer = [
            fyll(medKode ? f.start : f.startTeori, { fag: fag.navn, sprak: fag.sprak }),
            emne ? fyll(f.emne, { emne: under ? `${emne.tittel}, ${under.tittel}` : emne.tittel }) : f.heleFaget,
            niva.prompt,
            '',
            ...hjelp.prompt,
            '',
            ...kodedel,
            ...f.slutt,
            ...(hjelp.slutt ? ['', hjelp.slutt] : []),
        ];
        ut.value = linjer.join('\n');
        elev.textContent = hjelp.elev ?? '';
        elev.hidden = !hjelp.elev;
        status.textContent = '';
    }

    // Startverdier: fra adressen, ellers det første faget som ikke er skjult i fagvelgeren.
    const adresse = new URLSearchParams(location.search);
    const fagRadio = [...skjema.querySelectorAll<HTMLInputElement>('input[name="fag"]')];
    const skjulte = hentSkjulteFag(fagRadio.map((r) => r.value));
    const startFag = fagRadio.find((r) => r.value === adresse.get('fag')) ?? fagRadio.find((r) => !skjulte.includes(r.value));
    if (startFag) startFag.checked = true;
    visEmner();
    if (adresse.get('emne')) {
        emneValg.value = adresse.get('emne')!;
        visUnderemner();
        if (adresse.get('underemne')) underValg.value = adresse.get('underemne')!;
    }
    lagPrompt();

    skjema.addEventListener('change', (e) => {
        const mal = e.target as HTMLElement;
        if (mal.matches('input[name="fag"]')) visEmner();
        else if (mal === emneValg) visUnderemner();
        else lagPrompt();
    });
    // Kodevelgeren kan endres i menyen mens siden er åpen.
    document.addEventListener(HENDELSE, lagPrompt);

    skjema.querySelector('.ki-kopier')!.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(ut.value);
            status.textContent = t.kiHjelp.kopiert;
        } catch {
            ut.focus();
            ut.select();
            status.textContent = t.kiHjelp.kunneIkkeKopiere;
        }
    });
}
