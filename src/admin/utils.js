/** Immutable update helpers for the admin draft. */

export function setIn(obj, path, value) {
  if (!path.length) return value;
  const [key, ...rest] = path;
  const base = Array.isArray(obj) ? [...obj] : { ...(obj || {}) };
  base[key] = setIn(obj ? obj[key] : undefined, rest, value);
  return base;
}

export function getIn(obj, path) {
  return path.reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

export const slugify = (text) =>
  String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "item";

export const uid = (prefix = "item") => `${slugify(prefix)}-${Math.random().toString(36).slice(2, 7)}`;

export const deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export const moveItem = (list, from, to) => {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

/** Ids of a list, or null when it is not a list of items that all have their own id. */
const listIds = (list) => {
  if (!Array.isArray(list)) return null;
  const ids = list.map((item) => item?.id);
  return ids.every(Boolean) && new Set(ids).size === ids.length ? ids : null;
};

/**
 * Puts the edits made between `base` and `mine` on top of `latest`.
 * Where both sides changed the same thing, `onConflict(path, mine, latest)` returns the value to use.
 */
export function mergeEdits(base, mine, latest, onConflict, path = []) {
  if (deepEqual(mine, base) || deepEqual(mine, latest)) return latest;
  if (deepEqual(latest, base)) return mine;
  if (isObject(base) && isObject(mine) && isObject(latest)) {
    const merged = {};
    for (const key of new Set([...Object.keys(latest), ...Object.keys(mine)])) {
      const value = mergeEdits(base[key], mine[key], latest[key], onConflict, [...path, key]);
      if (value !== undefined) merged[key] = value;
    }
    return merged;
  }
  // The same items in the same order on every side: merge item by item.
  const ids = listIds(base);
  if (ids && deepEqual(ids, listIds(mine)) && deepEqual(ids, listIds(latest))) {
    return ids.map((id, i) => mergeEdits(base[i], mine[i], latest[i], onConflict, [...path, id]));
  }
  return onConflict(path, mine, latest);
}
