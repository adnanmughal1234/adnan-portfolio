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
