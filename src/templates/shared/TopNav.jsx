import React, { useEffect, useState } from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import useActiveSection from "../../hooks/useActiveSection";
import useScrolled from "../../hooks/useScrolled";
import Icon from "../../components/ui/Icon";
import { ext, scrollToHash } from "./blocks";

/**
 * Responsive top navigation used by several templates.
 * style: "bar" (full-width bar) | "pill" (floating centered pill)
 */
const TopNav = ({ variant: style = "bar", brand }) => {
  const { navLinks, data } = usePortfolio();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.id));
  const scrolled = useScrolled(16);
  const links = navLinks.filter((l) => l.id !== "home");

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onNav = (e) => {
    setOpen(false);
    scrollToHash(e);
  };

  const brandEl = (
    <a href="#home" onClick={onNav} className="t-h text-lg font-bold tracking-tight">
      {brand ?? data.profile.shortName}
      <span className="t-primary">.</span>
    </a>
  );

  const resume = data.profile.resumeUrl && (
    <a href={data.profile.resumeUrl} {...ext} className="t-btn t-btn-sm">
      <Icon name="document" size={16} /> {data.nav.resume || "Resume"}
    </a>
  );

  return (
    <header
      className={`t-nav ${style === "pill" ? "px-3 pt-3" : ""} ${scrolled && style === "bar" ? "is-scrolled" : ""}`}
    >
      <nav
        aria-label="Main"
        className={
          style === "pill"
            ? `t-card mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 !rounded-full px-4 ${
                scrolled ? "shadow-lg" : ""
              }`
            : "t-container flex h-16 items-center justify-between gap-4"
        }
      >
        {brandEl}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={onNav} className={`t-nav-link ${active === id ? "is-active" : ""}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">{resume}</div>
        <div className="md:hidden">
          <button
            type="button"
            className="t-icon-link"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </div>
      </nav>
      {open && (
        <div className="t-card mx-3 mt-2 p-3 md:hidden">
          <ul className="flex flex-col">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={onNav} className="block rounded-lg px-3 py-3 text-lg font-medium">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          {resume && <div className="px-3 pb-2 pt-3">{resume}</div>}
        </div>
      )}
    </header>
  );
};

export default TopNav;
