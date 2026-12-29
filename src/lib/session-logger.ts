/**
 * Session Logger — Usage tracking via localStorage
 *
 * Logs word usage events, so the board can offer the words used most.
 * All data stays on-device — zero network calls.
 *
 * @see https://github.com/8gi-foundation/8gentjr/issues/24
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SessionEvent {
  type: "word_used" | "session_start" | "session_end";
  timestamp: number;
  data: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const STORAGE_KEY = "8gentjr_session_events";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getEvents(): SessionEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SessionEvent[]) : [];
  } catch {
    return [];
  }
}

function saveEvents(events: SessionEvent[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

// In-memory buffer so taps don't pay the cost of reading + rewriting the
// whole event log on every call. Flushed on idle / page hide.
let _pending: SessionEvent[] = [];
let _flushScheduled = false;

function scheduleFlush(): void {
  if (_flushScheduled || typeof window === "undefined") return;
  _flushScheduled = true;
  const flush = () => {
    _flushScheduled = false;
    if (_pending.length === 0) return;
    const events = getEvents();
    events.push(..._pending);
    _pending = [];
    saveEvents(events);
  };
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
    .requestIdleCallback;
  if (ric) ric(flush, { timeout: 500 });
  else setTimeout(flush, 250);
}

if (typeof window !== "undefined") {
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && _pending.length > 0) {
      const events = getEvents();
      events.push(..._pending);
      _pending = [];
      saveEvents(events);
    }
  });
}

/** Append an event to the log (batched — safe to call rapidly) */
export function logEvent(
  type: SessionEvent["type"],
  data: Record<string, unknown> = {},
): void {
  _pending.push({ type, timestamp: Date.now(), data });
  scheduleFlush();
}

/** Convenience: log a word usage event */
export function logWord(word: string): void {
  logEvent("word_used", { word: word.toLowerCase().trim() });
}

/** Remove events older than `daysToKeep` */
export function clearOldLogs(daysToKeep = 30): void {
  const cutoff = Date.now() - daysToKeep * 86_400_000;
  const events = getEvents().filter((e) => e.timestamp >= cutoff);
  saveEvents(events);
}

/**
 * Read all stored events plus any unflushed pending ones.
 *
 * Exposed so callers (e.g. personal-vocab) can apply their own time-window
 * and threshold logic without reimplementing the localStorage read.
 */
export function getAllEvents(): SessionEvent[] {
  return [...getEvents(), ..._pending];
}

/** The words used most, most used first. Never a count: we do not measure the child. */
export function getTopWords(limit = 5): string[] {
  const freq = new Map<string, number>();
  for (const e of getAllEvents()) {
    if (e.type !== "word_used" || typeof e.data.word !== "string") continue;
    freq.set(e.data.word, (freq.get(e.data.word) ?? 0) + 1);
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
}
