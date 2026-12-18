import React, { Suspense, useLayoutEffect, useMemo } from "react";
import { usePortfolio } from "../data/PortfolioContext";
import { getTemplate, layouts } from "./registry";
import { applyTheme, resolveTheme } from "./theme";
import "./templates.css";

/** Renders the active template with its theme (colors, fonts, radius) applied. */
const TemplateRenderer = ({ templateId }) => {
  const { data } = usePortfolio();
  const id = templateId || data.theme?.template;
  const template = getTemplate(id);
  const custom = data.theme?.custom?.[template.id];
  const theme = useMemo(() => resolveTheme(template, custom), [template, custom]);
  const themeKey = JSON.stringify(theme);

  useLayoutEffect(() => {
    applyTheme(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeKey]);

  const Layout = layouts[template.layout];
  const attrs = template.attrs || {};

  const content = (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--c-bg)" }} />}>
      {/* key: remount when colors change so canvas effects pick up the new theme */}
      <Layout key={template.layout === "cosmic" ? themeKey : template.id} template={template} />
    </Suspense>
  );

  if (template.layout === "cosmic") return content;

  return (
    <div
      className="t-root"
      data-template={template.id}
      data-card={attrs.card || "flat"}
      data-bg={attrs.bg || "none"}
      data-case={attrs.case || "normal"}
      data-btn={attrs.btn || "gradient"}
    >
      {content}
    </div>
  );
};

export default TemplateRenderer;
