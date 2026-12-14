// Skjema for quizspørsmål i innholdsfilene (B86). Spørsmålene skrives i toppen av hvert underemne under «quiz:».
// Tekst, valg, hint og forklaring kan ha `kode` med bakvendte apostrofer. Navn i koden følger kodevelgeren.
import { z } from 'astro/zod';

const kode = z.object({
    sprak: z.enum(['js', 'python']),
    tekst: z.string().min(1),
});

const felles = {
    tekst: z.string().min(1),
    kode: kode.optional(),
    // Fagene spørsmålet gjelder, når det ikke har en kodeblokk som viser det (for eksempel [it2]).
    fag: z.array(z.string()).min(1).optional(),
    // Hint ved feil svar og forklaring etter riktig svar (B90).
    hint: z.string().min(1),
    forklaring: z.string().min(1),
};

export const quizSkjema = z
    .array(
        z.discriminatedUnion('type', [
            z.object({
                type: z.literal('flervalg'),
                ...felles,
                valg: z.array(z.string().min(1)).min(2),
                // Nummeret på det riktige valget, talt fra 1.
                riktig: z.number().int().min(1),
            }),
            z.object({
                type: z.literal('skriv'),
                ...felles,
                // Alle svar som godtas. Det første vises som riktig svar.
                svar: z.array(z.string().min(1)).min(1),
            }),
            z.object({
                type: z.literal('utskrift'),
                ...felles,
                tekst: z.string().min(1).default('Hva skriver programmet ut?'),
                kode,
                svar: z.array(z.string().min(1)).min(1),
            }),
        ]),
    )
    .superRefine((liste, ctx) => {
        liste.forEach((s, i) => {
            if (s.type === 'flervalg' && s.riktig > s.valg.length) {
                ctx.addIssue({ code: 'custom', path: [i, 'riktig'], message: `Spørsmål ${i + 1} har bare ${s.valg.length} valg.` });
            }
        });
    })
    .default([]);

export type QuizSporsmal = z.infer<typeof quizSkjema>[number];
