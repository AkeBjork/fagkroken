// Velger språkfil. Bare norsk finnes nå (B30). Når engelsk kommer, velges språket her.
import { nb } from './nb';

export const sprakkode = 'nb';
export const t = nb;

/** Slår sammen en liste med «og» før siste ledd: «IT1 og IT2», «IT1, IT2 og Matte». */
export function liste(deler: string[]): string {
    if (deler.length <= 1) return deler.join('');
    return `${deler.slice(0, -1).join(', ')} ${t.emner.og} ${deler.at(-1)}`;
}
