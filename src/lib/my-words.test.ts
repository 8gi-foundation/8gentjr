import { expect, test } from 'bun:test';
import { loadMyWords } from './my-words';

const store = (kept: Record<string, string>) => ({ getItem: (k: string) => kept[k] ?? null });

test('cards from both ways of making one, the newest of each first', () => {
  const words = loadMyWords(store({
    '8gentjr_custom_cards': JSON.stringify([{ id: 'b', label: 'Kite', imageUrl: null, isGestalt: true }, { id: 'a', label: 'Moon', imageUrl: 'data:x' }]),
    '8gentjr-custom-cards': JSON.stringify([{ id: 'c', label: 'Boat' }, { id: 'd', label: 'Drum' }]),
  }));
  expect(words.map((w) => w.label)).toEqual(['Kite', 'Moon', 'Drum', 'Boat']);
  expect(words[0].isGestalt).toBe(true);
  expect(words[1].imageUrl).toBe('data:x');
  expect(new Set(words.map((w) => w.id)).size).toBe(4);
});

test('nothing saved, or something unreadable: no words and no fault', () => {
  expect(loadMyWords(store({}))).toEqual([]);
  expect(loadMyWords(store({ '8gentjr_custom_cards': '{broken', '8gentjr-custom-cards': '[null,{"label":" "},{"label":3}]' }))).toEqual([]);
});
