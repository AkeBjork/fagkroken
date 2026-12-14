// Hjelp til testene: hvilke begreper læreren har godkjent nå (B105).
// Testene skal ikke avhenge av hva som tilfeldigvis er godkjent, så de regner det ut fra dataene.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { godkjenteNokler } from '../src/lib/godkjenning.mjs';

interface Begrep {
    id: string;
    begrep: string;
    engelsk?: string;
    emne: string;
}

export function godkjenteBegreper(emne?: string): string[] {
    const godkjente = godkjenteNokler();
    const alle: Begrep[] = parse(readFileSync(join(process.cwd(), 'src', 'data', 'begreper.yaml'), 'utf-8'));
    return alle
        .filter((b) => godkjente.has(`begrep/${b.id}`) && (!emne || b.emne === emne))
        .map((b) => (b.engelsk ? `${b.begrep} (${b.engelsk})` : b.begrep));
}
