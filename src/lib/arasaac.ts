/**
 * Symbol search inside the words that ship with the app.
 *
 * What a family searches for stays on the device: nothing typed here is sent anywhere.
 * Symbols: ARASAAC (https://arasaac.org), CC BY-NC-SA.
 */
import { ALL_CORE_WORDS, getAllPhrases } from './vocabulary';

export interface ArasaacSymbol {
  _id: number;
  keywords: Array<{ keyword: string }>;
}

const idFrom = (url: string): number | null => {
  const m = /\/(\d+)_\d+\.png$/.exec(url);
  return m ? Number(m[1]) : null;
};

let symbols: ArasaacSymbol[] | null = null;

function allSymbols(): ArasaacSymbol[] {
  if (symbols) return symbols;
  const byId = new Map<number, Set<string>>();
  const add = (id: number | null | undefined, word: string) => {
    if (!id) return;
    byId.set(id, (byId.get(id) ?? new Set()).add(word));
  };
  for (const w of ALL_CORE_WORDS) add(w.arasaacId, w.text);
  for (const p of getAllPhrases()) add(idFrom(p.imageUrl), p.text);
  symbols = [...byId].map(([_id, words]) => ({ _id, keywords: [...words].map((keyword) => ({ keyword })) }));
  return symbols;
}

/** Whole word first, then the start of a word, then anywhere inside. */
export function findSymbols(query: string): ArasaacSymbol[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rank = (s: ArasaacSymbol): number => {
    let best = 3;
    for (const { keyword } of s.keywords) {
      const k = keyword.toLowerCase();
      if (k === q) return 0;
      if (k.split(/\s+/).some((w) => w.startsWith(q))) best = Math.min(best, 1);
      else if (k.includes(q)) best = Math.min(best, 2);
    }
    return best;
  };
  return allSymbols()
    .map((s) => ({ s, r: rank(s) }))
    .filter(({ r }) => r < 3)
    .sort((a, b) => a.r - b.r)
    .map(({ s }) => s);
}

export async function search(keyword: string): Promise<ArasaacSymbol[]> {
  return findSymbols(keyword);
}

export function getImageUrl(id: number): string {
  return `https://static.arasaac.org/pictograms/${id}/${id}_500.png`;
}
