import React, { useCallback, useEffect, useState } from "react";
import { navLinks, navbar, profile } from "../../config";
import useActiveSection from "../../hooks/useActiveSection";
import useScrolled from "../../hooks/useScrolled";
import Icon from "../ui/Icon";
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
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? "bg-navy-900/80 shadow-lg shadow-black/20 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-full max-w-content items-center justify-between px-5 sm:px-8"
          aria-label="Main"
        >
          <a href="#home" className="text-xl font-bold tracking-wide text-white" onClick={handleNavClick}>
            {profile.shortName}
            <span className="text-accent">.</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "page" : undefined}
                  className={`nav-link ${active === id ? "is-active" : ""}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 md:hidden">
            <a
              href={navbar.mobileCta.href}
              onClick={handleNavClick}
              className="rounded-md bg-cyan-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cyan-500"
            >
              {navbar.mobileCta.label}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? navbar.closeMenuLabel : navbar.openMenuLabel}
              className="relative z-50 rounded-md p-2 text-slate-200 transition-colors hover:text-cyan-300"
            >
              <Icon name={open ? "close" : "menu"} size={22} />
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
