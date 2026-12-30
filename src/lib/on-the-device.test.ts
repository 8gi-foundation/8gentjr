/** The promise of the app: what a family does here stays on their device. */
import { describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { findSymbols } from './arasaac';
import { cardFromText } from './card-from-text';
import { clearStore } from './device-data';
import { pickLocalVoice } from './tts';

const SRC = join(import.meta.dir, '..');
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|mjs)$/.test(n) && !/\.test\./.test(n) ? [p] : [];
  });
const code = files(SRC).map((p) => [p.slice(SRC.length), readFileSync(p, 'utf8')] as const);
const using = (re: RegExp) => code.filter(([, t]) => re.test(t)).map(([p]) => p);

describe('nothing leaves the device', () => {
  test('no request, socket or beacon anywhere', () => {
    expect(using(/\bfetch\s*\(|XMLHttpRequest|sendBeacon|new (WebSocket|EventSource|RTCPeerConnection)\b/)).toEqual([]);
  });
  test('no speech recognition, no frame, no sign-in', () => {
    expect(using(/\bnew\s+\w*SpeechRecognition|webkitSpeechRecognition|<iframe|@clerk|@vercel\/blob/)).toEqual([]);
  });
  test('the only server route draws the app icon', () => {
    expect(code.map(([p]) => p).filter((p) => /\/route\.tsx?$/.test(p))).toEqual(['/app/api/pwa-icon/route.tsx']);
  });
  test('only the shared helper makes speech, so only device voices speak', () => {
    expect(using(/new SpeechSynthesisUtterance/)).toEqual(['/lib/tts.ts']);
  });
});

describe('what replaced the outside services', () => {
  test('an online voice is never chosen, even when it was picked before', () => {
    const online = { lang: 'en-GB', voiceURI: 'online', localService: false };
    const own = { lang: 'en-US', voiceURI: 'own', localService: true };
    expect(pickLocalVoice([online, own], 'voice:online', 'en-GB')).toBe(own);
    expect(pickLocalVoice([online], undefined, 'en-GB')).toBeNull();
  });
  test('symbols are found inside the app, whole words first', () => {
    expect(findSymbols('happy')[0].keywords.map((k) => k.keyword.toLowerCase())).toContain('happy');
    expect(findSymbols('   ')).toEqual([]);
    expect(findSymbols('zzzz')).toEqual([]);
  });
  test('a card comes from what the parent types', () => {
    expect(cardFromText('make a card for swimming')?.label).toBe('Swimming');
    expect(cardFromText('add dinosaur')).toEqual({ label: 'Dinosaur', category: 'noun' });
    expect(cardFromText('Forest')?.label).toBe('Forest');
    expect(cardFromText('the')?.label).toBe('The');
    expect(cardFromText(' !! ')).toBeNull();
  });
  test('deleting takes every name of ours and nothing else', () => {
    const data = new Map([['8gentjr_phrases', '1'], ['8gentjr-custom-cards', '1'], ['arasaac-recent-searches', '1'], ['other', '1']]);
    const store = { get length() { return data.size; }, key: (i: number) => [...data.keys()][i] ?? null, removeItem: (k: string) => { data.delete(k); } };
    expect(clearStore(store)).toBe(3);
    expect([...data.keys()]).toEqual(['other']);
  });
});
