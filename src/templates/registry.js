import { lazy } from "react";

/**
 * Template catalog. Each template = a layout + design defaults.
 * The admin panel lists these; colors / fonts / radius can be customized per template.
 *
 * attrs → data-* attributes on .t-root (see templates.css): card, bg, case, btn.
 * options → layout-specific switches.
 */

export const layouts = {
  cosmic: lazy(() => import("./layouts/Cosmic")),
  stacked: lazy(() => import("./layouts/Stacked")),
  bento: lazy(() => import("./layouts/Bento")),
  sidebar: lazy(() => import("./layouts/Sidebar")),
  terminal: lazy(() => import("./layouts/Terminal")),
  ide: lazy(() => import("./layouts/Ide")),
  editorial: lazy(() => import("./layouts/Editorial")),
  brutal: lazy(() => import("./layouts/Brutal")),
  resume: lazy(() => import("./layouts/Resume")),
};

const c = (bg, surface, text, muted, primary, accent, border) => ({
  bg,
  surface,
  text,
  muted,
  primary,
  accent,
  border,
});
const f = (heading, body) => ({ heading, body });

export const templates = [
  {
    id: "cosmic",
    name: "Cosmic 3D",
    description: "Original design: animated 3D galaxy, rotating earth, glass navbar.",
    layout: "cosmic",
    tags: ["Dark", "3D", "Animated"],
    defaults: {
      colors: c("#0b1220", "#152033", "#f1f5f9", "#94a3b8", "#22d3ee", "#3b82f6", "#23304a"),
      fonts: f("Raleway", "Raleway"),
      radius: 14,
    },
    // Cosmic uses fixed white / slate text; only these colors apply.
    colorKeys: ["bg", "surface", "primary", "accent"],
  },
  {
    id: "aurora",
    name: "Aurora Glass",
    description: "Glassmorphism cards floating over moving aurora light.",
    layout: "stacked",
    tags: ["Dark", "Glass", "Gradient"],
    attrs: { card: "glass", bg: "aurora" },
    options: { nav: "pill", hero: "center", skills: "chips", work: "grid", experience: "cards" },
    defaults: {
      colors: c("#070712", "#151528", "#f4f4ff", "#a1a1c2", "#8b5cf6", "#06b6d4", "#26263f"),
      fonts: f("Plus Jakarta Sans", "Inter"),
      radius: 20,
    },
  },
  {
    id: "minimal",
    name: "Clean Minimal",
    description: "Bright, airy and simple. Lets the work speak.",
    layout: "stacked",
    tags: ["Light", "Minimal"],
    attrs: { card: "outline", bg: "none", btn: "solid" },
    options: { nav: "bar", hero: "left", skills: "chips", work: "list", experience: "timeline" },
    defaults: {
      colors: c("#ffffff", "#f7f7f8", "#111114", "#6b6b76", "#111114", "#111114", "#e7e7ea"),
      fonts: f("Inter", "Inter"),
      radius: 12,
    },
  },
  {
    id: "midnight",
    name: "Midnight Pro",
    description: "Sleek SaaS-style dark page with a soft glow and avatar hero.",
    layout: "stacked",
    tags: ["Dark", "Modern"],
    attrs: { card: "shadow", bg: "glow" },
    options: { nav: "pill", hero: "split", skills: "grid", work: "grid", experience: "timeline" },
    defaults: {
      colors: c("#09090b", "#131316", "#fafafa", "#a1a1aa", "#6366f1", "#ec4899", "#27272a"),
      fonts: f("Manrope", "Manrope"),
      radius: 16,
    },
  },
  {
    id: "neon",
    name: "Neon Cyber",
    description: "Cyberpunk grid, glowing neon borders and bold type.",
    layout: "stacked",
    tags: ["Dark", "Neon"],
    attrs: { card: "neon", bg: "grid", case: "upper" },
    options: { nav: "bar", hero: "center", skills: "grid", work: "grid", experience: "cards" },
    defaults: {
      colors: c("#05010d", "#0e0820", "#f5f3ff", "#a59bc9", "#f0abfc", "#22d3ee", "#2a1f4a"),
      fonts: f("Unbounded", "Space Grotesk"),
      radius: 6,
    },
  },
  {
    id: "swiss",
    name: "Swiss Grid",
    description: "International typographic style: red, black, white, strict grid.",
    layout: "stacked",
    tags: ["Light", "Typographic"],
    attrs: { card: "flat", bg: "none", case: "upper", btn: "solid" },
    options: { nav: "bar", hero: "left", skills: "chips", work: "list", experience: "timeline" },
    defaults: {
      colors: c("#f4f1ea", "#ebe6db", "#0a0a0a", "#4a4a4a", "#e10600", "#e10600", "#0a0a0a"),
      fonts: f("Archivo Black", "Inter"),
      radius: 0,
    },
  },
  {
    id: "clay",
    name: "Soft Clay",
    description: "Friendly pastel claymorphism with puffy cards.",
    layout: "stacked",
    tags: ["Light", "Pastel", "Playful"],
    attrs: { card: "clay", bg: "mesh" },
    options: { nav: "pill", hero: "split", skills: "grid", work: "grid", experience: "cards" },
    defaults: {
      colors: c("#eef0f8", "#f6f7fc", "#1e1b4b", "#5b5f86", "#7c3aed", "#f472b6", "#dfe2f0"),
      fonts: f("Outfit", "Outfit"),
      radius: 26,
    },
  },
  {
    id: "mono",
    name: "Mono Paper",
    description: "Black and white, monospace details, zero distractions.",
    layout: "stacked",
    tags: ["Light", "Minimal", "Mono"],
    attrs: { card: "outline", bg: "dots", btn: "solid" },
    options: { nav: "bar", hero: "left", skills: "chips", work: "grid", experience: "timeline" },
    defaults: {
      colors: c("#fafaf9", "#ffffff", "#0c0a09", "#57534e", "#0c0a09", "#0c0a09", "#d6d3d1"),
      fonts: f("Space Grotesk", "IBM Plex Mono"),
      radius: 4,
    },
  },
  {
    id: "ocean",
    name: "Ocean Gradient",
    description: "Deep blue mesh gradients with crisp glass panels.",
    layout: "stacked",
    tags: ["Dark", "Gradient"],
    attrs: { card: "glass", bg: "mesh" },
    options: { nav: "pill", hero: "left", skills: "grid", work: "list", experience: "cards" },
    defaults: {
      colors: c("#031525", "#0a2540", "#e6f4ff", "#8fb3d1", "#38bdf8", "#34d399", "#16395a"),
      fonts: f("Sora", "DM Sans"),
      radius: 18,
    },
  },
  {
    id: "bento-dark",
    name: "Bento Dark",
    description: "Everything in a tidy bento grid of tiles. Very 2025.",
    layout: "bento",
    tags: ["Dark", "Bento"],
    attrs: { card: "shadow", bg: "none" },
    defaults: {
      colors: c("#0a0a0a", "#161616", "#f5f5f5", "#9a9a9a", "#f97316", "#facc15", "#262626"),
      fonts: f("Bricolage Grotesque", "Inter"),
      radius: 24,
    },
  },
  {
    id: "bento-light",
    name: "Bento Light",
    description: "Clean light bento tiles with subtle shadows.",
    layout: "bento",
    tags: ["Light", "Bento"],
    attrs: { card: "shadow", bg: "dots" },
    defaults: {
      colors: c("#f4f4f5", "#ffffff", "#18181b", "#71717a", "#2563eb", "#7c3aed", "#e4e4e7"),
      fonts: f("Plus Jakarta Sans", "Plus Jakarta Sans"),
      radius: 24,
    },
  },
  {
    id: "bento-pastel",
    name: "Bento Pastel",
    description: "Soft candy colors, rounded tiles, playful vibe.",
    layout: "bento",
    tags: ["Light", "Bento", "Pastel"],
    attrs: { card: "clay", bg: "mesh" },
    defaults: {
      colors: c("#fdf2f8", "#fff7fb", "#3b0a2a", "#8a5a78", "#db2777", "#8b5cf6", "#fbcfe8"),
      fonts: f("Urbanist", "Urbanist"),
      radius: 28,
    },
  },
  {
    id: "sidebar-slate",
    name: "Split Slate",
    description: "Sticky profile on the left, content on the right. Dark slate.",
    layout: "sidebar",
    tags: ["Dark", "Split"],
    attrs: { card: "flat", bg: "glow" },
    defaults: {
      colors: c("#0f172a", "#16213a", "#e2e8f0", "#94a3b8", "#5eead4", "#38bdf8", "#1e293b"),
      fonts: f("Inter", "Inter"),
      radius: 10,
    },
  },
  {
    id: "sidebar-paper",
    name: "Split Paper",
    description: "The split layout on warm paper with serif headings.",
    layout: "sidebar",
    tags: ["Light", "Split", "Serif"],
    attrs: { card: "outline", bg: "none" },
    defaults: {
      colors: c("#fbf8f3", "#ffffff", "#1c1917", "#78716c", "#b45309", "#b45309", "#e7e2d9"),
      fonts: f("Fraunces", "Manrope"),
      radius: 8,
    },
  },
  {
    id: "sidebar-sunset",
    name: "Split Sunset",
    description: "Warm sunset gradient glow behind a split layout.",
    layout: "sidebar",
    tags: ["Dark", "Split", "Gradient"],
    attrs: { card: "glass", bg: "aurora" },
    defaults: {
      colors: c("#140b12", "#22121e", "#fff1ec", "#c9a3a8", "#fb7185", "#f59e0b", "#3a2030"),
      fonts: f("Syne", "DM Sans"),
      radius: 14,
    },
  },
  {
    id: "terminal",
    name: "Terminal Green",
    description: "Hacker terminal: typed whoami, ls projects, CRT scanlines.",
    layout: "terminal",
    tags: ["Dark", "Mono", "Fun"],
    attrs: { card: "flat", bg: "none" },
    options: { scanlines: true },
    defaults: {
      colors: c("#020803", "#07140a", "#d1fae5", "#6b9b7c", "#22c55e", "#facc15", "#14301c"),
      fonts: f("JetBrains Mono", "JetBrains Mono"),
      radius: 10,
    },
  },
  {
    id: "terminal-amber",
    name: "Retro Amber",
    description: "Old-school amber CRT terminal with pixel font.",
    layout: "terminal",
    tags: ["Dark", "Retro", "Mono"],
    attrs: { card: "flat", bg: "none" },
    options: { scanlines: true },
    defaults: {
      colors: c("#0d0802", "#181004", "#ffd9a0", "#b58a4c", "#ffb000", "#ff6a00", "#3a2a10"),
      fonts: f("VT323", "VT323"),
      radius: 4,
    },
  },
  {
    id: "ide",
    name: "Code Editor",
    description: "Looks like your favourite code editor: explorer, tabs, status bar.",
    layout: "ide",
    tags: ["Dark", "Developer"],
    attrs: { card: "flat", bg: "none" },
    defaults: {
      colors: c("#1e1e1e", "#252526", "#d4d4d4", "#8a8a8a", "#4fc1ff", "#c586c0", "#333333"),
      fonts: f("Inter", "Fira Code"),
      radius: 6,
    },
  },
  {
    id: "ide-night",
    name: "Code Editor Night",
    description: "Editor layout with a purple night color scheme.",
    layout: "ide",
    tags: ["Dark", "Developer"],
    attrs: { card: "flat", bg: "none" },
    defaults: {
      colors: c("#1a1b26", "#16161e", "#c0caf5", "#787c99", "#9ece6a", "#bb9af7", "#292e42"),
      fonts: f("Space Grotesk", "JetBrains Mono"),
      radius: 8,
    },
  },
  {
    id: "editorial",
    name: "Editorial",
    description: "Magazine-style: huge serif headline, rules, drop cap.",
    layout: "editorial",
    tags: ["Light", "Serif", "Elegant"],
    attrs: { card: "outline", bg: "noise" },
    defaults: {
      colors: c("#f5f0e6", "#efe8da", "#1a1712", "#6b6357", "#c2410c", "#c2410c", "#d6ccb8"),
      fonts: f("Playfair Display", "Lora"),
      radius: 2,
    },
  },
  {
    id: "noir",
    name: "Noir Luxe",
    description: "Black and gold luxury magazine look.",
    layout: "editorial",
    tags: ["Dark", "Serif", "Luxury"],
    attrs: { card: "outline", bg: "noise" },
    defaults: {
      colors: c("#0b0a08", "#14120e", "#f2ead8", "#a89f8a", "#d4af37", "#d4af37", "#2c271d"),
      fonts: f("Cormorant Garamond", "Manrope"),
      radius: 0,
    },
  },
  {
    id: "brutal",
    name: "Neo Brutal",
    description: "Loud neo-brutalism: thick borders, hard shadows, stickers.",
    layout: "brutal",
    tags: ["Light", "Bold", "Playful"],
    attrs: { card: "brutal", bg: "dots" },
    defaults: {
      colors: c("#fff4d6", "#ffffff", "#0a0a0a", "#2b2b2b", "#ffd23f", "#7cf5c4", "#0a0a0a"),
      fonts: f("Archivo Black", "Space Grotesk"),
      radius: 10,
    },
  },
  {
    id: "brutal-pink",
    name: "Brutal Pop",
    description: "Neo-brutalism in hot pink and electric blue.",
    layout: "brutal",
    tags: ["Light", "Bold"],
    attrs: { card: "brutal", bg: "grid" },
    defaults: {
      colors: c("#ffe8f3", "#ffffff", "#111111", "#333333", "#ff5ca8", "#6ee7ff", "#111111"),
      fonts: f("Syne", "DM Sans"),
      radius: 0,
    },
  },
  {
    id: "resume",
    name: "Classic Resume",
    description: "Your portfolio as a printable one-page CV.",
    layout: "resume",
    tags: ["Light", "CV", "Printable"],
    attrs: { card: "outline", bg: "none" },
    options: { columns: 1 },
    defaults: {
      colors: c("#e9ecf1", "#ffffff", "#1f2937", "#6b7280", "#1e3a8a", "#1e3a8a", "#e5e7eb"),
      fonts: f("Lato", "Lato"),
      radius: 6,
    },
  },
  {
    id: "resume-modern",
    name: "Modern CV",
    description: "Two-column CV with a colored profile sidebar.",
    layout: "resume",
    tags: ["Light", "CV", "Printable"],
    attrs: { card: "outline", bg: "dots" },
    options: { columns: 2 },
    defaults: {
      colors: c("#eef2f2", "#ffffff", "#0f2027", "#5f6f73", "#0f766e", "#0f766e", "#dde5e5"),
      fonts: f("Poppins", "Inter"),
      radius: 12,
    },
  },
];

export const DEFAULT_TEMPLATE = "cosmic";

export const getTemplate = (id) =>
  templates.find((t) => t.id === id) || templates.find((t) => t.id === DEFAULT_TEMPLATE);
