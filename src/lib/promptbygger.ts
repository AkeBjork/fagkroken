// Tekstene i promptbyggeren (B81, B113-B116): leser og sjekker src/data/promptbygger.yaml.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { z } from 'astro/zod';

const valg = z.object({
    id: z.string().regex(/^[a-z]+$/),
    navn: z.string(),
    hjelp: z.string(),
});

const skjema = z.object({
    felles: z.object({
        start: z.string(),
        startTeori: z.string(),
        emne: z.string(),
        heleFaget: z.string(),
        kodestil: z.string(),
        slutt: z.array(z.string()).min(1),
    }),
    nivaer: z.array(valg.extend({ prompt: z.string() })).length(3),
    hjelpetyper: z.array(valg.extend({ prompt: z.array(z.string()).min(1), slutt: z.string().optional(), elev: z.string().optional() })).min(1),
    klasseregler: z.record(z.string(), z.array(z.string()).min(1)),
    side: z.object({ hvor: z.string(), personvern: z.string(), eksamen: z.string(), forvent: z.array(z.string()).min(1) }),
});

export type Promptbygger = z.infer<typeof skjema>;

/** Leser tekstene. Stopper byggingen med en norsk melding hvis noe er feil. */
export function lesPromptbygger(): Promptbygger {
    const fil = join(process.cwd(), 'src', 'data', 'promptbygger.yaml');
    const resultat = skjema.safeParse(parse(readFileSync(fil, 'utf-8')));
    if (!resultat.success) throw new Error(`Promptbyggeren (src/data/promptbygger.yaml) har feil:\n${resultat.error.message}`);
    return resultat.data;
}
