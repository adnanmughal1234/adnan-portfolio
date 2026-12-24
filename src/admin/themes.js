/**
 * Looks of the admin panel (not the website). The colors of each theme are in admin.css under
 * [data-admin-theme="<id>"]; "art" is only for the small picture in the theme picker.
 */
export const ADMIN_THEMES = [
  {
    id: "light",
    label: "Light",
    art: { bg: "#f7f7f8", panel: "#ffffff", line: "#d9d9de", accent: "#0f766e" },
  },
  {
    id: "blue",
    label: "Blue",
    art: { bg: "#0b1220", panel: "#111a2c", line: "#2f3f5c", accent: "#4fd3e6" },
  },
  {
    id: "black",
    label: "Black",
    art: { bg: "#111113", panel: "#18181b", line: "#3a3a40", accent: "#5ec7bb" },
  },
];

export const isAdminTheme = (id) => ADMIN_THEMES.some((t) => t.id === id);

/** The theme after `id`, for the quick button in the top bar. */
export const nextAdminTheme = (id) =>
  ADMIN_THEMES[(ADMIN_THEMES.findIndex((t) => t.id === id) + 1) % ADMIN_THEMES.length];
