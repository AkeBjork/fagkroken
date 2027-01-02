// Leser installeringshjelpen (B151). Feil i datafilen stopper byggingen.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { z } from 'astro/zod';

const system = z.enum(['windows', 'mac', 'begge']);
const steg = z.array(z.object({ system, tekst: z.string() })).min(1);

const skjema = z.object({
    kontrollert: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    verktoy: z.array(
        z.object({
            id: z.string().regex(/^[a-z0-9-]+$/),
            navn: z.string(),
            fag: z.array(z.string()).min(1),
            versjon: z.string().optional(),
            intro: z.string(),
            lenke: z.object({ tekst: z.string(), url: z.url() }),
            steg,
            sjekk: steg,
            problemer: z.array(z.object({ system, feil: z.string(), losning: z.string() })),
        }),
    ),
});

export function lesInstallering() {
    const resultat = skjema.safeParse(parse(readFileSync(join(process.cwd(), 'src', 'data', 'installering.yaml'), 'utf-8')));
    if (!resultat.success) throw new Error(`Installeringshjelpen (src/data/installering.yaml) har feil:\n${resultat.error.message}`);
    return resultat.data;
}

/** Trygg HTML: alt escapes, og bare `kode` blir til <code>. */
export const medKode = (tekst: string) =>
    tekst.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/`([^`]+)`/g, '<code>$1</code>');
