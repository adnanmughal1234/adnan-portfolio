import React, { useEffect, useRef, useState } from "react";
import { HiCheck, HiX } from "react-icons/hi";
import { IoColorPaletteOutline } from "react-icons/io5";
import { getTemplate } from "./registry";
import { resolveTheme } from "./theme";
import "./switcher.css";

const MAX_FAVORITES = 5;

/** Owner's main template first, then up to 5 favourites chosen in the admin panel. */
export function switcherOptions(theme) {
  const cfg = theme?.switcher;
  if (!cfg?.enabled) return [];
  const main = theme.template;
  const ids = [main, ...(cfg.favorites || []).filter((id) => id !== main).slice(0, MAX_FAVORITES)];
  const seen = new Set();
  return ids.map((id) => getTemplate(id)).filter((t) => t && !seen.has(t.id) && seen.add(t.id));
}

/**
 * Floating "Switch theme" button (text editable in admin) for visitors. Switching is only for this visit:
 * nothing is saved, and a reload shows the owner's main template again.
 */
export default function TemplateSwitcher({ theme, current, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const options = switcherOptions(theme);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  if (options.length < 2) return null;
  const main = options[0].id;
  const label = theme.switcher?.label?.trim() || "Switch theme";

  return (
    <div className="tsw" ref={ref}>
      {open && (
        <div className="tsw-panel" role="dialog" aria-label={label}>
          <div className="tsw-head">
            <div>
              <p className="tsw-title">{label}</p>
              <p className="tsw-note">Preview only. Nothing is saved.</p>
            </div>
            <button type="button" className="tsw-close" onClick={() => setOpen(false)} aria-label="Close">
              <HiX aria-hidden="true" />
            </button>
          </div>
          <ul className="tsw-list">
            {options.map((t) => {
              const { colors } = resolveTheme(t, theme.custom?.[t.id]);
              const active = t.id === current;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`tsw-item ${active ? "is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => onChange(t.id === main ? undefined : t.id)}
                  >
                    <span
                      className="tsw-swatch"
                      style={{
                        background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                        boxShadow: `inset 0 0 0 3px ${colors.bg}`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="tsw-name">
                      {t.name}
                      {t.id === main && <span className="tsw-tag">Default</span>}
                    </span>
                    {active && <HiCheck className="tsw-check" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <button
        type="button"
        className="tsw-fab"
        aria-expanded={open}
        aria-label={label}
        title={label}
        onClick={() => setOpen((v) => !v)}
      >
        <IoColorPaletteOutline aria-hidden="true" />
        <span className="tsw-fab-label">{label}</span>
      </button>
    </div>
  );
}
