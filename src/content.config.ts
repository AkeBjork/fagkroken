// Innholdssamlingene til Fagkroken. Astro sjekker hver fil mot skjemaet når siden bygges.
// Sammenhengen mellom samlingene (for eksempel at et emne finnes) sjekkes i src/lib/innhold.ts.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';
import { quizSkjema } from './lib/quizskjema';

// Adresser: små bokstaver, tall og bindestrek, uten æøå (B10).
const adresse = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Bare a–z, 0–9 og bindestrek');

const fag = defineCollection({
    loader: file('src/data/fag.yaml'),
    schema: z.object({
        navn: z.string(),
        kortnavn: z.string(),
        programmeringssprak: z.array(z.enum(['javascript', 'python'])),
        rekkefolge: z.number(),
    }),
});

const emner = defineCollection({
    loader: file('src/data/emner.yaml'),
    schema: z.object({
        id: adresse,
        tittel: z.string(),
        fag: z.array(z.string()).min(1),
        type: z.enum(['standard', 'fordypning', 'eksamen']),
        // false for teoriemner uten kode (B117).
        kode: z.boolean().default(true),
        underemner: z.array(
            z.object({
                id: adresse,
                tittel: z.string(),
                fag: z.array(z.string()).min(1).optional(),
            }),
        ),
    }),
});

const bokkobling = defineCollection({
    loader: file('src/data/bokkobling.yaml'),
    schema: z.object({
        fag: z.string(),
        kapittel: z.string(),
        emner: z.array(z.string()).min(1),
    }),
});

// Selve teksten i hvert underemne: src/content/underemner/<emne>/<underemne>.md
const underemner = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/underemner' }),
    schema: z.object({
        // Språkkode, klar for engelsk senere (B30).
        sprak: z.enum(['nb', 'en']).default('nb'),
        // Quiz nederst på underemnet og samlet på emnesiden (B86, B88).
        quiz: quizSkjema,
    }),
});

// Øvingsoppgaver (B85, B97-B99): src/content/oppgaver/<emne>/<underemne>/<oppgave>.md
// Teksten deles med overskriftene «## Hint» og «## Løsning» (eller «## Løsning 1», «## Løsning 2» …).
const oppgaver = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/oppgaver' }),
    schema: z.object({
        tittel: z.string(),
        niva: z.enum(['grunnleggende', 'middels', 'utfordring']),
        // Rekkefølgen på underemnet. Lavest først.
        rekkefolge: z.number(),
        // Svarene testen skriver inn når løsningen bruker input() eller prompt(). Vises ikke på siden.
        inndata: z.array(z.string()).optional(),
        // Fagene oppgaven gjelder. Uten fag gjelder den alle fagene i emnet.
        fag: z.array(z.string()).min(1).optional(),
    }),
});

// Kort eksempel som vises når et ord trykkes på (B101). Utskriften kan være lik eller ulik i språkene.
const eksempel = z.object({ js: z.string().optional(), python: z.string().optional() });
const utskrift = z.union([z.string(), z.object({ js: z.string().optional(), python: z.string().optional() })]);

// Kodeord som kan trykkes på (B101-B103): src/data/kodeord.yaml
const kodeord = defineCollection({
    loader: file('src/data/kodeord.yaml'),
    schema: z.object({
        ord: z.string(),
        sok: z.array(z.string().min(1)).min(1),
        sprak: z.array(z.enum(['js', 'python'])).min(1),
        forklaring: z.string(),
        eksempel: eksempel,
        utskrift: utskrift.optional(),
    }),
});

// Begrepslisten (B13, B13b). Godkjenningene ligger i src/data/godkjenninger.json (B105), kommentarene bare lokalt.
const niva = z.enum(['pensum', 'bra']);

const begreper = defineCollection({
    loader: file('src/data/begreper.yaml'),
    schema: z.object({
        begrep: z.string(),
        // Engelsk term i parentes når den er vanligere i norske IT-yrker enn den norske (B112).
        engelsk: z.string().optional(),
        // false for ord som også er vanlige ord («teller», «steg»): da blir de ikke knapper i teksten (B101).
        iTeksten: z.boolean().default(true),
        definisjon: z.string(),
        // Tillegg til definisjonen for hvert språk. Vises bare for faget som er valgt (B108).
        iSprak: z.object({ js: z.string().optional(), python: z.string().optional() }).optional(),
        kilde: z.object({
            type: z.enum(['laereboka', 'udir', 'dokumentasjon', 'laereren']),
            tekst: z.string().optional(),
            lenke: z.url().optional(),
        }),
        fag: z.array(z.string()).min(1),
        emne: z.string(),
        // Pensum eller bra å vite (B141), likt for alle fag eller ett nivå per fag. Mangler det, er nivået ikke bestemt.
        niva: z.union([niva, z.object({ it1: niva, it2: niva })]).optional(),
        // Andre ord som søket finner, uten at de vises.
        sok: z.array(z.string()).default([]),
        // Lenke til en bredere forklaring, skrevet som emne/underemne.
        lesMer: z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+$/).optional(),
        eksempel: eksempel.optional(),
        utskrift: utskrift.optional(),
    }),
});

export const collections = { fag, emner, bokkobling, underemner, oppgaver, begreper, kodeord };
