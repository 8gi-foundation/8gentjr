/**
 * Everything the app knows about a family lies on this device. This clears all of it.
 * It goes by the start of the name, not by a list, so a new key can never be forgotten.
 */
export interface DeviceStore {
  readonly length: number;
  key(i: number): string | null;
  removeItem(k: string): void;
}

const OURS = /^(8gent-?jr|arasaac-)/i;

export function clearStore(store: DeviceStore): number {
  const names: string[] = [];
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k && OURS.test(k)) names.push(k);
  }
  names.forEach((k) => store.removeItem(k));
  return names.length;
}

export async function deleteEverythingOnThisDevice(): Promise<void> {
  clearStore(window.localStorage);
  clearStore(window.sessionStorage);
  if ('caches' in window) {
    for (const name of await caches.keys()) await caches.delete(name);
  }
  if (typeof indexedDB !== 'undefined' && indexedDB.databases) {
    for (const { name } of await indexedDB.databases()) if (name) indexedDB.deleteDatabase(name);
  }
}
