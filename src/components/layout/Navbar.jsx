import React, { useCallback, useEffect, useState } from "react";
import { navLinks, navbar } from "../../config";
import useActiveSection from "../../hooks/useActiveSection";
import useScrolled from "../../hooks/useScrolled";
import Icon from "../ui/Icon";
import DesktopLinks from "./DesktopLinks";
import MobileMenu from "./MobileMenu";

const sectionIds = navLinks.map((link) => link.id);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const scrolled = useScrolled(20);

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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4">
        <nav
          aria-label="Main"
          className={`nav-pill pointer-events-auto mx-auto flex h-14 items-center justify-between md:h-auto md:w-fit md:justify-center ${
            scrolled || open ? "is-scrolled" : ""
          }`}
        >
          <DesktopLinks active={active} />

          <div className="flex w-full items-center justify-between pl-1 md:hidden">
            <a href={navbar.mobileCta.href} onClick={handleNavClick} className="nav-cta">
              {navbar.mobileCta.label}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? navbar.closeMenuLabel : navbar.openMenuLabel}
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full text-slate-200 transition-colors hover:bg-white/10 hover:text-cyan-300"
            >
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </nav>
      </header>
      {/* Rendered outside <header>: its backdrop-filter would trap this fixed overlay. */}
      <MobileMenu open={open} active={active} onNavigate={handleNavClick} />
    </>
  );
};

export default Navbar;
