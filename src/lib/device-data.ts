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
/** Written the first time the app is used. When it goes, everything was deleted. */
const SETTINGS = '8gentjr-app-settings';
/** The page the app opens again with. next.config.mjs adds the word to the browser to drop old cookies. */
export const AFTER_DELETE = '/?deleted=1';
const DATABASE_MS = 5000;

export function clearStore(store: DeviceStore): number {
  const names: string[] = [];
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k && OURS.test(k)) names.push(k);
  }
  names.forEach((k) => store.removeItem(k));
  return names.length;
}

/**
 * From here on this page saves nothing, whichever part of it tries. The screens still hold the family's words in memory and
 * would write them back. It ends with the page, or with the function it returns.
 */
export function stopWriting(store: Pick<Storage, 'setItem'>): () => void {
  const own = Object.getOwnPropertyDescriptor(store, 'setItem');
  Object.defineProperty(store, 'setItem', { value: () => {}, configurable: true, writable: true });
  return () => {
    if (own) Object.defineProperty(store, 'setItem', own);
    else delete (store as Partial<Storage>).setItem;
  };
}

/** Ends when the database is really gone. */
export function dropDatabase(dbs: Pick<IDBFactory, 'deleteDatabase'>, name: string, limit = DATABASE_MS): Promise<void> {
  return new Promise((done, fail) => {
    // "blocked" is not the end: it goes on as soon as the other tab has closed its connection.
    const late = setTimeout(() => fail(new Error('the database is still open')), limit);
    const asked = dbs.deleteDatabase(name);
    asked.onsuccess = () => (clearTimeout(late), done());
    asked.onerror = () => (clearTimeout(late), fail(asked.error));
  });
}

async function databases(): Promise<string[]> {
  if (typeof indexedDB === 'undefined') return [];
  const listed = indexedDB.databases ? await indexedDB.databases() : [{ name: '8gentjr' }];
  return listed.flatMap(({ name }) => (name ? [name] : []));
}

/** This tab is the one that deletes. */
let deleting = false;

export async function deleteEverythingOnThisDevice(): Promise<void> {
  deleting = true;
  const writeAgain = stopWriting(Storage.prototype);
  try {
    // First the stores: other tabs hear of it, stop writing and open anew (watchForDelete).
    clearStore(window.localStorage);
    clearStore(window.sessionStorage);
    if ('caches' in window) {
      for (const name of await caches.keys()) await caches.delete(name);
    }
    for (const name of await databases()) await dropDatabase(indexedDB, name);
    // Whatever another tab wrote before it heard.
    await new Promise((r) => setTimeout(r, 400));
    clearStore(window.localStorage);
  } catch (e) {
    writeAgain();
    deleting = false;
    throw e;
  }
}

/** Leaves this page for good: "back" does not bring its words back either. */
export function openAnew(): void {
  window.location.replace(AFTER_DELETE);
}

/** Everything was deleted in another tab: this one saves nothing more and opens anew. */
export function watchForDelete(): () => void {
  let had = window.localStorage.getItem(SETTINGS) !== null;
  const leave = () => {
    stopWriting(Storage.prototype);
    openAnew();
  };
  const heard = (e: StorageEvent) => {
    if (e.storageArea === window.localStorage && (e.key === null || (e.key === SETTINGS && e.newValue === null))) leave();
  };
  // A tab that slept, or came back with "back", has heard nothing: it looks for itself.
  const look = () => {
    if (deleting) return;
    const has = window.localStorage.getItem(SETTINGS) !== null;
    if (had && !has) leave();
    had ||= has;
  };
  window.addEventListener('storage', heard);
  window.addEventListener('pageshow', look);
  document.addEventListener('visibilitychange', look);
  return () => {
    window.removeEventListener('storage', heard);
    window.removeEventListener('pageshow', look);
    document.removeEventListener('visibilitychange', look);
  };
}
