/** The promise of the app: what a family does here stays on their device. */
import { afterEach, describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { findSymbols } from './arasaac';
import { cardFromText } from './card-from-text';
import { clearStore, dropDatabase, stopWriting } from './device-data';
import { pickLocalVoice, sayOnDevice, stopSpeaking } from './tts';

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
  test('no address outside but the picture library and our own names', () => {
    const known = /^(static\.arasaac\.org|8gentjr\.com|8gi\.org|8gent\.dev|8gent\.world|schema\.org)$/;
    const found = code.flatMap(([p, t]) => {
      // Notes for the reader of the code are not part of the app.
      const run = t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
      return [...run.matchAll(/(?:(?:https?|wss?):|["'`(])\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi)].filter(([, host]) => !known.test(host)).map(([, host]) => `${p} ${host}`);
    });
    expect(found).toEqual([]);
  });
  test('nothing speaks past the shared helper', () => {
    expect(using(/new SpeechSynthesisUtterance|speechSynthesis\??\.speak/)).toEqual(['/lib/tts.ts']);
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

describe('the voice is one of this device, or there is none', () => {
  const own = { lang: 'en-GB', voiceURI: 'own', localService: true };
  const online = { lang: 'en-GB', voiceURI: 'online', localService: false };
  const g = globalThis as Record<string, unknown>;
  const before = { window: g.window, SpeechSynthesisUtterance: g.SpeechSynthesisUtterance };
  afterEach(() => void Object.assign(g, before));

  function browser(voices: object[]) {
    const said: { text: string; voice: unknown }[] = [];
    const heard = new Set<() => void>();
    const synth = {
      getVoices: () => voices,
      cancel() {},
      addEventListener: (_: string, f: () => void) => heard.add(f),
      removeEventListener: (_: string, f: () => void) => heard.delete(f),
      speak(u: { text: string; voice: unknown; onend: () => void }) {
        said.push({ text: u.text, voice: u.voice });
        queueMicrotask(() => u.onend());
      },
    };
    g.window = { speechSynthesis: synth };
    g.SpeechSynthesisUtterance = class { voice: unknown = null; constructor(public text: string) {} };
    return { said, list: (v: object[]) => { voices = v; [...heard].forEach((f) => f()); } };
  }

  test('the list is there: it speaks inside the tap, before anything is waited for', () => {
    const b = browser([online, own]);
    void sayOnDevice('water');
    expect(b.said).toEqual([{ text: 'water', voice: own }]);
  });
  test('the list stays empty: nothing is spoken', async () => {
    const b = browser([]);
    expect(await sayOnDevice('water')).toBe('none');
    expect(b.said).toEqual([]);
  });
  test('the list comes later: it speaks then, with a voice of the device', async () => {
    const b = browser([]);
    const done = sayOnDevice('water');
    b.list([online, own]);
    expect(await done).toBe('browser');
    expect(b.said).toEqual([{ text: 'water', voice: own }]);
  });
  test('only online voices, also when they come later: nothing is spoken', async () => {
    const b = browser([online]);
    expect(await sayOnDevice('water')).toBe('none');
    const later = browser([]);
    const done = sayOnDevice('water');
    later.list([online]);
    expect(await done).toBe('none');
    expect([...b.said, ...later.said]).toEqual([]);
  });
  test('stopped, or another word tapped, while it waits: only the last word is spoken', async () => {
    const b = browser([]);
    const first = sayOnDevice('water');
    const second = sayOnDevice('juice');
    b.list([own]);
    expect(await Promise.all([first, second])).toEqual(['none', 'browser']);
    expect(b.said.map((s) => s.text)).toEqual(['juice']);
    const c = browser([]);
    const third = sayOnDevice('milk');
    stopSpeaking();
    c.list([own]);
    expect(await third).toBe('none');
    expect(c.said).toEqual([]);
  });
});

describe('what was deleted does not come back', () => {
  test('after the delete no part of the page can save, until it is given back', () => {
    const kept = new Map<string, string>();
    class Box { setItem(k: string, v: string) { kept.set(k, v); } }
    const box = new Box();
    const giveBack = stopWriting(Box.prototype);
    box.setItem('8gentjr-app-settings', 'a name');
    expect(kept.size).toBe(0);
    giveBack();
    box.setItem('8gentjr-app-settings', 'a name');
    expect(kept.size).toBe(1);
  });
  test('a database counts as deleted only when the browser says so', async () => {
    type Ask = { onsuccess?: () => void; onerror?: () => void; error?: Error };
    const asks: Ask[] = [];
    const dbs = { deleteDatabase: () => { const a: Ask = {}; asks.push(a); return a as IDBOpenDBRequest; } };
    let done = false;
    const gone = dropDatabase(dbs, '8gentjr').then(() => (done = true));
    await Promise.resolve();
    expect(done).toBe(false);
    asks[0].onsuccess!();
    expect(await gone).toBe(true);
    await expect(dropDatabase(dbs, '8gentjr', 5)).rejects.toThrow('still open');
    const refused = dropDatabase(dbs, '8gentjr');
    asks[2].error = new Error('no');
    asks[2].onerror!();
    await expect(refused).rejects.toThrow('no');
  });
});
