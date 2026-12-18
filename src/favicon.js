/**
 * Swap the tab icon at runtime (custom favicon from the admin panel, or the admin's own icon).
 * Removes the default <link rel="icon"> tags from public/index.html and adds one for `href`.
 */
export function setFavicon(href, { appleTouch } = {}) {
  if (!href) return;
  document.querySelectorAll('link[rel~="icon"]').forEach((el) => el.remove());
  const link = document.createElement("link");
  link.rel = "icon";
  link.href = href;
  document.head.appendChild(link);
  if (appleTouch) {
    document.querySelector('link[rel="apple-touch-icon"]')?.setAttribute("href", appleTouch);
  }
}
