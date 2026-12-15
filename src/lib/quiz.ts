// Gjør quizspørsmålene klare når siden bygges (B86, B88-B90):
// kode med farger og linjenummer, `kode` i teksten, navn etter kodevelgeren og hvilke fag spørsmålet hører til.
import type { Fag } from './innhold';
import { fagAttributt } from './innhold';
import { kodeHtml } from './kode';
import { byttNavnIHtml, kodestiler, tekstVarianter, type Kodestil } from './ordbok';
import type { QuizSporsmal } from './quizskjema';

export interface ForberedtSporsmal {
    type: QuizSporsmal['type'];
    tekst: string;
    kode?: string;
    valg: string[];
    /** Flervalg: indeksen til det riktige valget, talt fra 0. */
    riktig?: number;
    /** Svar som godtas, i hver kodestil. */
    svar?: Record<Kodestil, string[]>;
    /** Det første godtatte svaret som HTML, med navn etter kodevelgeren. */
    fasit?: string;
    flereLinjer: boolean;
    hint: string;
    forklaring: string;
    /** Verdien til data-fag når spørsmålet bare gjelder noen fag (B23). */
    fag?: string;
    /** Språket spørsmålet gjelder, når det bare gjelder ett («JavaScript» eller «Python»). Vises ved spørsmålet (F1). */
    sprak?: string;
    /** Underemnet spørsmålet kommer fra. Brukes til å spre den blandede repetisjonen på emnesiden (F12). */
    gruppe?: string;
}

const sprakNavn = { js: 'javascript', python: 'python' } as const;
const visningsnavn: Record<string, string> = { javascript: 'JavaScript', python: 'Python' };

const escape = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Tekst med `kode` som HTML. Navn i koden følger kodevelgeren. */
function tekstHtml(tekst: string, kilde: string): string {
    const html = escape(tekst).replace(/`([^`]+)`/g, '<code>$1</code>');
    return byttNavnIHtml(html, kilde);
}

export async function forberedQuiz(sporsmal: QuizSporsmal[], kilde: string, fag: Fag[]): Promise<ForberedtSporsmal[]> {
    const alleFag = fag.map((f) => f.id);
    return Promise.all(
        sporsmal.map(async (s) => {
            const fagForSporsmal = s.fag
                ? s.fag
                : s.kode
                ? fag.filter((f) => (f.data.programmeringssprak as string[]).includes(sprakNavn[s.kode!.sprak])).map((f) => f.id)
                : alleFag;
            const ut: ForberedtSporsmal = {
                type: s.type,
                tekst: tekstHtml(s.tekst, kilde),
                kode: s.kode ? await kodeHtml(s.kode.tekst, s.kode.sprak, kilde) : undefined,
                valg: [],
                flereLinjer: false,
                hint: tekstHtml(s.hint, kilde),
                forklaring: tekstHtml(s.forklaring, kilde),
                fag: fagForSporsmal.length < alleFag.length ? fagAttributt(fagForSporsmal) : undefined,
            };
            // Språket vises når spørsmålet gjelder ett språk, så eleven slipper å gjette ut fra koden (F1).
            const sprakene = s.kode
                ? [sprakNavn[s.kode.sprak]]
                : [...new Set(fag.filter((f) => fagForSporsmal.includes(f.id)).flatMap((f) => f.data.programmeringssprak as string[]))];
            if (fagForSporsmal.length < alleFag.length && sprakene.length === 1) ut.sprak = visningsnavn[sprakene[0]] ?? sprakene[0];
            if (s.type === 'flervalg') {
                ut.valg = s.valg.map((v) => tekstHtml(v, kilde));
                ut.riktig = s.riktig - 1;
            } else {
                const varianter = s.svar.map(tekstVarianter);
                ut.svar = Object.fromEntries(kodestiler.map((k) => [k, varianter.map((v) => v[k])])) as Record<Kodestil, string[]>;
                ut.fasit = byttNavnIHtml(`<code>${escape(s.svar[0])}</code>`, kilde);
                ut.flereLinjer = s.type === 'utskrift' || s.svar.some((x) => x.includes('\n'));
            }
            return ut;
        }),
    );
}
