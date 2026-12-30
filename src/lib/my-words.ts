/** The cards a family made itself: with the plus on Talk, and on Add Card. Both lie on this device. */
export interface MyWord {
  id: string;
  label: string;
  imageUrl?: string;
  isGestalt?: boolean;
}

/** [where, newest first already] */
const KEPT = [
  ['8gentjr_custom_cards', true],
  ['8gentjr-custom-cards', false],
] as const;

export function loadMyWords(store: Pick<Storage, 'getItem'>): MyWord[] {
  const all = KEPT.flatMap(([key, newestFirst]) => {
    try {
      const raw: unknown = JSON.parse(store.getItem(key) ?? '[]');
      if (!Array.isArray(raw)) return [];
      return newestFirst ? raw : raw.reverse();
    } catch {
      return [];
    }
  }) as Record<string, unknown>[];
  return all.flatMap((c, i) =>
    c && typeof c.label === 'string' && c.label.trim()
      ? [{
          id: `${i}-${String(c.id)}`,
          label: c.label,
          ...(typeof c.imageUrl === 'string' ? { imageUrl: c.imageUrl } : {}),
          ...(c.isGestalt === true ? { isGestalt: true } : {}),
        }]
      : [],
  );
}
