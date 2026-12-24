import React from "react";
import { FiCheck } from "react-icons/fi";
import { Card, useAdmin } from "../fields";
import { ADMIN_THEMES } from "../themes";

/** Pick the look of the admin panel. Applies right away, no Publish needed. */
export const AppearancePanel = () => {
  const { theme, onTheme } = useAdmin();
  return (
    <Card
      title="Theme"
      description="Changes right away and is remembered in this browser. Your website is not affected."
    >
      <div className="adm-themes" role="radiogroup" aria-label="Admin theme">
        {ADMIN_THEMES.map(({ id, label, art }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={theme === id}
            className="adm-theme"
            onClick={() => onTheme(id)}
          >
            <span className="adm-theme-art" style={{ background: art.bg }} aria-hidden="true">
              <span style={{ background: art.panel }}>
                <i style={{ background: art.accent }} />
                <i style={{ background: art.line }} />
                <i style={{ background: art.line }} />
              </span>
              <span>
                <b style={{ background: art.panel, borderColor: art.line }} />
              </span>
            </span>
            <span className="adm-theme-name">
              {label}
              {theme === id && <FiCheck aria-hidden="true" />}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
};
