import React, { createContext, useContext, useMemo } from "react";

/**
 * All portfolio content comes from src/data/portfolio.json (edited from the admin panel).
 * Templates read it through usePortfolio() so the admin can preview unsaved changes.
 */
const PortfolioContext = createContext(null);

/** Section ids in page order. `home` is always shown. */
export const SECTION_ORDER = ["home", "about", "experience", "skills", "automation", "work", "contact"];

const identity = (src) => src;

/** Last word of the full name ("Muhammad Adnan" -> "Adnan"), for the Terminal and Code Editor templates. */
export const shortName = (name) =>
  String(name || "")
    .trim()
    .split(/\s+/)
    .pop();

export const PortfolioProvider = ({ data, resolveAsset = identity, preview = false, children }) => {
  const value = useMemo(() => {
    const years = String(data.profile?.experienceYears ?? "");
    const fill = (text) => (typeof text === "string" ? text.replace(/\{years\}/g, years) : (text ?? ""));
    const show = (id) =>
      id === "home" || (data.sections?.[id] !== false && (id !== "automation" || Boolean(data.automation)));
    // `menu.<id>: false` hides only the menu link; the section stays on the page.
    const inMenu = (id) => show(id) && data.menu?.[id] !== false;
    const navLinks = SECTION_ORDER.filter(inMenu).map((id) => ({ id, label: data.nav?.[id] || id }));
    return { data, fill, show, navLinks, asset: resolveAsset, preview };
  }, [data, resolveAsset, preview]);

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside <PortfolioProvider>");
  return ctx;
};
