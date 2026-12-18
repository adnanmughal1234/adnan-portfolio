import React, { useCallback, useEffect, useState } from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import useActiveSection from "../../hooks/useActiveSection";
import useScrolled from "../../hooks/useScrolled";
import useScrollProgress from "../../hooks/useScrollProgress";
import Icon from "../ui/Icon";
import DesktopLinks from "./DesktopLinks";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const { navLinks, data } = usePortfolio();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navLinks.map((link) => link.id));
  const resumeHref = data.profile.resumeUrl;
  const mobileCta = data.hero.secondaryCta;
  const scrolled = useScrolled(20);
  const progressRef = useScrollProgress();

  const close = useCallback(() => setOpen(false), []);

  // In-page links: unlock scrolling first, then scroll, so the jump isn't blocked by the scroll lock.
  const handleNavClick = useCallback((e) => {
    const hash = e.currentTarget.getAttribute("href");
    const target = hash?.startsWith("#") && document.getElementById(hash.slice(1));
    setOpen(false);
    if (!target) return;
    e.preventDefault();
    document.body.style.overflow = "";
    target.scrollIntoView();
    window.history.replaceState(null, "", hash);
  }, []);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
        <div
          className={`nav-shell pointer-events-auto mx-auto md:w-fit ${scrolled || open ? "is-scrolled" : ""}`}
        >
          <nav
            aria-label="Main"
            className="nav-pill flex h-14 items-center justify-between md:justify-center"
          >
            <DesktopLinks active={active} />

            {resumeHref && (
              <>
                <span className="mx-2 hidden h-6 w-px bg-white/10 md:block" aria-hidden="true" />
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-cta hidden md:inline-flex"
                >
                  <Icon name="document" size={17} />
                  {data.nav.resume || "Resume"}
                </a>
              </>
            )}

            <div className="flex w-full items-center justify-between md:hidden">
              <a href={mobileCta.href} onClick={handleNavClick} className="nav-cta">
                <Icon name="chat" size={17} />
                {mobileCta.label}
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={`nav-burger ${open ? "is-open" : ""}`}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </nav>
          {/* Thin gradient line showing how far down the page the visitor is. */}
          <span ref={progressRef} className="nav-progress" aria-hidden="true" />
        </div>
      </header>
      {/* Rendered outside <header>: its backdrop-filter would trap this fixed overlay. */}
      <MobileMenu open={open} active={active} onNavigate={handleNavClick} />
    </>
  );
};

export default Navbar;
