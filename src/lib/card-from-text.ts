/** Turns what a parent types into a card label and a word type. Plain rules, on the device. */
import { ALL_CORE_WORDS } from './vocabulary';

const LEAD_IN = /^\s*(please\s+)?((make|create|add)\s+)?((me\s+)?(a|the)\s+)?((new\s+)?(card|word)\s+)?(for\s+)?/i;
const SMALL = new Set(['a', 'an', 'the', 'at', 'in', 'on', 'of', 'to', 'for', 'with', 'and', 'or']);
const TYPE = new Map<string, string>(ALL_CORE_WORDS.map((w) => [w.text.toLowerCase(), w.wordType]));

export function cardFromText(text: string): { label: string; category: string } | null {
  const said = text.trim();
  const words = (said.replace(LEAD_IN, '') || said)
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}\p{N}'-]/gu, ''))
    .filter(Boolean);
  const content = words.filter((w) => !SMALL.has(w.toLowerCase()));
  const picked = (content.length ? content : words).slice(0, 2);
  if (!picked.length) return null;
  const type = picked.map((w) => TYPE.get(w.toLowerCase())).find(Boolean);
  return {
    label: picked.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' '),
    category: type ?? 'noun',
  };
}
