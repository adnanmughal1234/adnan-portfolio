/**
 * Theme helpers: turn a template's colors / fonts into CSS variables and load Google Fonts.
 * Every template reads only these variables, so any color or font can be changed from the admin panel.
 */

export const FONT_OPTIONS = [
  { name: "Inter", category: "Sans" },
  { name: "Plus Jakarta Sans", category: "Sans" },
  { name: "Manrope", category: "Sans" },
  { name: "Outfit", category: "Sans" },
  { name: "Sora", category: "Sans" },
  { name: "Space Grotesk", category: "Sans" },
  { name: "DM Sans", category: "Sans" },
  { name: "Poppins", category: "Sans" },
  { name: "Raleway", category: "Sans" },
  { name: "Urbanist", category: "Sans" },
  { name: "Lexend", category: "Sans" },
  { name: "Lato", category: "Sans" },
  { name: "Montserrat", category: "Sans" },
  { name: "Archivo Black", category: "Display" },
  { name: "Syne", category: "Display" },
  { name: "Bricolage Grotesque", category: "Display" },
  { name: "Unbounded", category: "Display" },
  { name: "Playfair Display", category: "Serif" },
  { name: "Fraunces", category: "Serif" },
  { name: "Instrument Serif", category: "Serif" },
  { name: "DM Serif Display", category: "Serif" },
  { name: "Lora", category: "Serif" },
  { name: "Cormorant Garamond", category: "Serif" },
  { name: "JetBrains Mono", category: "Mono" },
  { name: "IBM Plex Mono", category: "Mono" },
  { name: "Space Mono", category: "Mono" },
  { name: "Fira Code", category: "Mono" },
  { name: "VT323", category: "Mono" },
];

/** Fonts with only one weight on Google Fonts. */
const SINGLE_WEIGHT = new Set(["Archivo Black", "Instrument Serif", "DM Serif Display", "VT323"]);

const fallbackFor = (name) => {
  const font = FONT_OPTIONS.find((f) => f.name === name);
  if (font?.category === "Serif") return "Georgia, 'Times New Roman', serif";
  if (font?.category === "Mono") return "ui-monospace, SFMono-Regular, Menlo, monospace";
  return "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
};

export const fontStack = (name) => `'${name}', ${fallbackFor(name)}`;

/** Adds (once) a Google Fonts stylesheet for the given font names. */
export function loadFonts(names, doc = document) {
  const unique = [...new Set(names.filter(Boolean))];
  if (!unique.length) return;
  const families = unique
    .map(
      (n) =>
        `family=${encodeURIComponent(n).replace(/%20/g, "+")}${SINGLE_WEIGHT.has(n) ? "" : ":wght@400;500;600;700;800"}`,
    )
    .join("&");
  const href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
  if (doc.querySelector(`link[data-font-href="${href}"]`)) return;
  const link = doc.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.dataset.fontHref = href;
  doc.head.appendChild(link);
}

/* ---------- Color math ---------- */

export function hexToRgb(hex) {
  let h = String(hex || "")
    .replace("#", "")
    .trim();
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  const n = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(n)) return [0, 0, 0];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** Mix two hex colors. t=0 → a, t=1 → b. */
export function mix(a, b, t) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return toHex(ca.map((v, i) => v + (cb[i] - v) * t));
}

const triplet = (hex) => hexToRgb(hex).join(" ");

/** Relative luminance (0 dark → 1 light). */
export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Black or white, whichever reads better on `hex`. */
export const readableOn = (hex) => (luminance(hex) > 0.45 ? "#0b0b0f" : "#ffffff");

export const COLOR_KEYS = [
  { key: "bg", label: "Background" },
  { key: "surface", label: "Cards / panels" },
  { key: "text", label: "Main text" },
  { key: "muted", label: "Secondary text" },
  { key: "primary", label: "Primary (buttons, links)" },
  { key: "accent", label: "Accent (gradients, highlights)" },
  { key: "border", label: "Borders" },
];

/** Final theme for a template: its defaults with the user's saved customizations on top. */
export function resolveTheme(template, custom = {}) {
  const c = custom || {};
  return {
    colors: { ...template.defaults.colors, ...(c.colors || {}) },
    fonts: { ...template.defaults.fonts, ...(c.fonts || {}) },
    radius: c.radius ?? template.defaults.radius,
  };
}

/** CSS variables for a resolved theme. */
export function themeVars({ colors, fonts, radius }) {
  const { bg, surface, text, muted, primary, accent, border } = colors;
  return {
    "--c-bg": bg,
    "--c-surface": surface,
    "--c-text": text,
    "--c-muted": muted,
    "--c-primary": primary,
    "--c-accent": accent,
    "--c-border": border,
    "--c-on-primary": readableOn(primary),
    "--c-bg-rgb": triplet(bg),
    "--c-surface-rgb": triplet(surface),
    "--c-primary-rgb": triplet(primary),
    "--c-accent-rgb": triplet(accent),
    "--c-text-rgb": triplet(text),
    "--f-head": fontStack(fonts.heading),
    "--f-body": fontStack(fonts.body),
    "--radius": `${radius}px`,
    // Shades used by the Tailwind `brand`, `brand2` and `navy` colors (Cosmic template).
    "--brand-200": triplet(mix(primary, "#ffffff", 0.6)),
    "--brand-300": triplet(mix(primary, "#ffffff", 0.35)),
    "--brand-400": triplet(primary),
    "--brand-500": triplet(mix(primary, "#000000", 0.12)),
    "--brand-600": triplet(mix(primary, "#000000", 0.25)),
    "--brand2-500": triplet(accent),
    "--brand2-600": triplet(mix(accent, "#000000", 0.15)),
    "--navy-700": triplet(mix(bg, "#ffffff", 0.12)),
    "--navy-800": triplet(surface),
    "--navy-900": triplet(mix(bg, "#ffffff", 0.03)),
    "--navy-950": triplet(bg),
  };
}

/** Writes the variables onto an element (default: <html>). */
export function applyTheme(theme, el = document.documentElement) {
  const vars = themeVars(theme);
  Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
  loadFonts([theme.fonts.heading, theme.fonts.body], el.ownerDocument);
  el.ownerDocument.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.colors.bg);
}
