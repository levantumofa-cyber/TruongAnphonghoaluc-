/**
 * Most multiple-choice items in the data were written with the correct answer
 * first (or second), so learners could guess by position. These helpers
 * reorder the options of every { options, correctIndex } item in a stable,
 * seeded way: the same question always shows the same order (so saved picks
 * and replays stay consistent), but the right answer lands in any slot.
 */

type ChoiceItem = { options: readonly unknown[]; correctIndex: number };

function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A stable permutation of 0..n-1 derived from the seed text. */
export function seededOrder(n: number, seed: string): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  const rand = mulberry32(hashString(seed));
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function isChoiceItem(value: unknown): value is ChoiceItem {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<ChoiceItem>;
  return (
    Array.isArray(v.options) &&
    v.options.length > 1 &&
    typeof v.correctIndex === 'number' &&
    v.correctIndex >= 0 &&
    v.correctIndex < v.options.length
  );
}

function seedFor(item: ChoiceItem): string {
  const v = item as unknown as Record<string, unknown>;
  const label = [v.id, v.prompt, v.question, v.promptVi].filter((x) => typeof x === 'string' || typeof x === 'number').join('|');
  return `${label}|${item.options.map((o) => (typeof o === 'string' ? o : JSON.stringify(o))).join('|')}`;
}

/** Returns a copy of one choice item with its options reordered. */
export function shuffleChoice<T extends ChoiceItem>(item: T, seed = seedFor(item)): T {
  const order = seededOrder(item.options.length, seed);
  return {
    ...item,
    options: order.map((i) => item.options[i]),
    correctIndex: order.indexOf(item.correctIndex),
  };
}

const deepCache = new WeakMap<object, unknown>();

/**
 * Walks plain objects and arrays and reorders every choice item found.
 * Results are cached per source object, so the returned identity is stable
 * across renders.
 */
export function shuffleChoicesDeep<T>(value: T, depth = 0): T {
  if (!value || typeof value !== 'object' || depth > 8) return value;
  const cached = deepCache.get(value as object);
  if (cached) return cached as T;
  let result: unknown;
  if (Array.isArray(value)) {
    result = value.map((x) => shuffleChoicesDeep(x, depth + 1));
  } else {
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) return value;
    const copy: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) copy[k] = shuffleChoicesDeep(v, depth + 1);
    result = isChoiceItem(copy) ? shuffleChoice(copy as ChoiceItem) : copy;
  }
  deepCache.set(value as object, result);
  return result as T;
}
