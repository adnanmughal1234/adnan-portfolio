import React, { useEffect, useState } from "react";
import { FiRotateCcw, FiStar, FiX } from "react-icons/fi";
import { templates, getTemplate } from "../../templates/registry";
import { COLOR_KEYS, FONT_OPTIONS, fontStack, loadFonts, resolveTheme } from "../../templates/theme";
import { Card, Text, Toggle, useAdmin } from "../fields";

/** Small drawn thumbnail of a template, from its default colors and fonts. */
const Thumb = ({ t, theme }) => {
  const { colors: c, fonts, radius } = theme || t.defaults;
  const r = Math.min(radius, 14);
  const L = t.layout;
  const box = (style) => (
    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: r / 2, ...style }} />
  );
  return (
    <div
      className="adm-thumb"
      style={{ background: c.bg, color: c.text, fontFamily: fontStack(fonts.heading) }}
    >
      {L === "sidebar" ? (
        <div className="flex h-full gap-2 p-3">
          <div className="flex w-2/5 flex-col gap-1.5">
            <b style={{ fontSize: 13 }}>Adnan</b>
            <i style={{ height: 4, width: "70%", background: c.primary, borderRadius: 2 }} />
            <i style={{ height: 3, width: "90%", background: c.muted, opacity: 0.5 }} />
            <i style={{ height: 3, width: "60%", background: c.muted, opacity: 0.5 }} />
          </div>
          <div className="flex flex-1 flex-col gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i}>{box({ height: 22 })}</div>
            ))}
          </div>
        </div>
      ) : L === "bento" ? (
        <div className="grid h-full grid-cols-3 gap-1.5 p-2.5">
          <div
            className="col-span-2 row-span-2 flex flex-col justify-end p-2"
            style={{ background: c.surface, borderRadius: r / 2, border: `1px solid ${c.border}` }}
          >
            <b style={{ fontSize: 13 }}>Adnan</b>
            <i
              style={{
                height: 4,
                width: "60%",
                background: `linear-gradient(90deg, ${c.primary}, ${c.accent})`,
                borderRadius: 2,
                marginTop: 4,
              }}
            />
          </div>
          {box({})}
          {box({ background: c.primary, opacity: 0.85 })}
          {box({})}
          {box({})}
          {box({})}
        </div>
      ) : L === "terminal" || L === "ide" ? (
        <div
          className="flex h-full flex-col p-2.5"
          style={{ fontFamily: fontStack(fonts.body), fontSize: 10 }}
        >
          <div className="mb-1.5 flex gap-1">
            {["#ff5f57", "#febc2e", "#28c840"].map((col) => (
              <i key={col} style={{ width: 6, height: 6, borderRadius: 9, background: col }} />
            ))}
          </div>
          <span style={{ color: c.primary }}>{L === "ide" ? "README.md" : "$ whoami"}</span>
          <b style={{ fontSize: 12 }}>Muhammad Adnan</b>
          <span style={{ color: c.muted }}>{L === "ide" ? '"role": "SQA"' : "$ ls projects/"}</span>
          <span style={{ color: c.accent }}>{L === "ide" ? "export const skills" : "▸ vehicle-report"}</span>
        </div>
      ) : L === "editorial" ? (
        <div className="flex h-full flex-col items-center p-2.5 text-center">
          <i style={{ height: 2, width: "100%", background: c.text }} />
          <b style={{ fontSize: 18, lineHeight: 1.1, marginTop: 10 }}>Muhammad Adnan</b>
          <span style={{ fontSize: 9, color: c.muted, fontStyle: "italic", marginTop: 4 }}>
            I'm an SQA Engineer.
          </span>
          <i style={{ height: 1, width: "100%", background: c.text, marginTop: "auto" }} />
        </div>
      ) : L === "resume" ? (
        <div className="h-full p-2.5">
          <div className="flex h-full overflow-hidden" style={{ background: c.surface, borderRadius: 4 }}>
            {t.options?.columns === 2 && <div style={{ width: "32%", background: c.primary }} />}
            <div className="flex flex-1 flex-col gap-1.5 p-2">
              <b style={{ fontSize: 11 }}>Muhammad Adnan</b>
              <i style={{ height: 2, width: "100%", background: c.primary }} />
              {[90, 70, 80, 60].map((w) => (
                <i key={w} style={{ height: 3, width: `${w}%`, background: c.muted, opacity: 0.4 }} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          className="flex h-full flex-col p-3"
          style={{ textAlign: t.options?.hero === "center" ? "center" : "left" }}
        >
          <b
            style={{
              fontSize: 15,
              lineHeight: 1.1,
              textTransform: t.attrs?.case === "upper" ? "uppercase" : "none",
            }}
          >
            Muhammad Adnan
          </b>
          <span style={{ fontSize: 10, fontWeight: 700, color: c.primary, marginTop: 3 }}>SQA Engineer</span>
          <div
            className="mt-2 flex gap-1"
            style={{ justifyContent: t.options?.hero === "center" ? "center" : "flex-start" }}
          >
            <i
              style={{
                height: 10,
                width: 34,
                borderRadius: r / 3,
                background: L === "brutal" ? c.primary : `linear-gradient(90deg, ${c.primary}, ${c.accent})`,
                border: L === "brutal" ? `2px solid ${c.text}` : "none",
              }}
            />
            <i style={{ height: 10, width: 28, borderRadius: r / 3, border: `1px solid ${c.border}` }} />
          </div>
          <div className="mt-auto grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i}>
                {box({
                  height: 20,
                  boxShadow: L === "brutal" ? `2px 2px 0 ${c.text}` : "none",
                  border: L === "brutal" ? `2px solid ${c.text}` : `1px solid ${c.border}`,
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const FILTERS = [
  "All",
  "Dark",
  "Light",
  "Bento",
  "Split",
  "Minimal",
  "Gradient",
  "Developer",
  "Serif",
  "Bold",
  "CV",
];

const MAX_FAVORITES = 5;

/** Settings for the visitor "Switch theme" button: on/off and up to 5 favourite templates. */
const SwitcherCard = ({ favorites, toggleFavorite }) => {
  const { draft, update } = useAdmin();
  const cfg = draft.theme?.switcher || {};
  const main = getTemplate(draft.theme?.template);
  return (
    <Card
      title="Visitor design switcher"
      description="Adds a “Switch theme” button on your website. Visitors can try your favourite templates; it is only a preview for them and nothing is saved."
    >
      <Toggle
        label="Show the theme button on the website"
        checked={Boolean(cfg.enabled)}
        onChange={(on) =>
          update(["theme", "switcher"], { ...cfg, enabled: on, favorites: cfg.favorites || [] })
        }
      />
      <div className="mt-4">
        <Text
          path={["theme", "switcher", "label"]}
          label="Button text"
          placeholder="Switch theme"
          hint="Shown on the website button. Leave empty to use “Switch theme”."
        />
      </div>
      <div className="mt-4">
        <p className="adm-label">Primary (always first)</p>
        <span className="adm-fav-chip is-primary">{main.name} · in use</span>
      </div>
      <div className="mt-4">
        <p className="adm-label">
          Favourites ({favorites.length}/{MAX_FAVORITES})
        </p>
        {favorites.length ? (
          <div className="flex flex-wrap gap-2">
            {favorites.map((id) => (
              <button
                key={id}
                type="button"
                className="adm-fav-chip"
                onClick={() => toggleFavorite(id)}
                title="Remove from favourites"
              >
                {getTemplate(id).name} <FiX aria-hidden="true" />
              </button>
            ))}
          </div>
        ) : (
          <p className="adm-hint">Tap the star on a template below to add it (up to {MAX_FAVORITES}).</p>
        )}
      </div>
    </Card>
  );
};

export const TemplatesPanel = () => {
  const { draft, update, notify } = useAdmin();
  const [filter, setFilter] = useState("All");
  const active = draft.theme?.template;
  const cfg = draft.theme?.switcher || {};
  const favorites = (cfg.favorites || []).filter((id) => templates.some((t) => t.id === id));
  const toggleFavorite = (id) => {
    const has = favorites.includes(id);
    if (!has && favorites.length >= MAX_FAVORITES) {
      notify(`You can pick up to ${MAX_FAVORITES} favourites. Remove one first.`, "error");
      return;
    }
    update(["theme", "switcher"], {
      enabled: cfg.enabled ?? true,
      ...cfg,
      favorites: has ? favorites.filter((f) => f !== id) : [...favorites, id],
    });
  };
  const list = filter === "All" ? templates : templates.filter((t) => t.tags.includes(filter));

  // Load every template's heading font once so thumbnails look right.
  useEffect(() => loadFonts(templates.flatMap((t) => [t.defaults.fonts.heading, t.defaults.fonts.body])), []);

  return (
    <>
      <SwitcherCard favorites={favorites} toggleFavorite={toggleFavorite} />
      <Card
        title={`Templates (${templates.length})`}
        description="Pick a design. Your content stays the same; only the look changes. You can change colors and fonts in “Colors & fonts”."
      >
        <div className="adm-filters" role="tablist" aria-label="Filter templates">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={filter === f ? "is-active" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <ul className="adm-templates">
          {list.map((t) => {
            const isActive = t.id === active;
            const theme = resolveTheme(t, draft.theme?.custom?.[t.id]);
            return (
              <li key={t.id} className={`adm-template relative ${isActive ? "is-active" : ""}`}>
                <button
                  type="button"
                  className={`adm-fav-star ${favorites.includes(t.id) ? "is-on" : ""}`}
                  onClick={() => toggleFavorite(t.id)}
                  aria-pressed={favorites.includes(t.id)}
                  aria-label={
                    favorites.includes(t.id)
                      ? `Remove ${t.name} from favourites`
                      : `Add ${t.name} to favourites`
                  }
                  title={favorites.includes(t.id) ? "Favourite (shown to visitors)" : "Add to favourites"}
                >
                  <FiStar aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="block w-full text-left"
                  onClick={() => update(["theme", "template"], t.id)}
                >
                  <Thumb t={t} theme={theme} />
                  <div className="p-3">
                    <div className="flex items-center justify-between gap-2">
                      <strong>{t.name}</strong>
                      {isActive && <span className="adm-badge">In use</span>}
                    </div>
                    <p className="adm-hint mt-1">{t.description}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {t.tags.map((tag) => (
                        <span key={tag} className="adm-mini-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
    </>
  );
};

const QUICK_PALETTES = [
  { name: "Cyan", primary: "#22d3ee", accent: "#3b82f6" },
  { name: "Violet", primary: "#8b5cf6", accent: "#ec4899" },
  { name: "Emerald", primary: "#10b981", accent: "#06b6d4" },
  { name: "Sunset", primary: "#f97316", accent: "#ef4444" },
  { name: "Rose", primary: "#f43f5e", accent: "#a855f7" },
  { name: "Gold", primary: "#eab308", accent: "#f97316" },
  { name: "Ocean", primary: "#0ea5e9", accent: "#6366f1" },
  { name: "Lime", primary: "#84cc16", accent: "#22c55e" },
];

export const DesignPanel = () => {
  const { draft, update } = useAdmin();
  const template = getTemplate(draft.theme?.template);
  const custom = draft.theme?.custom?.[template.id] || {};
  const theme = resolveTheme(template, custom);
  const base = ["theme", "custom", template.id];
  const keys = COLOR_KEYS.filter((k) => !template.colorKeys || template.colorKeys.includes(k.key));
  const isCustomized = Object.keys(custom).length > 0;

  useEffect(() => loadFonts(FONT_OPTIONS.map((f) => f.name)), []);

  const setColor = (key, value) => update([...base, "colors"], { ...(custom.colors || {}), [key]: value });

  return (
    <>
      <Card
        title={`Colors for ${template.name}`}
        description="Changes apply to the template in use. Every template remembers its own colors."
        actions={
          isCustomized && (
            <button type="button" className="adm-btn adm-btn-ghost" onClick={() => update(base, undefined)}>
              <FiRotateCcw aria-hidden="true" /> Reset to original
            </button>
          )
        }
      >
        <p className="adm-label">Quick color palettes</p>
        <div className="adm-palettes">
          {QUICK_PALETTES.map((p) => (
            <button
              key={p.name}
              type="button"
              title={p.name}
              onClick={() =>
                update([...base, "colors"], {
                  ...(custom.colors || {}),
                  primary: p.primary,
                  accent: p.accent,
                })
              }
            >
              <span style={{ background: `linear-gradient(135deg, ${p.primary}, ${p.accent})` }} />
              {p.name}
            </button>
          ))}
        </div>

        <div className="adm-grid adm-grid-2 mt-5">
          {keys.map(({ key, label }) => (
            <div key={key} className="adm-field">
              <span className="adm-label">{label}</span>
              <div className="adm-color">
                <input
                  type="color"
                  value={theme.colors[key]}
                  onChange={(e) => setColor(key, e.target.value)}
                  aria-label={label}
                />
                <input
                  className="adm-input adm-input-sm"
                  value={theme.colors[key]}
                  onChange={(e) => /^#[0-9a-f]{6}$/i.test(e.target.value) && setColor(key, e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Fonts">
        <div className="adm-grid adm-grid-2">
          {[
            ["heading", "Headings font"],
            ["body", "Text font"],
          ].map(([key, label]) => (
            <div key={key} className="adm-field">
              <span className="adm-label">{label}</span>
              <select
                className="adm-input"
                value={theme.fonts[key]}
                style={{ fontFamily: fontStack(theme.fonts[key]) }}
                onChange={(e) =>
                  update([...base, "fonts"], { ...(custom.fonts || {}), [key]: e.target.value })
                }
              >
                {["Sans", "Display", "Serif", "Mono"].map((cat) => (
                  <optgroup key={cat} label={cat}>
                    {FONT_OPTIONS.filter((f) => f.category === cat).map((f) => (
                      <option key={f.name} value={f.name} style={{ fontFamily: fontStack(f.name) }}>
                        {f.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <p className="adm-font-sample" style={{ fontFamily: fontStack(theme.fonts[key]) }}>
                {key === "heading" ? "Muhammad Adnan" : "The quick brown fox jumps over the lazy dog."}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Corners">
        <div className="adm-field">
          <span className="adm-label">Roundness: {theme.radius}px</span>
          <input
            type="range"
            min="0"
            max="32"
            value={theme.radius}
            onChange={(e) => update([...base, "radius"], Number(e.target.value))}
            className="w-full accent-teal-700"
          />
          <div className="mt-2 flex gap-3">
            {[0, 8, 16, 28].map((r) => (
              <button
                key={r}
                type="button"
                className="adm-radius"
                style={{ borderRadius: r }}
                onClick={() => update([...base, "radius"], r)}
              >
                {r}px
              </button>
            ))}
          </div>
        </div>
      </Card>

      <p className="adm-hint px-1">
        Tip: the preview on the right shows every change right away. Nothing goes live until you press
        “Publish”.
      </p>
    </>
  );
};
